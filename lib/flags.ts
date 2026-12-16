/**
 * Trust and claim flags.
 * Approved claims default on. Set that env var to "false" to hide one.
 * Unapproved claims stay off unless the env var is "true".
 * Approved on Dec 4, 2026: free estimates, hours, emergency response,
 * insured, and the experience line.
 *
 * trust.freeEstimates     TRUST_FREE_ESTIMATES
 *   Header (and other request buttons) say "Free estimate". The link is always
 *   /request-service. The trust bar does not show a free-estimate item.
 * trust.responseTimes     TRUST_RESPONSE_TIMES
 *   Carbondale only: "Get an itemized quote within 24 hours" and
 *   "a certified arborist will follow up within one business day."
 * trust.insured           TRUST_INSURED
 *   Trust bar: plain text "Licensed and insured" and
 *   "Certificate of insurance available on request".
 * trust.isaCert           TRUST_ISA_CERT (TRUST_CERT is the same switch)
 *   Trust bar slot for ISA certification numbers and/or a verify link.
 *   Numbers: TRUST_ISA_CERT_NUMBERS. Link: TRUST_ISA_VERIFY_URL (https only).
 *   If the flag is on and both values are empty, the slot stays hidden.
 *   [NEEDS OWNER INPUT] is tracked here only and is never rendered.
 * claims.licensedProvider CLAIM_LICENSED_PROVIDER
 *   Fuel page line "a licensed tree care provider" (permit step and permit FAQ).
 * claims.hours            CLAIM_HOURS
 *   "Monday–Friday, 7 AM–5 PM" in the footer, on contact, and on the fuel page,
 *   plus LocalBusiness openingHoursSpecification Mo–Fr 07:00–17:00.
 *   Earlier hours wording is not used.
 * claims.emergency        CLAIM_EMERGENCY
 *   Storm/emergency page: Treeline offers after-hours emergency response for storm damage.
 *   No response time and no phone policy is added.
 * claims.experience       CLAIM_EXPERIENCE
 *   One line only, EXPERIENCE_LINE, on About and in the fuel FAQ (also home and /faq).
 *   When off, no years-of-experience claim. ISA Certified Arborist as a plain fact can stay.
 * reviews.section         REVIEWS_SECTION
 *   "What our clients say" block: one fully legible review image, a read-reviews link,
 *   and a separate leave-a-review link. Off keeps /reviews noindex and out of the sitemap.
 */

const defaultOn = new Set([
  "TRUST_FREE_ESTIMATES",
  "TRUST_INSURED",
  "CLAIM_HOURS",
  "CLAIM_EMERGENCY",
  "CLAIM_EXPERIENCE",
]);

function enabled(name: string) {
  const value = process.env[name];
  if (value === "false") return false;
  if (value === "true") return true;
  return defaultOn.has(name);
}

function clean(value: string | undefined) {
  return value?.trim() ?? "";
}

export const flags = {
  trust: {
    freeEstimates: enabled("TRUST_FREE_ESTIMATES"),
    responseTimes: enabled("TRUST_RESPONSE_TIMES"),
    insured: enabled("TRUST_INSURED"),
    isaCert: enabled("TRUST_ISA_CERT") || enabled("TRUST_CERT"),
  },
  claims: {
    licensedProvider: enabled("CLAIM_LICENSED_PROVIDER"),
    hours: enabled("CLAIM_HOURS"),
    emergency: enabled("CLAIM_EMERGENCY"),
    experience: enabled("CLAIM_EXPERIENCE"),
  },
  reviews: {
    section: enabled("REVIEWS_SECTION"),
  },
} as const;

/** The only approved years-of-experience wording, about Chris DePriest. */
export const EXPERIENCE_LINE = "over a decade in the industry as ISA certified arborist";

export const HOURS_LABEL = "Monday–Friday, 7 AM–5 PM";

export const openingHoursSpecification = {
  "@type": "OpeningHoursSpecification",
  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  opens: "07:00",
  closes: "17:00",
} as const;

export function isaCertDetails() {
  const numbers = clean(process.env.TRUST_ISA_CERT_NUMBERS);
  const rawUrl = clean(process.env.TRUST_ISA_VERIFY_URL);
  const verifyUrl = rawUrl.startsWith("https://") ? rawUrl : "";
  return {
    numbers,
    verifyUrl,
    needsInput: numbers.length === 0 && verifyUrl.length === 0,
  };
}
