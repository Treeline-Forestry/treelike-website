import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/blocks";
import { absoluteUrl, business, towns } from "@/lib/site";

const title = "Roaring Fork Valley Service Areas | Treeline Forestry";
const description =
  "Treeline Forestry is a Carbondale, CO tree care company serving Aspen, Snowmass Village, Basalt, El Jebel, Glenwood Springs and the broader Roaring Fork Valley.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: absoluteUrl("/service-areas") },
  openGraph: { title, description, url: absoluteUrl("/service-areas") },
};

export default function ServiceAreasPage() {
  return (
    <article>
      <header className="page-hero">
        <div className="wrap">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Service Areas", href: "/service-areas" },
            ]}
          />
          <h1>Tree Care Service Areas in the Roaring Fork Valley</h1>
          <p className="lead">
            Treeline Forestry provides professional tree care services for residential and commercial properties
            throughout the Roaring Fork Valley. From routine pruning and tree health management to tree removal and
            wildfire fuel mitigation, our team helps property owners care for their trees and maintain safer, healthier
            outdoor spaces across the mountain communities we serve.
          </p>
        </div>
      </header>
      <div className="wrap section">
        <ul className="cards">
          {towns.map((town) => (
            <li className="card" key={town.slug}>
              <h2>{town.name}</h2>
              {town.published ? <Link href={`/service-areas/${town.slug}`}>Tree service in {town.name}</Link> : null}
            </li>
          ))}
        </ul>
        <p>
          <a href={business.phoneTel}>Call {business.phoneDisplay}</a> if you are not sure your address is in range.
        </p>
      </div>
    </article>
  );
}
