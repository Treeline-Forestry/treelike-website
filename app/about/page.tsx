import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumbs, JsonLd } from "@/components/blocks";
import { founderProfiles } from "@/lib/content";
import { personSchema } from "@/lib/schema";
import { absoluteUrl } from "@/lib/site";

const title = "About the Founders | Treeline Forestry, Carbondale CO";
const description =
  "Meet Treeline Forestry co-founders: Chris DePriest, ISA Certified Arborist and Certified Treecare Safety Professional, and Frank Houpt, certified arborist.";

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
          <h1>About Treeline Forestry: Meet the Founders</h1>
          <p className="lead">
            Treeline Forestry is locally owned in Carbondale / the Roaring Fork Valley by Chris DePriest and Frank
            Houpt.
          </p>
        </div>
      </header>
      <div className="wrap founders section">
        {founderProfiles().map((founder) => (
          <section className="founder" key={founder.name}>
            <JsonLd
              data={personSchema({
                name: founder.name,
                jobTitle: founder.jobTitle,
                description: founder.paragraphs[0],
              })}
            />
            <div className="founder-photo">
              <Image
                src={founder.image.src}
                alt={founder.image.alt}
                fill
                sizes="(max-width: 699px) 100vw, 40vw"
                style={{ objectFit: "cover", objectPosition: founder.image.objectPosition }}
              />
            </div>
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
        <div className="cta-row">
          <Image
            src="/images/badge-chapter.png"
            alt="ISA Rocky Mountain Chapter badge"
            width={280}
            height={280}
          />
          <Image src="/images/badge-arborist.png" alt="ISA Certified Arborist badge" width={197} height={280} />
        </div>
      </div>
    </article>
  );
}
