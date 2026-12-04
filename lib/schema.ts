import { flags, openingHoursSpecification } from "@/lib/flags";
import { business, gbpProfileUrl, siteUrl, towns } from "@/lib/site";
import type { Faq } from "@/lib/content";

export function areaServed() {
  return [
    ...towns.map((town) => ({
      "@type": "City",
      name: town.name,
    })),
    { "@type": "Place", name: "Roaring Fork Valley" },
  ];
}

export function sameAs() {
  const links: string[] = [business.facebook];
  const profile = gbpProfileUrl();
  if (profile) links.push(profile);
  return links;
}

export function localBusiness() {
  return {
    "@type": "LocalBusiness",
    "@id": `${siteUrl}/#business`,
    name: business.name,
    legalName: business.legalName,
    url: siteUrl,
    telephone: business.phoneSchema,
    image: { "@type": "ImageObject", url: `${siteUrl}/images/hero.jpg` },
    logo: { "@type": "ImageObject", url: `${siteUrl}/images/logo.png` },
    areaServed: areaServed(),
    ...(flags.claims.hours ? { openingHoursSpecification } : {}),
    sameAs: sameAs(),
    description:
      "Treeline Forestry provides tree pruning, removal, plant health care, cabling and bracing, fuel mitigation, risk assessment, storm response, and arborist consultation in Carbondale and the Roaring Fork Valley.",
  };
}

export function organization() {
  return {
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: business.name,
    legalName: business.legalName,
    url: siteUrl,
    logo: { "@type": "ImageObject", url: `${siteUrl}/images/logo.png` },
    telephone: business.phoneSchema,
    areaServed: areaServed(),
    sameAs: sameAs(),
  };
}

export function rootGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [localBusiness(), organization()],
  };
}

export function serviceSchema(input: { name: string; description: string; path: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    description: input.description,
    url: `${siteUrl}${input.path}`,
    areaServed: areaServed(),
    provider: {
      "@type": "LocalBusiness",
      "@id": `${siteUrl}/#business`,
      name: business.name,
      telephone: business.phoneSchema,
      url: siteUrl,
    },
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function personSchema(input: { name: string; jobTitle: string; description: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: input.name,
    jobTitle: input.jobTitle,
    description: input.description,
    worksFor: { "@id": `${siteUrl}/#organization` },
    url: `${siteUrl}/about`,
  };
}
