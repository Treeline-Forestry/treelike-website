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

The street address is intentionally omitted. Owner decision, Dec 4, 2026: do not display 888 Hwy 133. The Google Business Profile hides the address. The site shows the business name, phone (970) 414-0128, and the service area. LocalBusiness JSON-LD has `areaServed` and no `streetAddress`. The inventory JSON still records what the Squarespace site published; that file is not rendered.

These stay off the preview until the owners confirm them in writing:

- Insured, as a Treeline claim (`TRUST_INSURED`)
- ISA certification numbers (`TRUST_CERT`)
- Free estimates (`TRUST_FREE_ESTIMATES`). Buttons say **Request Service**.
- The Carbondale page’s “$300 to $2,500 per tree” range
- Hours and an after-hours policy used site-wide. Monday–Friday, 8am–5pm remains only inside the fuel-mitigation page, where that sentence already lives.
- Google review text. The four review screenshots stay images. They are not retyped.
- Town pages other than Carbondale. The other ten towns are listed, not given near-duplicate pages.
- Deep root watering and specialized fertilization (footer labels only on the current site)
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
| `SMTP_HOST` | SMTP host. Blank uses smtp.gmail.com |
| `SMTP_PORT` | SMTP port. Blank uses 465 (secure) |
| `SMTP_USER` | Mailbox username. Required to send |
| `SMTP_PASS` | App password. Set in Vercel only |
| `LEAD_FROM` | From address. Blank uses `SMTP_USER` |
| `TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET_KEY` | Cloudflare Turnstile. The widget is skipped until both exist |
| `NEXT_PUBLIC_GBP_REVIEW_URL` | Google review link. The review button appears only when set |
| `NEXT_PUBLIC_GBP_URL` | Google Business Profile URL for footer and Organization `sameAs` |
| `TRUST_INSURED` / `TRUST_CERT` / `TRUST_FREE_ESTIMATES` | `true` or `false`. Default false hides the trust bar |
| `SALES_SYSTEM_WEBHOOK_URL` / `SALES_SYSTEM_LEAD_TO` | Existing sales system, once it is named |
| `NEXT_PUBLIC_GA4_ID` | Only if the owners choose GA4 |

Supabase is optional. A request is emailed over SMTP when `SMTP_USER` and `SMTP_PASS` are set, even if Supabase is not. If neither email nor Supabase succeeds, the form asks the visitor to call (970) 414-0128. Logs record only a status such as `email sent` or `smtp not configured`.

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
