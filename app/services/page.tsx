import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/blocks";
import { detailServices, fuelCard } from "@/lib/content";
import { absoluteUrl, requestCta } from "@/lib/site";

const title = "Tree Services | Treeline Forestry, Roaring Fork Valley";
const description =
  "Treeline Forestry tree care services in the Roaring Fork Valley: pruning, removal, plant health care, cabling and bracing, fuel mitigation and risk assessment.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: absoluteUrl("/services") },
  openGraph: { title, description, url: absoluteUrl("/services") },
};

const hub = [
  ...detailServices.slice(0, 4),
  null,
  ...detailServices.slice(4),
];

export default function ServicesPage() {
  return (
    <article>
      <header className="page-hero">
        <div className="wrap">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Services", href: "/services" },
            ]}
          />
          <h1>Our Tree Care Services</h1>
          <p className="lead">
            Pruning, tree removal, cabling and bracing, fuel mitigation, plant health care, consultation, tree risk
            assessment and mitigation, and storm damage and emergency response.
          </p>
        </div>
      </header>
      <div className="wrap section prose">
        {hub.map((service) =>
          service ? (
            <section key={service.slug}>
              <h2>
                <Link href={`/${service.slug}`}>{service.name}</Link>
              </h2>
              {service.blocks.map((block) => (
                <div key={block.heading || block.paragraphs[0].slice(0, 20)}>
                  {block.heading ? <h3>{block.heading}</h3> : null}
                  {block.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                  ))}
                </div>
              ))}
              <p>
                <Link href="/request-service">{requestCta()}</Link>
              </p>
            </section>
          ) : (
            <section key="fuel">
              <h2>
                <Link href={`/${fuelCard.slug}`}>Fuel mitigation</Link>
              </h2>
              <p>
                Treeline provides comprehensive fuel mitigation services to help protect homes and properties. We begin
                with a thorough consultation, then implement agreed-upon measures to create a safer, more defensible
                space. Our services include:
              </p>
              <ul>
                <li>Thinning vegetation to establish proper clearance between trees and shrubs.</li>
                <li>Creating safe spacing between limbs and structures.</li>
                <li>Directional pruning to guide growth away from the home.</li>
                <li>Removing deadwood from nearby trees.</li>
                <li>Clearing dead trees or shrubs from the property.</li>
              </ul>
              <p>This proactive approach reduces risk and enhances overall property safety.</p>
              <p>
                <Link href={`/${fuelCard.slug}`}>Read the fuel mitigation page</Link>
              </p>
            </section>
          ),
        )}
      </div>
    </article>
  );
}
