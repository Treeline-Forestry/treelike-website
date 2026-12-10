import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/blocks";
import { QuoteForm } from "@/components/quote-form";
import { flags, HOURS_LABEL } from "@/lib/flags";
import { absoluteUrl, business, googleWriteReviewUrl, requestCta, towns } from "@/lib/site";

const title = "Contact Us | Treeline Forestry, Carbondale, CO";
const description =
  "Contact Treeline Forestry in Carbondale, CO. Call (970) 414-0128 or email Chris, Frank or Paul to talk about tree care for your Roaring Fork Valley property.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: absoluteUrl("/contact") },
  openGraph: { title, description, url: absoluteUrl("/contact") },
};

export default function ContactPage() {
  return (
    <article>
      <header className="page-hero">
        <div className="wrap">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Contact", href: "/contact" },
            ]}
          />
          <h1>Contact Treeline Forestry</h1>
          <p className="lead">
            Treeline Forestry serves {business.area}. For a storm-damaged, fallen, or actively failing tree, call.
          </p>
        </div>
      </header>
      <div className="wrap split section">
        <div>
          <p className="cta-row">
            <a className="btn" href={business.phoneTel}>
              Call {business.phoneDisplay}
            </a>
            <a className="btn btn-secondary" href={googleWriteReviewUrl()} target="_blank" rel="noopener">
              Review us on Google
            </a>
          </p>
          {flags.claims.hours ? <p>{HOURS_LABEL}</p> : null}
          {business.emails.map((email) => (
            <p key={email}>
              <a href={`mailto:${email}`}>{email}</a>
            </p>
          ))}
          <p>
            {business.name}
            <br />
            {business.area}
          </p>
          <p>
            <Link href="/request-service">{requestCta()}</Link>
          </p>
          <h2>Towns we list</h2>
          <p>{towns.map((town) => town.name).join(", ")}.</p>
          <p>
            <a href={business.facebook}>Treeline Forestry on Facebook</a>
          </p>
        </div>
        <QuoteForm turnstileSiteKey={process.env.TURNSTILE_SITE_KEY || ""} />
      </div>
    </article>
  );
}
