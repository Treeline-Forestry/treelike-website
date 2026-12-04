import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumbs, JsonLd } from "@/components/blocks";
import { founders } from "@/lib/content";
import { personSchema } from "@/lib/schema";
import { absoluteUrl } from "@/lib/site";

const title = "About Treeline Forestry | Carbondale";
const description =
  "Meet Chris DePriest and Frank Houpt, the co-founders of Treeline Forestry in Carbondale and the Roaring Fork Valley.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: absoluteUrl("/about") },
  openGraph: { title, description, url: absoluteUrl("/about") },
};

export default function AboutPage() {
  return (
    <article>
      <header className="page-hero">
        <div className="wrap">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "About", href: "/about" },
            ]}
          />
          <h1>About Treeline Forestry</h1>
          <p className="lead">
            Treeline Forestry is locally owned in Carbondale / the Roaring Fork Valley by Chris DePriest and Frank
            Houpt. Credentials below are repeated as written on the current site. Certification numbers are not
            published.
          </p>
        </div>
      </header>
      <div className="wrap founders section">
        {founders.map((founder) => (
          <section className="founder" key={founder.name}>
            <JsonLd
              data={personSchema({
                name: founder.name,
                jobTitle: founder.jobTitle,
                description: founder.paragraphs[0],
              })}
            />
            <Image
              src={founder.image.src}
              alt={founder.image.alt}
              width={founder.image.width}
              height={founder.image.height}
              sizes="(max-width: 700px) 100vw, 40vw"
            />
            <div>
              <h2>{founder.name}</h2>
              <p className="eyebrow">{founder.role}</p>
              {founder.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
      <div className="wrap section">
        <h2>Badges shown on the current site</h2>
        <div className="cta-row">
          <Image
            src="/images/badge-chapter.png"
            alt="Rocky Mountain Chapter, International Society of Arboriculture"
            width={280}
            height={280}
          />
          <Image src="/images/badge-arborist.png" alt="ISA Certified Arborist badge" width={197} height={280} />
        </div>
        <p className="note">
          [NEEDS OWNER INPUT] Permission to publish the founders&apos; Forest Composition Report and project case
          studies (town, species, problem, solution) on this site.
        </p>
      </div>
    </article>
  );
}
