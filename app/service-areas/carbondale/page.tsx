import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs, FaqList, JsonLd } from "@/components/blocks";
import { carbondaleFaqs } from "@/lib/content";
import { ReviewsSection } from "@/components/reviews-section";
import { serviceSchema } from "@/lib/schema";
import { flags } from "@/lib/flags";
import { absoluteUrl, business } from "@/lib/site";

const title = "Arborist Tree Services in Carbondale, CO | Treeline Forestry";
const description =
  "Arborist tree services in Carbondale, CO from Treeline Forestry: pruning, removal, plant health care, risk assessment and fuel mitigation. Call (970) 414-0128.";
const serviceDescription =
  "Protect your trees, property, and landscape with professional arborist services from Treeline Forestry. Our ISA Certified Arborists provide knowledgeable tree care designed around the unique conditions of Carbondale and the Roaring Fork Valley.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: absoluteUrl("/service-areas/carbondale") },
  openGraph: { title, description, url: absoluteUrl("/service-areas/carbondale") },
};

const localServices = [
  { href: "/tree-pruning", name: "Pruning", text: "Professional tree pruning in Carbondale, Colorado, to improve structure, encourage healthy growth, maintain clearances, and reduce safety risks. Our ISA Certified Arborists tailor pruning strategies to local tree conditions and the seasonal challenges of the Roaring Fork Valley." },
  { href: "/cabling-bracing", name: "Cabling & Bracing", text: "Protect structurally vulnerable trees with professional cabling and bracing in Carbondale. Our arborists assess tree structure and install appropriate support systems designed to improve stability and extend the useful life of valuable trees." },
  { href: "/plant-health-care", name: "Plant health care", text: "Support healthier, more resilient trees with science-based plant health care in Carbondale. We evaluate soil, nutrition, pests, diseases, and environmental stressors to identify underlying problems and develop targeted treatment strategies." },
  { href: "/tree-risk-assessment", name: "Tree risk assessment and mitigation", text: "Understand potential tree hazards before they become costly problems. Treeline Forestry evaluates structural concerns and site conditions in Carbondale, then recommends practical mitigation strategies that prioritize safety while preserving healthy trees." },
  { href: "/tree-removal", name: "Tree removal", text: "Safe, controlled tree removal in Carbondale using advanced climbing and rigging techniques. Treeline Forestry handles complex removals while prioritizing the safety of your property, surrounding structures, and everyone on the job." },
  { href: "/fuel-mitigation-defensible-space", name: "Fuel mitigation", text: "Create a safer, more defensible property with professional fuel mitigation in Carbondale. We reduce hazardous vegetation, improve clearance around structures, remove deadwood, and address trees and shrubs that can increase wildfire risk." },
  { href: "/arborist-consultation", name: "Consultation", text: "Get professional arborist guidance for tree protection, planting, construction projects, HOA properties, and mitigation planning in Carbondale. Our certified arborists provide practical recommendations based on tree health, site conditions, and project requirements." },
  { href: "/storm-emergency-tree-service", name: "Storm damage and emergency response", text: "When severe weather damages a tree, Treeline Forestry provides responsive emergency tree services in Carbondale and the Roaring Fork Valley. We address fallen, hazardous, or actively failing trees and work to make affected properties safe." },
];

