# Treeline Forestry website

Preview rebuild of [treelineforestry.com](https://www.treelineforestry.com) for Treeline Forestry LLC in Carbondale, Colorado. Next.js App Router, TypeScript, and a quote form that stores leads in Supabase when the environment is configured.

This is a review preview. It does not change the live Squarespace site, DNS, or domain.

## Scripts

```bash
npm install
npm run dev
npm run build
```

`npm run build` is the Vercel production build. No custom build image is required.

## Content

Visible copy comes from the December 4, 2026 inventory of the live site (`content/site-inventory.json`) and the Build Plan v2.

The street address is omitted. The site shows the business name, phone (970) 414-0128, and the service area. LocalBusiness JSON-LD has `areaServed` for the 11 towns plus the Roaring Fork Valley, and no street address.

## Claim flags

All of these live in `lib/flags.ts`. Chris DePriest approved free estimates, hours, emergency response, insured, and the experience line on Dec 4, 2026. Those five default on. Set the env var to `false` to hide one. The others stay off unless the env var is `true`.

| Flag | Env var | What it shows when true |
| --- | --- | --- |
| `trust.freeEstimates` | `TRUST_FREE_ESTIMATES` | Header and other request buttons say “Free estimate”. Links still go to `/request-service`. The trust bar does not show this. |
| `trust.responseTimes` | `TRUST_RESPONSE_TIMES` | Carbondale page only: “Get an itemized quote within 24 hours” and “a certified arborist will follow up within one business day.” |
| `trust.insured` | `TRUST_INSURED` | Trust bar: plain text “Licensed and insured” and “Certificate of insurance available on request”. |
| `trust.isaCert` | `TRUST_ISA_CERT` (`TRUST_CERT` is the same switch) | Trust bar slot for ISA certification numbers (`TRUST_ISA_CERT_NUMBERS`) and/or an https verify link (`TRUST_ISA_VERIFY_URL`). If the flag is on and both values are empty, the slot stays hidden. |
| `claims.licensedProvider` | `CLAIM_LICENSED_PROVIDER` | Fuel page permit step and permit FAQ: “a licensed tree care provider”. |
| `claims.hours` | `CLAIM_HOURS` | “Monday–Friday, 7 AM–5 PM” in the footer, on Contact, and on the fuel page, plus `openingHoursSpecification` (Mo–Fr 07:00–17:00). The old 8am–5pm wording is not used. |
| `claims.emergency` | `CLAIM_EMERGENCY` | Storm/emergency page: Treeline offers after-hours emergency response for storm damage. No response time is added. |
| `claims.experience` | `CLAIM_EXPERIENCE` | One line, `EXPERIENCE_LINE` in `lib/flags.ts`: “over a decade in the industry as ISA certified arborist”, on About and in the fuel FAQ (also shown on home and `/faq`). |
| `reviews.section` | `REVIEWS_SECTION` | “What our clients say”, one fully legible review image, “Read our reviews on Google”, and “Leave us a Google review”. `/reviews` stays noindex and out of the sitemap. |

With a flag off, that claim is not rendered in page copy, JSON-LD, the quote email, or the confirmation page.

These also stay off the preview until the owners confirm them:

- The Carbondale price range
- Google review text. The four review screenshots stay images. They are not retyped.
- Town pages other than Carbondale. The other ten towns are listed, not given near-duplicate pages.
- Deep Root Watering and Specialized Fertilization are names under Plant Health Care, not separate pages
- The Forest Composition Report and case studies

## Environment variables

Names are in `.env.example`. Set values in Vercel for Preview and Production. Do not commit secrets.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin. Production: `https://www.treelineforestry.com` |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only. Inserts leads. Never expose as `NEXT_PUBLIC_` |
| `SUPABASE_QUOTE_BUCKET` | Private bucket. Default `quote-photos` |
| `LEAD_NOTIFY_TO` | Comma-separated inboxes. Blank uses paul@, chris@, and frank@ |
| `RESEND_API_KEY` | When set, lead email is sent through the Resend HTTP API. Set in Vercel only |
| `LEAD_FROM` | From address. On Resend, a bare address is wrapped as `Treeline Forestry Website <addr>`. Blank uses `Treeline Forestry Website <chris@treelineforestry.com>` for Resend and `SMTP_USER` for SMTP |
| `SMTP_HOST` | SMTP fallback host, used only when `RESEND_API_KEY` is unset. Blank uses smtp.gmail.com |
| `SMTP_PORT` | SMTP fallback port. Blank uses 465 (secure) |
| `SMTP_USER` | SMTP fallback username |
| `SMTP_PASS` | SMTP fallback app password. Set in Vercel only |
| `TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET_KEY` | Cloudflare Turnstile. The widget is skipped until both exist |
| `NEXT_PUBLIC_GBP_REVIEW_URL` | Optional override for the footer leave-a-review link. Blank uses `https://g.page/r/CZDIgW8hoJIWEAI/review` |
| `NEXT_PUBLIC_GBP_URL` | Google Business Profile URL for footer and Organization `sameAs` |
| `TRUST_FREE_ESTIMATES` / `TRUST_RESPONSE_TIMES` / `TRUST_INSURED` / `TRUST_ISA_CERT` | `true` or `false`. Default false. See Claim flags |
| `TRUST_ISA_CERT_NUMBERS` / `TRUST_ISA_VERIFY_URL` | ISA number text and https verify link. Blank until the owners supply them |
| `CLAIM_LICENSED_PROVIDER` / `CLAIM_HOURS` / `CLAIM_EMERGENCY` / `CLAIM_EXPERIENCE` / `REVIEWS_SECTION` | `true` or `false`. Default false. See Claim flags |
| `SALES_SYSTEM_WEBHOOK_URL` / `SALES_SYSTEM_LEAD_TO` | Existing sales system, once it is named |
| `NEXT_PUBLIC_GA4_ID` | Only if the owners choose GA4 |

Supabase is optional. A request is emailed through Resend when `RESEND_API_KEY` is set, even if Supabase is not. When that key is unset, mail falls back to SMTP if `SMTP_USER` and `SMTP_PASS` are set. If neither email nor Supabase succeeds, the form asks the visitor to call (970) 414-0128. A failed send logs the provider error (`name`, `message`, and `statusCode` for Resend; `code`, `responseCode`, and `response` for SMTP) and leaves out the API key, the SMTP password, and the customer's details.

## Supabase

Run `supabase/schema.sql` in the Treeline project, then create a private Storage bucket named `quote-photos`. The site renders from the files in this repo, so the preview does not wait on that database.

## Redirects

Old Squarespace URLs in `next.config.ts`:

- `/home-1` → `/`
- `/services-2` → `/fuel-mitigation-defensible-space`
- `/tree-services-in-carbondale` → `/service-areas/carbondale`
- `/blog` → `/faq`
- `/post-submission` → `/request-service`
- `/cart` → `/`

`/service-areas`, `/tree-removal`, and `/faq` are real pages. `/thank-you` is noindex and is not in the sitemap. `robots.txt` allows AI crawlers.
