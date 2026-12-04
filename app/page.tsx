import Image from "next/image";
import Link from "next/link";
import { TrustBar } from "@/components/chrome";
import { FaqList } from "@/components/blocks";
import { homeFaqs, processSteps, reviewShots, serviceCards, treeSigns } from "@/lib/content";
import { business, requestCta, towns } from "@/lib/site";

export default function HomePage() {
  const cta = requestCta();
  return (
    <>
      <section className="hero">
        <div className="hero-media">
          <Image
            src="/images/hero.jpg"
            alt="Climber rigged in a large deciduous tree during tree work in the Roaring Fork Valley"
            fill
            priority
            sizes="100vw"
          />
        </div>
        <div className="wrap hero-copy">
          <p className="eyebrow">Local roots. Lasting care.</p>
          <h1>Professional tree care in the Roaring Fork Valley</h1>
          <p className="lead">
            Expert tree care and plant health solutions for healthier trees, safer properties and stronger communities.
          </p>
          <div className="cta-row">
            <Link className="btn" href="/request-service">
              Schedule professional tree care
            </Link>
            <a className="btn-ghost" href={business.phoneTel}>
              Call {business.phoneDisplay}
            </a>
          </div>
          <TrustBar />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Local experts. Rooted in the valley.</p>
            <h2>Our tree care services</h2>
            <p>
              Treeline Forestry is a local tree care company serving Aspen, Carbondale, Snowmass, Basalt / El Jebel,
              Glenwood Springs, New Castle, and the broader Roaring Fork Valley. Founders Chris DePriest (ISA Certified
              Arborist and Certified Treecare Safety Professional), and Frank Houpt (certified arborist, raised in the
              valley) help homeowners, HOAs and property managers thin fuels, prune for clearance and clear dead
              material, starting closest to the home.
            </p>
            <p>Comprehensive tree care and plant health services for homes, HOAs and mountain properties.</p>
          </div>
          <div className="cards">
            {serviceCards.map((service) => (
              <article className="card" key={service.slug}>
                <Image className="icon" src={service.icon} alt="" width={160} height={160} />
                <h3>{service.name}</h3>
                <p>{service.summary}</p>
                <Link href={`/${service.slug}`}>{service.cta}</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap band-grid section">
          <div>
            <p className="eyebrow">Wildfire fuel mitigation</p>
            <h2>Defensible space for Aspen, Carbondale, and the valley</h2>
            <p>
              Living in the Roaring Fork Valley means living with wildfire risk. Dense vegetation, steep terrain, and
              homes in the wildland–urban interface make fuel work around structures one of the most practical steps
              owners can take.
            </p>
            <Link className="btn" href="/fuel-mitigation-defensible-space">
              Request a fuel-mitigation consultation
            </Link>
          </div>
          <div className="band-media">
            <Image
              src="/images/emergency.jpg"
              alt="Crane lifting a spruce above a house"
              fill
              sizes="(max-width: 700px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Professional tree care throughout the Roaring Fork Valley</h2>
            <p>
              Treeline Forestry provides professional tree care services for residential and commercial properties
              throughout the Roaring Fork Valley. From routine pruning and tree health management to tree removal and
              wildfire fuel mitigation, our team helps property owners care for their trees and maintain safer,
              healthier outdoor spaces across the mountain communities we serve.
            </p>
          </div>
          <div className="towns">
            {towns.map((town) =>
              town.published ? (
                <Link key={town.slug} href={`/service-areas/${town.slug}`}>
                  {town.name}
                </Link>
              ) : (
                <span key={town.slug}>{town.name}</span>
              ),
            )}
          </div>
          <p>
            <Link href="/service-areas">See the service-area hub</Link>
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Clear steps. Quality results.</p>
            <h2>From your first call to ongoing care</h2>
            <p>From your first call to ongoing care, we make the process simple and straightforward.</p>
          </div>
          <ol className="steps">
            {processSteps.map((step) => (
              <li key={step.n}>
                <strong>
                  {step.n} {step.title}
                </strong>
                {step.text}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <h2>Tree care experts backed by local knowledge</h2>
            <p>
              Healthy, well-maintained trees add beauty, value, and long-term benefits to your property. At Treeline
              Forestry, we provide professional tree care services throughout Carbondale, Aspen, New Castle, and the
              Roaring Fork Valley. Our team understands the unique growing conditions of Colorado&apos;s mountain
              environment and how local weather, soil conditions, elevation, and tree species can affect tree health
              and stability.
            </p>
            <p>
              Our team includes ISA Certified Arborist expertise, helping property owners make informed decisions about
              tree preservation, maintenance, and management. We prioritize clear communication and professional
              service so you can feel confident about your tree care decisions.
            </p>
            <h2>Signs your trees may need professional care</h2>
            {treeSigns.map((sign) => (
              <div key={sign.title}>
                <h3>{sign.title}</h3>
                <p>{sign.text}</p>
              </div>
            ))}
          </div>
          <div className="gallery">
            <figure>
              <Image src="/images/crane.jpg" alt="Crane lifting a leafy section of a tree during a removal" fill sizes="(max-width: 700px) 100vw, 40vw" />
            </figure>
            <figure>
              <Image src="/images/fallen.jpg" alt="A fallen leafy tree in front of a house" fill sizes="(max-width: 700px) 100vw, 40vw" />
            </figure>
            <figure>
              <Image src="/images/crew.jpg" alt="Treeline Forestry crew with a chipper and trailer on a mountain roadside" fill sizes="(max-width: 700px) 100vw, 40vw" />
            </figure>
            <figure>
              <Image src="/images/climber.jpg" alt="Climber working in the crown of a large deciduous tree" fill sizes="(max-width: 700px) 100vw, 40vw" />
            </figure>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>What our clients say</h2>
          <p>
            These are the Google review screenshots already published on treelineforestry.com. They are images, not
            quoted text. A written review link is added when the owners provide it.
          </p>
          <div className="reviews">
            {reviewShots.map((shot) => (
              <figure key={shot.src}>
                <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes="180px" />
              </figure>
            ))}
          </div>
          <p>
            <Link href="/reviews">Reviews</Link>
          </p>
        </div>
      </section>

      <FaqList faqs={homeFaqs} />

      <section className="band">
        <div className="wrap section">
          <h2>Call Treeline Forestry</h2>
          <p>
            Contact Treeline Forestry at {business.phoneDisplay} to schedule professional tree care and discuss your
            property’s needs.
          </p>
          <div className="cta-row">
            <a className="btn" href={business.phoneTel}>
              Call {business.phoneDisplay}
            </a>
            <Link className="btn-ghost" href="/request-service">
              {cta}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
