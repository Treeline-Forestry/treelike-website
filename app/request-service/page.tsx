import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/blocks";
import { QuoteForm } from "@/components/quote-form";
import { absoluteUrl, business } from "@/lib/site";

const title = "Request Service | Treeline Forestry";
const description =
  "Request tree service from Treeline Forestry in Carbondale and the Roaring Fork Valley. Phone is required. Call (970) 414-0128 for anything urgent.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: absoluteUrl("/request-service") },
  openGraph: { title, description, url: absoluteUrl("/request-service") },
};

export default function RequestServicePage() {
  const configured = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
  return (
    <article>
      <header className="page-hero">
        <div className="wrap">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Request Service", href: "/request-service" },
            ]}
          />
          <h1>Request service</h1>
          <p className="lead">
            We look forward to working with you to achieve your tree care goals. Please provide us with a little info
            and we’ll be in touch soon!
          </p>
          <p>
            For a storm-damaged, fallen, or actively failing tree, call{" "}
            <a href={business.phoneTel}>{business.phoneDisplay}</a>.
          </p>
          {configured ? null : (
            <p className="note">
              [NEEDS OWNER INPUT] Supabase is not connected in this environment. You can still submit the form. The
              preview will not store or email the request.
            </p>
          )}
        </div>
      </header>
      {/* Business street address omitted per owner decision, Dec 4, 2026. The property field is the job site. */}
      <div className="wrap section">
        <QuoteForm turnstileSiteKey={process.env.TURNSTILE_SITE_KEY || ""} />
      </div>
    </article>
  );
}
