import Image from "next/image";
import { flags } from "@/lib/flags";
import { googleReadReviewsUrl, googleWriteReviewUrl } from "@/lib/site";

/** One review image whose text is fully on the screen. The other three screenshots are cut off. */
const legibleReview = {
  src: "/images/reviews/review-1.png",
  width: 302,
  height: 488,
  alt: "Screenshot of a Google review of Treeline Forestry",
};

export function ReviewsSection() {
  if (!flags.reviews.section) return null;
  return (
    <section className="section">
      <div className="wrap">
        <h2>What our clients say</h2>
        <div className="reviews">
          <figure>
            <Image
              src={legibleReview.src}
              alt={legibleReview.alt}
              width={legibleReview.width}
              height={legibleReview.height}
              sizes="240px"
            />
          </figure>
        </div>
        <p>
          <a className="btn" href={googleReadReviewsUrl} target="_blank" rel="noopener">
            Read our reviews on Google
          </a>
        </p>
        <p>
          <a href={googleWriteReviewUrl()} target="_blank" rel="noopener">
            Leave us a Google review
          </a>
        </p>
      </div>
    </section>
  );
}
