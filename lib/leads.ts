import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import nodemailer from "nodemailer";
import { detailServices, fuelCard } from "@/lib/content";
import { business, towns } from "@/lib/site";

const townNames = new Set([...towns.map((town) => town.name), "Other"]);
const serviceNames = new Set([...detailServices.map((service) => service.name), fuelCard.name, "Not sure"]);
const urgencies = new Set(["routine", "soon", "urgent_storm"]);

const DEFAULT_NOTIFY = [
  "paul@treelineforestry.com",
  "chris@treelineforestry.com",
  "frank@treelineforestry.com",
];

const CALL_MESSAGE = `Sorry, we couldn't send your request online. Please call ${business.phoneDisplay}.`;

export type LeadStatus = "sent" | "saved";
export type LeadResult = { ok: true; status: LeadStatus } | { ok: false; error: string };

type Photo = { bytes: Buffer; type: string };

function text(value: FormDataEntryValue | null, max: number) {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, max);
}

function messageText(value: FormDataEntryValue | null, max: number) {
  if (typeof value !== "string") return "";
  return value.replace(/\r\n/g, "\n").trim().slice(0, max);
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function notifyRecipients() {
  const raw = process.env.LEAD_NOTIFY_TO?.trim();
  const source = raw ? raw : DEFAULT_NOTIFY.join(",");
  const list = source
    .split(",")
    .map((item) => item.trim())
    .filter((item) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(item));
  return list.length > 0 ? list : DEFAULT_NOTIFY;
}

async function turnstileOk(formData: FormData) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  const token = text(formData.get("cf-turnstile-response"), 2048);
  if (!token) return false;
  const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ secret, response: token }),
  });
  const data = (await response.json()) as { success?: boolean };
  return data.success === true;
}

async function readPhotos(formData: FormData): Promise<Photo[]> {
  const files = formData
    .getAll("photos")
    .filter((entry): entry is File => entry instanceof File && entry.size > 0)
    .slice(0, 5);
  const photos: Photo[] = [];
  for (const file of files) {
    if (!file.type.startsWith("image/") || file.size > 2_500_000) continue;
    photos.push({ bytes: Buffer.from(await file.arrayBuffer()), type: file.type || "image/jpeg" });
  }
  return photos;
}

async function storeLead(
  supabase: SupabaseClient,
  lead: {
    id: string;
    firstName: string;
    lastName: string;
    phone: string;
    email: string;
    propertyAddress: string;
    town: string;
    service: string;
    urgency: string;
    description: string;
    newsletter: boolean;
    photos: Photo[];
  },
) {
  const bucket = process.env.SUPABASE_QUOTE_BUCKET || "quote-photos";
  const photoPaths: string[] = [];
  const photoLinks: string[] = [];

  for (const photo of lead.photos) {
    const path = `${lead.id}/${crypto.randomUUID()}.jpg`;
    const uploaded = await supabase.storage.from(bucket).upload(path, photo.bytes, {
      contentType: photo.type,
      upsert: false,
    });
    if (uploaded.error) {
      console.info("photo upload failed");
      continue;
    }
    photoPaths.push(path);
    const signed = await supabase.storage.from(bucket).createSignedUrl(path, 60 * 60 * 24 * 7);
    if (signed.data?.signedUrl?.startsWith("https://")) photoLinks.push(signed.data.signedUrl);
  }

  const inserted = await supabase.from("leads").insert({
    id: lead.id,
    first_name: lead.firstName,
    last_name: lead.lastName || null,
    phone: lead.phone,
    email: lead.email || null,
    property_address: lead.propertyAddress,
    town: lead.town,
    service: lead.service,
    urgency: lead.urgency,
    description: lead.description || null,
    photo_paths: photoPaths,
    newsletter_opt_in: lead.newsletter,
  });
  if (inserted.error) throw new Error("insert failed");
  return photoLinks;
}

function emailBodies(input: {
  name: string;
  phone: string;
  email: string;
  propertyAddress: string;
  town: string;
  service: string;
  urgency: string;
  message: string;
  photoLinks: string[];
}) {
  const rows: [string, string][] = [
    ["Name", input.name],
    ["Phone", input.phone],
    ["Email", input.email || "(none)"],
    ["Property address", input.propertyAddress],
    ["Town", input.town],
    ["Service", input.service],
    ["Urgency", input.urgency],
    ["Message", input.message || "(none)"],
  ];
  const text = [
    ...rows.map(([label, value]) => `${label}: ${value}`),
    input.photoLinks.length ? `Photos:\n${input.photoLinks.join("\n")}` : "Photos: (none)",
  ].join("\n");
  const htmlRows = rows
    .map(
      ([label, value]) =>
        `<p><strong>${escapeHtml(label)}:</strong> ${escapeHtml(value).replace(/\n/g, "<br>")}</p>`,
    )
    .join("");
  const links = input.photoLinks.length
    ? `<p><strong>Photos:</strong></p><ul>${input.photoLinks
        .map(
          (url, index) =>
            `<li><a href="${escapeHtml(url)}">Photo ${index + 1}</a></li>`,
        )
        .join("")}</ul>`
    : "<p><strong>Photos:</strong> (none)</p>";
  return { text, html: `<div>${htmlRows}${links}</div>` };
}

