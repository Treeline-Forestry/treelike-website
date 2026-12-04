"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Script from "next/script";
import { submitLead } from "@/app/request-service/actions";
import { detailServices, fuelCard } from "@/lib/content";
import { towns } from "@/lib/site";

async function shrink(file: File) {
  const bitmap = await createImageBitmap(file);
  const max = 1600;
  const scale = Math.min(1, max / Math.max(bitmap.width, bitmap.height));
  const width = Math.max(1, Math.round(bitmap.width * scale));
  const height = Math.max(1, Math.round(bitmap.height * scale));
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) return file;
  context.drawImage(bitmap, 0, 0, width, height);
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.72));
  bitmap.close();
  if (!blob) return file;
  return new File([blob], "photo.jpg", { type: "image/jpeg" });
}

export function QuoteForm({ turnstileSiteKey }: { turnstileSiteKey: string }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const services = [...detailServices.map((service) => service.name), fuelCard.name, "Not sure"];

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setPending(true);
    const form = event.currentTarget;
    const data = new FormData(form);
    const photos = data.getAll("photos").filter((entry): entry is File => entry instanceof File && entry.size > 0).slice(0, 5);
    data.delete("photos");
    for (const photo of photos) {
      try {
        data.append("photos", await shrink(photo));
      } catch {
        setError("One photo could not be prepared. Remove it and try again, or send the form without photos.");
        setPending(false);
        return;
      }
    }
    const result = await submitLead(data);
    if (!result.ok) {
      setError(result.error);
      setPending(false);
      return;
    }
    router.push(`/thank-you?status=${result.status}`);
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <p>* required</p>
      <div className="honeypot" aria-hidden="true">
        <label>
          Company website
          <input name="hp_field" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="row">
        <label>
          <span>
            First name <span aria-hidden="true">*</span>
            <span className="sr-only"> required</span>
          </span>
          <input name="first_name" autoComplete="given-name" required aria-required="true" />
        </label>
        <label>
          Last name
          <input name="last_name" autoComplete="family-name" />
        </label>
      </div>
      <div className="row">
        <label>
          <span>
            Phone <span aria-hidden="true">*</span>
            <span className="sr-only"> required</span>
          </span>
          <input name="phone" type="tel" autoComplete="tel" required aria-required="true" />
        </label>
        <label>
          Email
          <input name="email" type="email" autoComplete="email" />
        </label>
      </div>
      <label>
        <span>
          Property address <span aria-hidden="true">*</span>
          <span className="sr-only"> required</span>
        </span>
        <input name="property_address" autoComplete="street-address" required aria-required="true" />
      </label>
      <div className="row">
        <label>
          <span>
            Town <span aria-hidden="true">*</span>
            <span className="sr-only"> required</span>
          </span>
          <select name="town" required aria-required="true" defaultValue="">
            <option value="" disabled>
              Choose a town
            </option>
            {towns.map((town) => (
              <option key={town.slug}>{town.name}</option>
            ))}
            <option>Other</option>
          </select>
        </label>
        <label>
          <span>
            Service <span aria-hidden="true">*</span>
            <span className="sr-only"> required</span>
          </span>
          <select name="service" required aria-required="true" defaultValue="">
            <option value="" disabled>
              Choose a service
            </option>
            {services.map((service) => (
              <option key={service}>{service}</option>
            ))}
          </select>
        </label>
      </div>
      <label>
        <span>
          Urgency <span aria-hidden="true">*</span>
          <span className="sr-only"> required</span>
        </span>
        <select name="urgency" required aria-required="true" defaultValue="">
          <option value="" disabled>
            How soon do you need help?
          </option>
          <option value="routine">Routine</option>
          <option value="soon">Within a few weeks</option>
          <option value="urgent_storm">Urgent or storm damage</option>
        </select>
      </label>
      <label>
        Description
        <textarea name="description" rows={5} />
      </label>
      <label>
        Photos (up to 5)
        <input name="photos" type="file" accept="image/*" multiple />
      </label>
      <label className="check">
        <input name="newsletter" type="checkbox" value="yes" />
        <span>Email me occasional news from Treeline Forestry.</span>
      </label>
      {turnstileSiteKey ? (
        <>
          <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer />
          <div className="cf-turnstile" data-sitekey={turnstileSiteKey} />
        </>
      ) : null}
      {error ? <p className="error">{error}</p> : null}
      <button className="btn" type="submit" disabled={pending}>
        {pending ? "Sending…" : "Request Service"}
      </button>
    </form>
  );
}
