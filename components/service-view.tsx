import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs, JsonLd } from "@/components/blocks";
import type { ServicePage } from "@/lib/content";
import { serviceCards } from "@/lib/content";
import { serviceSchema } from "@/lib/schema";
import { flags } from "@/lib/flags";
import { business, requestCta } from "@/lib/site";

export function ServiceView({ service }: { service: ServicePage }) {
  const cta = requestCta();
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: service.name,
          description: service.summary,
          path: `/${service.slug}`,
        })}
      />
      <article>
        <header className="page-hero">
          <div className="wrap">
            <Breadcrumbs
              items={[
                { name: "Home", href: "/" },
                { name: "Services", href: "/services" },
                { name: service.name, href: `/${service.slug}` },
              ]}
            />
            <p className="eyebrow">Carbondale / Roaring Fork Valley</p>
            <h1>{service.h1}</h1>
            <p className="lead">{service.summary}</p>
            <div className="cta-row">
              <Link className="btn" href="/request-service">
                {cta}
              </Link>
              <a className="call-link" href={business.phoneTel}>
                Call {business.phoneDisplay}
              </a>
            </div>
          </div>
        </header>
        <div className="wrap split section">
          <div className="prose">
            {flags.claims.emergency && service.slug === "storm-emergency-tree-service" ? (
              <p>Treeline Forestry offers after-hours emergency response for storm damage.</p>
            ) : null}
            {service.slug === "plant-health-care" ? (
              <ul>
                <li>Deep Root Watering</li>
                <li>Specialized Fertilization</li>
              </ul>
            ) : null}
            {service.blocks.map((block) => (
              <section key={block.heading || block.paragraphs[0].slice(0, 24)}>
                {block.heading ? <h2>{block.heading}</h2> : null}
                {block.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
              </section>
            ))}
            <h2>Quick facts</h2>
            <div className="facts">
              <div>
                <strong>Service area.</strong> {business.area}: Aspen, Carbondale, Snowmass Village, Woody Creek,
                Basalt, New Castle, Old Snowmass, El Jebel, Redstone, Glenwood Springs, and Marble.
              </div>
              <div>
                <strong>Phone.</strong> <a href={business.phoneTel}>{business.phoneDisplay}</a>
              </div>
            </div>
          </div>
          <div className="media-frame">
            <Image src={service.image.src} alt={service.image.alt} fill sizes="(max-width: 700px) 100vw, 45vw" />
          </div>
        </div>
        <div className="wrap section">
          <h2>Other services</h2>
          <ul>
            {serviceCards
              .filter((item) => item.slug !== service.slug)
              .map((item) => (
                <li key={item.slug}>
                  <Link href={`/${item.slug}`}>{item.name}</Link>
                </li>
              ))}
          </ul>
        </div>
      </article>
    </>
  );
}