async function sendLeadEmail(input: {
  name: string;
  phone: string;
  email: string;
  propertyAddress: string;
  town: string;
  service: string;
  urgency: string;
  message: string;
  photoLinks: string[];
  photos: Photo[];
}) {
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS;
  if (!user || !pass) {
    console.info("smtp not configured");
    return false;
  }
  const port = Number(process.env.SMTP_PORT) || 465;
  const from = process.env.LEAD_FROM?.trim() || user;
  const bodies = emailBodies(input);
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST?.trim() || "smtp.gmail.com",
    port,
    secure: port === 465,
    auth: { user, pass },
  });
  await transporter.sendMail({
    from,
    to: notifyRecipients(),
    replyTo: input.email || undefined,
    subject: `New service request: ${input.service} in ${input.town}`,
    text: bodies.text,
    html: bodies.html,
    attachments: input.photos.map((photo, index) => ({
      filename: `photo-${index + 1}.jpg`,
      content: photo.bytes,
      contentType: photo.type,
    })),
  });
  console.info("email sent");
  return true;
}

export async function acceptLead(formData: FormData): Promise<LeadResult> {
  if (text(formData.get("hp_field"), 200)) {
    console.info("honeypot");
    return { ok: true, status: "sent" };
  }

  if (!(await turnstileOk(formData))) {
    return { ok: false, error: "The spam check did not pass. Please try again, or call us." };
  }

  const firstName = text(formData.get("first_name"), 80);
  const lastName = text(formData.get("last_name"), 80);
  const phone = text(formData.get("phone"), 40);
  const email = text(formData.get("email"), 120);
  const propertyAddress = text(formData.get("property_address"), 200);
  const town = text(formData.get("town"), 80);
  const service = text(formData.get("service"), 120);
  const urgency = text(formData.get("urgency"), 40);
  const description = messageText(formData.get("description"), 4000);
  const newsletter = formData.get("newsletter") === "yes";

  if (!firstName) return { ok: false, error: "First name is required." };
  if (phone.replace(/\D/g, "").length < 10) return { ok: false, error: "A phone number is required." };
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: "Enter a valid email, or leave email blank." };
  }
  if (!propertyAddress) return { ok: false, error: "Property address is required." };
  if (!townNames.has(town)) return { ok: false, error: "Choose a town." };
  if (!serviceNames.has(service)) return { ok: false, error: "Choose a service." };
  if (!urgencies.has(urgency)) return { ok: false, error: "Choose how soon you need help." };

  const photos = await readPhotos(formData);
  const leadId = crypto.randomUUID();
  let saved = false;
  let photoLinks: string[] = [];

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !supabaseKey) {
    console.info("supabase skipped");
  } else {
    try {
      const supabase = createClient(supabaseUrl, supabaseKey, {
        auth: { persistSession: false, autoRefreshToken: false },
      });
      photoLinks = await storeLead(supabase, {
        id: leadId,
        firstName,
        lastName,
        phone,
        email,
        propertyAddress,
        town,
        service,
        urgency,
        description,
        newsletter,
        photos,
      });
      saved = true;
      console.info("supabase saved");
    } catch {
      console.info("supabase failed");
    }
  }

  let emailed = false;
  try {
    emailed = await sendLeadEmail({
      name: `${firstName} ${lastName}`.trim(),
      phone,
      email,
      propertyAddress,
      town,
      service,
      urgency,
      message: description,
      photoLinks,
      photos,
    });
  } catch {
    console.info("email failed");
  }

  const webhook = process.env.SALES_SYSTEM_WEBHOOK_URL?.trim();
  if (webhook && (emailed || saved)) {
    try {
      const response = await fetch(webhook, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          id: leadId,
          firstName,
          lastName,
          phone,
          email,
          propertyAddress,
          town,
          service,
          urgency,
          description,
          newsletter,
          photoCount: photos.length,
        }),
      });
      if (!response.ok) console.info("sales webhook failed");
    } catch {
      console.info("sales webhook failed");
    }
  }

  if (emailed || saved) return { ok: true, status: emailed ? "sent" : "saved" };
  return { ok: false, error: CALL_MESSAGE };
}
