import type { Metadata } from "next";
import { Breadcrumbs, FaqList, JsonLd } from "@/components/blocks";
import { allFaqs, carbondaleFaqs, fuelFaqs } from "@/lib/content";
import { faqSchema } from "@/lib/schema";
import { absoluteUrl } from "@/lib/site";

const title = "Tree Care FAQ, Roaring Fork Valley | Treeline Forestry";
const description =
  "Answers to common questions about tree care, defensible space and wildfire fuel mitigation in Carbondale and the Roaring Fork Valley from Treeline Forestry.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: absoluteUrl("/faq") },
  openGraph: { title, description, url: absoluteUrl("/faq") },
};

export default function FaqPage() {
  return (
    <article>
      <header className="page-hero">
        <div className="wrap">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "FAQ", href: "/faq" },
            ]}
          />
          <h1>Tree Care FAQs for the Roaring Fork Valley</h1>
          <p className="lead">
            Thirteen questions already published on the site: eight from the fuel mitigation page and five from the
            Carbondale page.
          </p>
        </div>
      </header>
      <FaqList faqs={fuelFaqs()} title="Fuel mitigation" includeSchema={false} />
      <FaqList faqs={carbondaleFaqs} title="Carbondale" includeSchema={false} />
      <JsonLd data={faqSchema(allFaqs())} />
    </article>
  );
}
