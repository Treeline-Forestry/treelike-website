import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumbs } from "@/components/blocks";
import { reviewShots } from "@/lib/content";
import { absoluteUrl, gbpReviewUrl } from "@/lib/site";

const title = "Reviews | Treeline Forestry";
const description =
  "Google review screenshots published on the current Treeline Forestry site. Written quotes stay off this page until the owners approve them.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: absoluteUrl("/reviews") },
  openGraph: { title, description, url: absoluteUrl("/reviews") },
};

export default function ReviewsPage() {
  const reviewUrl = gbpReviewUrl();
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
          <h1>Reviews</h1>
          <p className="lead">
            The current site shows four Google review screenshots under “What our clients say.” Three are cut off in
            the image. This page keeps them as images and does not retype them.
          </p>
          {reviewUrl ? (
            <p>
              <a className="btn" href={reviewUrl}>
                Review us on Google
              </a>
            </p>
          ) : (
            <p className="note">[NEEDS OWNER INPUT] Google review link (NEXT_PUBLIC_GBP_REVIEW_URL).</p>
          )}
        </div>
      </header>
      <div className="wrap reviews section">
        {reviewShots.map((shot) => (
          <figure key={shot.src}>
            <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes="240px" />
          </figure>
        ))}
      </div>
    </article>
  );
}
