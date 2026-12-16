import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/blocks";
import { absoluteUrl, business } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Thank You | Treeline Forestry" },
  description: "Thank you for contacting Treeline Forestry.",
  robots: { index: false, follow: false },
  alternates: { canonical: absoluteUrl("/thank-you") },
};

export default function ThankYouPage() {
  return (
    <article>
      <header className="page-hero">
        <div className="wrap">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Thank you", href: "/thank-you" },
            ]}
          />
          <h1>TREEmendous!</h1>
          <p className="lead">We look forward to connecting with you!</p>
          <p>
            Call <a href={business.phoneTel}>{business.phoneDisplay}</a> if you need to reach Treeline Forestry now.
          </p>
          <p>
            <Link href="/">Home</Link>
          </p>
        </div>
      </header>
    </article>
  );
}
