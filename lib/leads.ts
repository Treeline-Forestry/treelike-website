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

type LeadEmailInput = {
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
};

type CustomerLogFields = {
  name: string;
  phone: string;
  email: string;
  propertyAddress: string;
  message: string;
};

type ResendAttachment = {
  filename: string;
  content: string;
  content_type: string;
};

type ResendPayload = {
  from: string;
  to: string[];
  subject: string;
  text: string;
  html: string;
  reply_to?: string;
  attachments?: ResendAttachment[];
};

const DEFAULT_RESEND_FROM = "Treeline Forestry Website <chris@treelineforestry.com>";
// Resend rejects a message larger than 40MB, measured after Base64 encoding.
const RESEND_MAX_EMAIL_BYTES = 40_000_000;

function leadSubject(input: { service: string; town: string }) {
  return `New service request: ${input.service} in ${input.town}`;
}

function resendFromAddress() {
  const raw = process.env.LEAD_FROM?.trim();
  if (!raw) return DEFAULT_RESEND_FROM;
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw)) return `Treeline Forestry Website <${raw}>`;
  return raw;
}

function redactSnippet(text: string, snippet: string, minLength: number) {
  const trimmed = snippet.trim();
  if (trimmed.length < minLength) return text;
  return text.split(trimmed).join("[redacted]");
}

function redactLogText(value: string, customer: CustomerLogFields) {
  let text = value;
  for (const secret of [process.env.RESEND_API_KEY, process.env.SMTP_PASS]) {
    text = redactSnippet(text, secret ?? "", 4);
  }
  text = text.replace(/Bearer\s+\S+/gi, "Bearer [redacted]");
  text = text.replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, "[redacted]");
  text = text.replace(/\b\d{3}[-.\s)]?\d{3}[-.\s]?\d{4}\b/g, "[redacted]");
  text = text.replace(/\bre_[A-Za-z0-9_-]+\b/g, "[redacted]");
  const phoneDigits = customer.phone.replace(/\D/g, "");
  text = redactSnippet(text, customer.phone, 7);
  text = redactSnippet(text, phoneDigits, 10);
  text = redactSnippet(text, customer.name, 12);
  text = redactSnippet(text, customer.propertyAddress, 12);
  text = redactSnippet(text, customer.message, 12);
  return text.slice(0, 500);
}

function asRecord(value: unknown) {
  if (!value || typeof value !== "object") return {};
  return value as Record<string, unknown>;
}

function publicErrorMessage(error: unknown) {
  if (!(error instanceof Error)) return "request failed";
  const cause = error.cause;
  if (cause && typeof cause === "object" && "code" in cause) {
    const code = (cause as { code?: unknown }).code;
    if (typeof code === "string" && /^[A-Z0-9_]+$/.test(code)) return `${error.message} (${code})`;
  }
  return error.message || "request failed";
}

function logEmailFailure(error: unknown, customer: CustomerLogFields) {
  if (process.env.RESEND_API_KEY?.trim()) {
    const record = asRecord(error);
    const name =
      typeof record.name === "string" ? record.name : error instanceof Error ? error.name : "Error";
    const rawMessage =
      typeof record.message === "string"
        ? record.message
        : error instanceof Error
          ? error.message
          : "request failed";
    const statusCode =
      typeof record.statusCode === "number" || record.statusCode === null ? record.statusCode : null;
    console.error("email failed", {
      provider: "resend",
      name: redactLogText(name, customer),
      message: redactLogText(rawMessage, customer),
      statusCode,
    });
    return;
  }

  const record = asRecord(error);
  const code = typeof record.code === "string" ? record.code : undefined;
  const responseCode = typeof record.responseCode === "number" ? record.responseCode : undefined;
  const rawResponse =
    typeof record.response === "string"
      ? record.response
      : !code && responseCode === undefined && error instanceof Error
        ? error.message
        : undefined;
  console.error("email failed", {
    provider: "smtp",
    code,
    responseCode,
    response: rawResponse ? redactLogText(rawResponse, customer) : undefined,
  });
}

function resendAttachments(payload: ResendPayload, photos: Photo[]) {
  const attachments: ResendAttachment[] = [];
  for (let index = 0; index < photos.length; index += 1) {
    const photo = photos[index];
    const entry: ResendAttachment = {
      filename: `photo-${index + 1}.jpg`,
      content: photo.bytes.toString("base64"),
      content_type: photo.type,
    };
    const size = Buffer.byteLength(JSON.stringify({ ...payload, attachments: [...attachments, entry] }));
    if (size > RESEND_MAX_EMAIL_BYTES) {
      console.info("attachment skipped");
      continue;
    }
    attachments.push(entry);
  }
  return attachments;
}

async function resendHttpError(response: Response) {
  let name = "resend_error";
  let message = "Resend request failed";
  let statusCode: number | null = response.status > 0 ? response.status : null;
  try {
    const body = asRecord(await response.json());
    if (typeof body.name === "string" && body.name) name = body.name;
    if (typeof body.message === "string" && body.message) message = body.message;
    if (typeof body.statusCode === "number" || body.statusCode === null) {
      statusCode = body.statusCode as number | null;
    }
  } catch {
    // Non-JSON bodies stay out of the log. They can echo the request.
  }
  const error = new Error(message);
  error.name = name;
  return Object.assign(error, { statusCode });
}

async function sendViaResend(apiKey: string, input: LeadEmailInput) {
  const bodies = emailBodies(input);
  const payload: ResendPayload = {
    from: resendFromAddress(),
    to: notifyRecipients(),
    subject: leadSubject(input),
    text: bodies.text,
    html: bodies.html,
  };
  if (input.email) payload.reply_to = input.email;
  const attachments = resendAttachments(payload, input.photos);
  if (attachments.length > 0) payload.attachments = attachments;

  let response: Response;
  try {
    response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    const wrapped = new Error(publicErrorMessage(error));
    wrapped.name = error instanceof Error ? error.name : "Error";
    throw Object.assign(wrapped, { statusCode: null });
  }
  if (!response.ok) throw await resendHttpError(response);
}

async function sendViaSmtp(input: LeadEmailInput) {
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
    subject: leadSubject(input),
    text: bodies.text,
    html: bodies.html,
    attachments: input.photos.map((photo, index) => ({
      filename: `photo-${index + 1}.jpg`,
      content: photo.bytes,
      contentType: photo.type,
    })),
  });
  return true;
}

async function sendLeadEmail(input: LeadEmailInput) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (apiKey) {
    await sendViaResend(apiKey, input);
    console.info("email sent");
    return true;
  }
  const sent = await sendViaSmtp(input);
  if (sent) console.info("email sent");
  return sent;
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
  } catch (error) {
    logEmailFailure(error, {
      name: `${firstName} ${lastName}`.trim(),
      phone,
      email,
      propertyAddress,
      message: description,
    });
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