export default function CarbondalePage() {
  return (
    <article>
      <JsonLd
        data={serviceSchema({
          name: "Arborist tree services in Carbondale, CO",
          description: serviceDescription,
          path: "/service-areas/carbondale",
        })}
      />
      <header className="page-hero">
        <div className="wrap">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Service Areas", href: "/service-areas" },
              { name: "Carbondale", href: "/service-areas/carbondale" },
            ]}
          />
          <h1>Arborist Tree Services in Carbondale, CO</h1>
          <p className="lead">
            Protect your trees, property, and landscape with professional arborist services from Treeline Forestry. Our
            ISA Certified Arborists provide knowledgeable tree care designed around the unique conditions of Carbondale
            and the Roaring Fork Valley.
          </p>
          <div className="cta-row">
            <Link className="btn" href="/request-service">
              Schedule professional tree care
            </Link>
            <a className="call-link" href={business.phoneTel}>
              Call {business.phoneDisplay}
            </a>
          </div>
        </div>
      </header>
      <div className="wrap prose section">
        <div className="media-frame">
          <Image
            src="/images/crew.jpg"
            alt="Tree crew with a chipper, stump grinder and trailer beside juniper trees on a mountain roadside"
            fill
            sizes="(max-width: 700px) 100vw, 70vw"
          />
        </div>
        <h2>ISA-certified care for the Roaring Fork Valley</h2>
        <p>
          Arborist tree services in Carbondale, CO combine science-backed diagnostics, hands-on pruning and removal,
          and long-term plant health management to protect the trees that define your property and this valley. Whether
          you own a home near the Crystal River, manage a commercial property in town, or steward acreage stretching
          toward Aspen or Glenwood Springs, professional tree care is what keeps your landscape safe, healthy, and
          genuinely beautiful for decades to come. Treeline Forestry delivers that care with ISA Certified Arborists
          who live here, raise their families here, and know these trees the way only locals do.
        </p>
        <h2>Professional tree service in Carbondale, CO</h2>
        {localServices.map((service) => (
          <section key={service.href}>
            <h3>
              <Link href={service.href}>{service.name}</Link>
            </h3>
            <p>{service.text}</p>
          </section>
        ))}
        <h2>What happens when trees go without professional arborist care in Carbondale</h2>
        <p>
          Colorado&apos;s high-altitude climate is demanding. Carbondale sits at roughly 6,200 feet in the Roaring Fork
          Valley, where trees face a compounding set of stressors: deep drought cycles that persist from early summer
          through fall, late spring frosts that damage new growth just as it emerges, alkaline soils that lock out key
          nutrients, and a growing pressure from regional pests like the Emerald Ash Borer and Western Tent
          Caterpillars. Add in the heavy snowloads that split co-dominant stems and you have a landscape where
          unmanaged trees deteriorate faster than most property owners expect.
        </p>
        <p>
          Skipping regular arborist care doesn&apos;t just risk aesthetics. It creates liability. A structurally
          compromised cottonwood near a roofline, a cluster of beetle-damaged pines over a driveway, or an overgrown
          elm with crossing limbs rubbing through bark are all real hazards that worsen with every season left
          untreated.
        </p>
        <p>When you invest in professional arborist tree services, you get:</p>
        <ul>
          <li>
            <strong>Structural risk reduced before it becomes a claim.</strong> Trained arborists identify co-dominant
            stems, included bark, and decay pockets that untrained eyes miss entirely, catching hazards before wind or
            snow creates an emergency.
          </li>
          <li>
            <strong>Tree health extended by years.</strong> Properly timed pruning, soil aeration, and targeted
            treatments can add a decade or more to the functional life of a mature tree, protecting an asset that took
            40 or 50 years to grow.
          </li>
          <li>
            <strong>Compliance with local clearance standards.</strong> Utility clearances, HOA setbacks, and municipal
            codes around Carbondale and neighboring Basalt require maintained limb clearances that only a certified
            arborist can certify correctly.
          </li>
        </ul>
        <h2>How our arborist tree services process works in Carbondale</h2>
        <ol>
          <li>
            <strong>Site assessment and tree evaluation.</strong> Every job starts with a thorough on-site evaluation
            by one of Treeline Forestry&apos;s ISA Certified Arborists. We walk the property, assess each tree&apos;s
            structural condition, check for active pest or disease pressure specific to the Roaring Fork Valley, and
            discuss your priorities. This isn&apos;t a 10-minute windshield survey. It&apos;s a detailed conversation
            backed by diagnostic training that covers crown density, root zone health, soil compaction, and canopy
            clearances. Most residential assessments take 30 to 60 minutes.
          </li>
          <li>
            <strong>Scope and honest recommendation.</strong> After the evaluation, we provide a clear written scope of
            work with an itemized quote. If a tree can be saved through pruning or treatment, we say so. If removal is
            the safest and most responsible option, we explain exactly why, in plain language. Property owners in
            Carbondale, Basalt, Snowmass Village, and the broader valley deserve an honest recommendation, not a sales
            pitch. You will never be steered toward a more expensive option if a simpler solution meets the goal.
          </li>
          <li>
            <strong>Scheduled work with certified climbers.</strong> Treeline Forestry&apos;s field crew includes highly
            trained climbers certified in advanced rigging techniques. For pruning and removal work, that means ropes,
            pulleys, and friction devices are used to lower sections in a controlled sequence, protecting your lawn,
            fencing, and structures throughout. For complex removals, we are fully qualified and equipped for
            crane-assisted work. Most residential jobs in Carbondale are completed within a single day. Larger
            multi-tree projects are scheduled over two to three days with a clear timeline communicated upfront.
          </li>
          <li>
            <strong>Cleanup and post-work walkthrough.</strong> When the work is done, we don&apos;t leave until the
            site is clean and you&apos;ve had a chance to walk the property with us. We explain what was done, why each
            cut was made, and what follow-up care, if any, your trees will benefit from. If a cabling system was
            installed or a treatment was applied, we explain the maintenance schedule so you&apos;re not left guessing.
          </li>
          <li>
            <strong>Ongoing plant health monitoring.</strong> For clients on recurring care plans, Treeline Forestry
            provides seasonal check-ins that track how your trees are responding to the previous season&apos;s work.
            Given the drought stress common across Glenwood Springs, Carbondale, and Aspen corridors, annual monitoring
            catches new pest pressure or structural concerns before they escalate. This is where long-term tree health
            is actually built.
          </li>
        </ol>
        <h2>What to look for before hiring an arborist in Carbondale</h2>
        <p>
          The Roaring Fork Valley has no shortage of people willing to cut trees. The difference between a certified
          arborist and an unlicensed crew with a chainsaw is the difference between a tree that thrives for another 30
          years and one that slowly declines due to improper cuts, over-pruning, or missed disease. Here is what to
          verify before you hire anyone:
        </p>
        <ul>
          <li>
            <strong>ISA Certification is the baseline, not a bonus.</strong> The International Society of Arboriculture
            Certified Arborist credential requires passing a rigorous exam and maintaining ongoing education. Any
            provider working on trees in Carbondale or Aspen should carry and be able to show this credential. It is
            verifiable at <a href="https://trees.isa-arbor.com">trees.isa-arbor.com</a>.
          </li>
          <li>
            <strong>Insurance coverage that matches the job scope.</strong> Tree work creates real liability. Confirm
            the company carries general liability and workers’ compensation insurance before anyone climbs a tree on
            your property. Ask for a certificate of insurance, not just a verbal confirmation.
          </li>
          <li>
            <strong>A written scope before any work begins.</strong> Reputable arborists provide itemized written
            quotes. Vague verbal estimates and pressure to start immediately are red flags in any valley community.
          </li>
          <li>
            <strong>Local track record in the Roaring Fork region.</strong> Carbondale&apos;s trees face specific
            conditions: alkaline soils, drought pressure, altitude, and regional pest cycles. A provider with years of
            local experience understands how these factors interact in ways that general contractors simply don&apos;t.
          </li>
          <li>
            <strong>Transparent communication about tree health.</strong> A trustworthy arborist will tell you when a
            tree does not need to be removed. If every assessment ends with a removal recommendation, seek a second
            opinion.
          </li>
        </ul>
        <h2>What arborist tree services depend on in Carbondale</h2>
        <p>
          Tree service pricing in Carbondale varies based on several job-specific factors, and any company that quotes
          a flat rate without seeing the site should be treated with caution. The difference comes from:
        </p>
        <ul>
          <li>
            <strong>Tree size and species.</strong> A mature cottonwood at 80 feet requires significantly more time,
            rigging equipment, and crew than a 25-foot serviceberry. Larger species common to the valley, like
            ponderosa pine and Douglas fir, command higher removal costs due to density and canopy spread.
          </li>
          <li>
            <strong>Access and proximity to structures.</strong> Trees close to rooflines, fencing, utility lines, or
            buried irrigation require slower, more controlled removal sequences. Limited ground access or slope
            conditions, common on Carbondale hillside properties, add time and complexity.
          </li>
          <li>
            <strong>Scope of work.</strong> A crown cleaning and structural prune is less involved than a full removal
            with stump grinding, crane rental, and haul-off. Multi-service visits are typically more cost-efficient
            than scheduling services separately.
          </li>
          <li>
            <strong>Urgency.</strong> Emergency response after a storm or sudden structural failure carries a premium
            compared to scheduled seasonal work.
          </li>
        </ul>
        <p>
          {flags.trust.responseTimes ? (
            <>
              <Link href="/contact">Get an itemized quote within 24 hours</Link> by reaching out to the Treeline
              Forestry team directly.
            </>
          ) : (
            <>Request an itemized quote from the Treeline Forestry team.</>
          )}{" "}
          Providing photos of your trees in advance helps us give you the most accurate estimate before we arrive on
          site.
        </p>
        <ReviewsSection />
      </div>
      <FaqList faqs={carbondaleFaqs} />
      <section className="band">
        <div className="wrap section">
          <h2>Request arborist tree services in Carbondale</h2>
          <p>
            If your trees need attention this season, whether that means a structural prune, a hazard assessment, or a
            full removal on a difficult site, Treeline Forestry is ready to help.{" "}
            <Link href="/contact">Contact</Link> the team to schedule your on-site evaluation, or call{" "}
            <a href={business.phoneTel}>{business.phoneDisplay}</a> to speak with Chris or Frank directly. You can also
            learn more <Link href="/about">about</Link> the co-founders and their credentials before you book.
            {flags.trust.responseTimes
              ? " Once you submit a request, a certified arborist will follow up within one business day to confirm your appointment."
              : null}
          </p>
          <p>
            Treeline Forestry is locally owned, ISA certified, and built around genuine care for the Roaring Fork
            Valley. Explore our full list of <Link href="/services">services</Link>. We serve homeowners and property
            managers across Carbondale, Glenwood Springs, Basalt, Snowmass Village, and Aspen.
          </p>
        </div>
      </section>
    </article>
  );
}
