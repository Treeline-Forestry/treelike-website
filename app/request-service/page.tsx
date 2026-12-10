import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/blocks";
import { QuoteForm } from "@/components/quote-form";
import { absoluteUrl, business } from "@/lib/site";

const title = "Request Tree Service | Treeline Forestry, Carbondale";
const description =
  "Request tree service from Treeline Forestry in Carbondale, CO. Tell us about your property and tree care goals and we'll be in touch soon. Call (970) 414-0128.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: absoluteUrl("/request-service") },
  openGraph: { title, description, url: absoluteUrl("/request-service") },
};

export default function RequestServicePage() {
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
          <h1>Request Service from Treeline Forestry</h1>
          <p className="lead">
            We look forward to working with you to achieve your tree care goals. Please provide us with a little info
            and we’ll be in touch soon!
          </p>
          <p>
            For a storm-damaged, fallen, or actively failing tree, call{" "}
            <a href={business.phoneTel}>{business.phoneDisplay}</a>.
          </p>
        </div>
      </header>
      {/* Business street address omitted per owner decision, Dec 4, 2026. The property field is the job site. */}
      <div className="wrap section">
        <QuoteForm turnstileSiteKey={process.env.TURNSTILE_SITE_KEY || ""} />
      </div>
    </article>
  );
}
