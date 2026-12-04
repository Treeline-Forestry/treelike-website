import { createClient } from "@supabase/supabase-js";
import { detailServices, fuelCard } from "@/lib/content";
import { business, towns } from "@/lib/site";

const townNames = new Set([...towns.map((town) => town.name), "Other"]);
const serviceNames = new Set([...detailServices.map((service) => service.name), fuelCard.name, "Not sure"]);
const urgencies = new Set(["routine", "soon", "urgent_storm"]);

export type LeadStatus = "preview" | "saved" | "saved-notified";
export type LeadResult = { ok: true; status: LeadStatus } | { ok: false; error: string };

function text(value: FormDataEntryValue | null, max: number) {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, max);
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

export async function acceptLead(formData: FormData): Promise<LeadResult> {
  if (text(formData.get("hp_field"), 200)) {
    console.info("lead: honeypot");
    return { ok: true, status: "preview" };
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
  const description = text(formData.get("description"), 4000);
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

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    console.info("lead: preview-not-stored");
    return { ok: true, status: "preview" };
  }

  const supabase = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const leadId = crypto.randomUUID();
  const bucket = process.env.SUPABASE_QUOTE_BUCKET || "quote-photos";
  const files = formData
    .getAll("photos")
    .filter((entry): entry is File => entry instanceof File && entry.size > 0)
    .slice(0, 5);
  const photoPaths: string[] = [];

  for (const file of files) {
    if (!file.type.startsWith("image/") || file.size > 2_500_000) continue;
    const path = `${leadId}/${crypto.randomUUID()}.jpg`;
    const bytes = new Uint8Array(await file.arrayBuffer());
    const uploaded = await supabase.storage.from(bucket).upload(path, bytes, {
      contentType: file.type || "image/jpeg",
      upsert: false,
    });
    if (uploaded.error) console.info("lead: photo-upload-failed");
    else photoPaths.push(path);
  }

  const inserted = await supabase.from("leads").insert({
    id: leadId,
    first_name: firstName,
    last_name: lastName || null,
    phone,
    email: email || null,
    property_address: propertyAddress,
    town,
    service,
    urgency,
    description: description || null,
    photo_paths: photoPaths,
    newsletter_opt_in: newsletter,
  });

  if (inserted.error) {
    console.info("lead: save-failed");
    return { ok: false, error: `We could not save that request. Please call ${business.phoneDisplay}.` };
  }

  const notified = await notifyOwner({
    leadId,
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
    photoCount: photoPaths.length,
  });

  console.info(notified ? "lead: saved-notified" : "lead: saved");
  return { ok: true, status: notified ? "saved-notified" : "saved" };
}

async function notifyOwner(lead: {
  leadId: string;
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
  photoCount: number;
}) {
  let emailOk = false;
  const apiKey = process.env.EMAIL_PROVIDER_API_KEY;
  const to = process.env.LEAD_NOTIFY_TO;
  const from = process.env.EMAIL_FROM;
  if (apiKey && to && from) {
    const recipients = [to];
    const extra = process.env.SALES_SYSTEM_LEAD_TO;
    if (extra && extra.includes("@")) recipients.push(extra);
    const urgent = lead.urgency === "urgent_storm";
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        authorization: `Bearer ${apiKey}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: recipients,
        subject: `${urgent ? "URGENT " : ""}New quote request (${lead.leadId.slice(0, 8)})`,
        text: [
          "A quote request was saved in Supabase. Photos are not attached.",
          `Lead id: ${lead.leadId}`,
          `Name: ${lead.firstName} ${lead.lastName}`.trim(),
          `Phone: ${lead.phone}`,
          `Email: ${lead.email || "(none)"}`,
          `Property: ${lead.propertyAddress}`,
          `Town: ${lead.town}`,
          `Service: ${lead.service}`,
          `Urgency: ${lead.urgency}`,
          `Newsletter: ${lead.newsletter ? "yes" : "no"}`,
          `Private photo count: ${lead.photoCount}`,
          lead.description ? `Description: ${lead.description}` : "Description: (none)",
        ].join("\n"),
      }),
    });
    emailOk = response.ok;
    if (!response.ok) console.info("lead: email-failed");
  }

  const webhook = process.env.SALES_SYSTEM_WEBHOOK_URL;
  if (webhook) {
    try {
      const response = await fetch(webhook, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(lead),
      });
      if (!response.ok) console.info("lead: sales-webhook-failed");
    } catch {
      console.info("lead: sales-webhook-failed");
    }
  }

  return emailOk;
}
