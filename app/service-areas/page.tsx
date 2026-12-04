import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/blocks";
import { absoluteUrl, business, towns } from "@/lib/site";

const title = "Service Areas | Treeline Forestry";
const description =
  "Treeline Forestry serves Carbondale, Aspen, Snowmass Village, Basalt, El Jebel, Glenwood Springs, and the rest of the Roaring Fork Valley. Call (970) 414-0128.";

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
              { name: "Service areas", href: "/service-areas" },
            ]}
          />
          <h1>Service areas</h1>
          <p className="lead">
            Treeline Forestry provides professional arborist and tree care services throughout the Roaring Fork Valley.
            The homepage lists these 11 communities. Carbondale is the town with its own page today.
          </p>
        </div>
      </header>
      <div className="wrap section">
        <ul className="cards">
          {towns.map((town) => (
            <li className="card" key={town.slug}>
              <h2>{town.name}</h2>
              {town.published ? (
                <Link href={`/service-areas/${town.slug}`}>Tree service in {town.name}</Link>
              ) : (
                <p>Listed in the service area. A local page waits on owner detail for species, permits, and typical jobs.</p>
              )}
            </li>
          ))}
        </ul>
        <p className="note">
          [NEEDS OWNER INPUT] Local species, permits, and typical jobs for Aspen, Snowmass Village, Basalt, El Jebel,
          Glenwood Springs, and the other towns besides Carbondale.
        </p>
        <p>
          <a href={business.phoneTel}>Call {business.phoneDisplay}</a> if you are not sure your address is in range.
        </p>
      </div>
    </article>
  );
}
