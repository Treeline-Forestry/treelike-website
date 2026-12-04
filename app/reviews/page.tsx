import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/blocks";
import { ReviewsSection } from "@/components/reviews-section";
import { absoluteUrl } from "@/lib/site";

const title = "Reviews | Treeline Forestry, Roaring Fork Valley";
const description =
  "See what clients say about Treeline Forestry, a locally owned tree care company in Carbondale, CO serving the Roaring Fork Valley.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: false, follow: false },
  alternates: { canonical: absoluteUrl("/reviews") },
  openGraph: { title, description, url: absoluteUrl("/reviews") },
};

export default function ReviewsPage() {
  return (
    <article>
      <header className="page-hero">
        <div className="wrap">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Reviews", href: "/reviews" },
            ]}
          />
          <h1>What our clients say</h1>
        </div>
      </header>
      <ReviewsSection />
    </article>
  );
}
