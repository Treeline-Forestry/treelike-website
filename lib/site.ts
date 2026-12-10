import { flags } from "@/lib/flags";

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.treelineforestry.com"
).replace(/\/$/, "");

/**
 * Street address is intentionally omitted.
 * Publish the business name, phone, and service area only.
 * Do not add a map embed or streetAddress.
 */
export const business = {
  name: "Treeline Forestry",
  legalName: "Treeline Forestry LLC",
  phoneDisplay: "(970) 414-0128",
  phoneTel: "tel:+19704140128",
  phoneSchema: "+1-970-414-0128",
  emails: [
    "Paul@treelineforestry.com",
    "Chris@treelineforestry.com",
    "Frank@treelineforestry.com",
  ],
  area: "Carbondale / Roaring Fork Valley",
  facebook: "https://www.facebook.com/people/Treeline-Forestry/61586873098283/",
} as const;

export type Town = { slug: string; name: string; published: boolean };

/** Eleven towns named on the live homepage. Only Carbondale has its own page. */
export const towns: Town[] = [
  { slug: "aspen", name: "Aspen", published: false },
  { slug: "carbondale", name: "Carbondale", published: true },
  { slug: "snowmass-village", name: "Snowmass Village", published: false },
  { slug: "woody-creek", name: "Woody Creek", published: false },
  { slug: "basalt", name: "Basalt", published: false },
  { slug: "new-castle", name: "New Castle", published: false },
  { slug: "old-snowmass", name: "Old Snowmass", published: false },
  { slug: "el-jebel", name: "El Jebel", published: false },
  { slug: "redstone", name: "Redstone", published: false },
  { slug: "glenwood-springs", name: "Glenwood Springs", published: false },
  { slug: "marble", name: "Marble", published: false },
];

export const publishedTowns = towns.filter((town) => town.published);

export function trustFlags() {
  return {
    insured: flags.trust.insured,
    cert: flags.trust.isaCert,
    freeEstimates: flags.trust.freeEstimates,
    responseTimes: flags.trust.responseTimes,
  };
}

/** Button label. "Free estimate" only after TRUST_FREE_ESTIMATES=true. */
export function requestCta() {
  return trustFlags().freeEstimates ? "Free estimate" : "Request Service";
}

/** Read published Google reviews. Not the write-a-review link. */
export const googleReadReviewsUrl =
  "https://www.google.com/maps/place/?q=place_id:ChIJjT96IE5KeEoRkMiBbyGgkhY";

/** Leave-a-review link. Code default; NEXT_PUBLIC_GBP_REVIEW_URL overrides it. */
export const defaultGoogleWriteReviewUrl = "https://g.page/r/CZDIgW8hoJIWEAI/review";

export function googleWriteReviewUrl() {
  const override = process.env.NEXT_PUBLIC_GBP_REVIEW_URL?.trim();
  if (override && override.startsWith("https://")) return override;
  return defaultGoogleWriteReviewUrl;
}

export function gbpReviewUrl() {
  return googleWriteReviewUrl();
}

export function gbpProfileUrl() {
  const url = process.env.NEXT_PUBLIC_GBP_URL?.trim();
  return url && url.startsWith("http") ? url : null;
}

export function absoluteUrl(path: string) {
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}
