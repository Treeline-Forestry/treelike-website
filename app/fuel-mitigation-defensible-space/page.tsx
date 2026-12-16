import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, FaqList, JsonLd } from "@/components/blocks";
import { fuelFaqs } from "@/lib/content";
import { flags, HOURS_LABEL } from "@/lib/flags";
import { serviceSchema } from "@/lib/schema";
import { absoluteUrl, business } from "@/lib/site";

const title = "Fuel Mitigation & Defensible Space | Treeline Forestry";
const description =
  "ISA-certified arborists help Aspen, Carbondale and Snowmass homeowners thin fuels, prune for clearance and build defensible space. Call (970) 414-0128 to start.";
const serviceDescription =
  "Living in the Roaring Fork Valley means living with wildfire risk. Dense vegetation, steep terrain, and homes in the wildland–urban interface make fuel work around structures one of the most practical steps owners can take.";
const aspenWildfire = "https://www.aspen.gov/1665/Wildfire-Prevention";
const aspenPolicy = "https://www.aspen.gov/DocumentCenter/View/15743/Wildfire-Mitigation-Policy_July-2024";
const aspenFire = "https://www.aspenfire.com/wildfire-mitigation";
const mitigationAssistance = "https://www.rfvwildfire.org/our-work/mitigation-assistance-program";
const coloradoDfpc = "https://dfpc.colorado.gov/colorado-wildfire-resiliency-code";
const rfvWildfire = "https://www.rfvwildfire.org";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: absoluteUrl("/fuel-mitigation-defensible-space") },
  openGraph: { title, description, url: absoluteUrl("/fuel-mitigation-defensible-space") },
};

export default function FuelPage() {
  return (
    <article>
      <JsonLd
        data={serviceSchema({
          name: "Wildfire fuel mitigation and defensible space",
          description: serviceDescription,
          path: "/fuel-mitigation-defensible-space",
        })}
      />
      <header className="page-hero">
        <div className="wrap">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Services", href: "/services" },
              { name: "Wildfire Fuel Mitigation", href: "/fuel-mitigation-defensible-space" },
            ]}
          />
          <h1>Defensible Space & Wildfire Fuel Mitigation for Aspen, Carbondale & the Roaring Fork Valley</h1>
          <p className="lead">
            Living in the Roaring Fork Valley means living with wildfire risk. Dense vegetation, steep terrain, and
            homes in the wildland–urban interface make fuel work around structures one of the most practical steps
            owners can take.
          </p>
          <Link className="btn" href="/request-service">
            Request a fuel-mitigation consultation
          </Link>
        </div>
      </header>

      <div className="wrap prose section">
        <h2>About Treeline Forestry</h2>
        <p>
          Treeline Forestry is a local tree care company serving Aspen, Carbondale, Snowmass, Basalt / El Jebel,
          Glenwood Springs, and the broader Roaring Fork Valley. Founders <Link href="/about">Chris DePriest</Link> (ISA
          Certified Arborist and Certified Treecare Safety Professional) and <Link href="/about">Frank Houpt</Link>{" "}
          (certified arborist, raised in the valley) help homeowners, HOAs, and property managers thin fuels, prune for
          clearance, and clear dead material—starting closest to the home.
        </p>
        <p>
          Our promise is simple: a consultation, an agreed fuel-mitigation plan, and carefully executed work that
          leaves your property safer and more defensible.
        </p>
        <p>
          Call <a href={business.phoneTel}>{business.phoneDisplay}</a>
          {flags.claims.hours ? ` (${HOURS_LABEL})` : null} or{" "}
          <Link href="/request-service">request a fuel-mitigation consultation</Link>.
        </p>

        <h2>What defensible space means in the Roaring Fork Valley</h2>
        <p>
          Defensible space is the modified area around a structure where vegetation and other fuels are managed so fire
          has less intensity and less chance to ignite the home. City of Aspen and Firewise-style guidance emphasize
          the home ignition zone—the ground, plants, decks, and attachments closest to the building—because embers and
          radiant heat often threaten homes long before a large flame front arrives.
        </p>
        <p>
          On a mountain lot, that usually means reducing continuous fuel from the foundation outward, removing ladder
          fuels that let fire climb into crowns, and keeping flammable material away from siding, decks, and carports.
          Prioritize work closest to the structure; the first five feet do the most for home survival.
        </p>
        <p>
          For deeper Home Ignition Zone guidance, see Colorado State Forest Service materials linked from{" "}
          <a href={aspenWildfire}>City of Aspen Wildfire Prevention</a> (Tips for Fire Resistant Landscapes).
        </p>

        <h3>Defensible-space zones</h3>
        <p>
          Distances below align with City of Aspen wildfire mitigation policy and commonly cited CSFS / Firewise
          guidance. Confirm requirements for your jurisdiction on the agency page.
        </p>
        <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Zone</th>
              <th>Distance from structure</th>
              <th>Intent</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Zone 1 (immediate / “0–5”)</td>
              <td>0–5 feet</td>
              <td>
                Keep living and flammable material away from the home and attached structures (deck, carport). Prefer
                noncombustible or ignition-resistant materials and plantings.
              </td>
            </tr>
            <tr>
              <td>Zone 2</td>
              <td>5–30 feet</td>
              <td>
                Reduce fuel continuity and create safer spacing of vegetation. Aspen / Colorado Wildfire Resiliency
                Code landscape guidance also notes pruning for structure clearance and keeping branches off the ground.
              </td>
            </tr>
            <tr>
              <td>Zone 3</td>
              <td>30–100 feet</td>
              <td>Further fuel reduction so an approaching fire has less intensity. Work is site-specific.</td>
            </tr>
          </tbody>
        </table>
        </div>
        <p>
          Ladder fuels are low branches, shrubs, and brush that can carry fire from the ground into tree crowns.
          Raising crowns where appropriate, thinning understory, and breaking vertical fuel chains are core parts of
          wildfire fuel reduction around homes.
        </p>

        <h2>What Treeline Forestry does for fuel mitigation</h2>
        <p>
          We start with a thorough consultation, then implement the measures you agree to. Per our{" "}
          <Link href="/services">services</Link> page, fuel mitigation includes:
        </p>
        <ul>
          <li>Thinning vegetation for proper clearance between trees and shrubs</li>
          <li>Creating safe spacing between limbs and structures</li>
          <li>Directional pruning to guide growth away from the home</li>
          <li>Removing deadwood from nearby trees</li>
          <li>Clearing dead trees or shrubs from the property</li>
        </ul>
        <p>
          When mitigation needs more than thinning and clearance, we can support{" "}
          <Link href="/tree-risk-assessment">tree risk assessment</Link>, pruning or removal, and consultation on
          mitigation strategies for insurance conversations. Advanced climbing, rigging, and crane work when needed
          keep removals on tight mountain lots controlled.
        </p>
        <p>
          Already have an Aspen Fire or Roaring Fork Valley Wildfire Collaborative assessment? Share it with us—we’ll
          help prioritize thinning, clearance pruning, and removals that match your plan.
        </p>

        <h2>Aspen, Pitkin County and Roaring Fork Valley local context</h2>
        <p>
          Treeline implements vegetation work and helps you set priorities. We do not issue City of Aspen or county
          permits, and we do not replace fire-district or Collaborative assessments. Agencies set the process; we
          coordinate with you after—or while—you pursue those steps.
        </p>
        <h3>City of Aspen (inside city limits)</h3>
        <p>
          For standalone wildfire-related tree work on existing structures inside City limits, the process (Ordinance
          11, 2024 updates to Municipal Code 13.20) is on <a href={aspenWildfire}>Aspen Wildfire Prevention</a> and in
          the <a href={aspenPolicy}>Wildfire Mitigation Policy (July 2024)</a>:
        </p>
        <ol>
          <li>Contact the Aspen Fire Protection District for a free home assessment.</li>
          <li>Apply for a tree removal permit from Parks and Open Space; include the assessment.</li>
          <li>Meet the City Forester onsite; final determination uses the Wildfire Mitigation Matrix.</li>
          <li>
            After the permit, trees may be removed by the homeowner
            {flags.claims.licensedProvider ? " or a licensed tree care provider" : ""}.
          </li>
          <li>If replanting of wildfire- / ignition-resistant trees is required, schedule a Forester inspection when done.</li>
        </ol>
        <p>
          City policy uses 0–5 / 5–30 / 30–100 ft zones. Fees may be waived or reduced in some cases—the City Forester
          decides; check current policy rather than assuming a waiver. This pathway is for stand-alone permits on
          existing structures within City limits, not development removals.
        </p>
        <h3>Aspen Fire Protection District assessments</h3>
        <p>
          Aspen Fire’s Wildfire Mitigation Assessment covers residences, neighborhoods, and subdivisions in the
          district using Colorado State Forest Service / Firewise-style criteria. Assessments are recommendations
          only—they do not force mitigation.
        </p>
        <p>
          Seasonal note: Aspen Fire states assessments are not available November 1 – April 30. Confirm signup windows
          on the live AFPD page. For some tree-removal requests, AFPD directs callers to City Forestry first, then
          Prevention—follow the latest steps on <a href={aspenWildfire}>aspen.gov</a> and{" "}
          <a href={aspenFire}>Aspen Fire</a>. Treeline can
          coordinate implementation once you have, or while you pursue, the official assessment.
        </p>
        <h3>Roaring Fork Valley Wildfire Collaborative</h3>
        <p>
          The <a href={mitigationAssistance}>Mitigation Assistance Program</a> supports property owners and community groups with vegetative fuels
          reduction, home ignition zone work, community chipping, and larger projects.
        </p>
        <p>
          Applications are rolling; funding is limited and competitive, with a 50% match (cash or in-kind; low-income
          match reduction may apply). Strong applications prioritize 0–5 ft, then out toward 30 ft. Free confidential
          home assessments are available through local fire partners (Aspen, Roaring Fork, Carbondale & Rural, Glenwood
          Springs), Eagle County (Eagle portion of RFV), or West Region Wildfire Council (Marble / Gunnison). See{" "}
          <a href={rfvWildfire}>RFVWildfire.org</a> for current award figures.
        </p>
        <h3>Colorado Wildfire Resiliency Code (Aspen context)</h3>
        <p>
          Aspen City Council approved formal adoption of the Colorado Wildfire Resiliency Code on March 25, 2026,
          effective April 23, 2026 for building permits submitted after that date (
          <a href={aspenWildfire}>Aspen Wildfire Prevention</a>).
        </p>
        <p>
          Landscape bullets include noncombustible / ignition-resistant materials in 0–5 ft, pruning clearances in 5–30
          ft, and noncombustible / ignition-resistant fences within eight feet of a structure.
        </p>
        <p>
          Overview: <a href={coloradoDfpc}>Colorado DFPC</a>.
        </p>
        <h2>Insurance letters, HOAs and property managers</h2>
        <p>
          Many valley owners first look into fuel mitigation after an insurance letter or renewal conversation.
          Treeline’s consultation helps homeowners, HOAs, and landscape companies develop mitigation strategies that
          can support conversations about insurance requirements. We implement agreed vegetation work; carriers decide
          outcomes—we do not guarantee insurer approval.
        </p>
        <p>
          For HOAs and property managers, we can walk boards through phased, structure-outward work with clear scope.
          Chris and Frank are valley-based, ISA-credentialed arborists—useful when boards need a vetted local
          contractor.
        </p>

        <h2>Our process and typical timeline</h2>
        <ol>
          <li>
            <strong>Consultation / site visit.</strong> Goals, any insurance or HOA documents, access, and priorities
            closest to structures.
          </li>
          <li>
            <strong>Plan.</strong> Thinning, pruning, deadwood, and removals as needed; note where Aspen permits or fire
            assessments apply.
          </li>
          <li>
            <strong>Coordination.</strong> You handle agency paperwork, or we support navigation: Treeline does not
            issue permits.
          </li>
          <li>
            <strong>Implementation.</strong> Agreed fuel-mitigation work, with chipping or haul-away as scoped.
          </li>
          <li>
            <strong>Follow-up.</strong> Maintenance cadence; optional risk assessment or plant health care if relevant.
          </li>
        </ol>
        <p>
          Timeline depends on property size, access, permits, and season. We do not promise same-week starts unless
          capacity and conditions allow. Reach us{flags.claims.hours ? ` ${HOURS_LABEL}` : ""} to schedule.
        </p>
      </div>
      <FaqList faqs={fuelFaqs()} />
      <section className="band">
        <div className="wrap section">
          <h2>Ready to start?</h2>
          <p>
            Ready to make your property more defensible? Call Treeline Forestry at{" "}
            <a href={business.phoneTel}>{business.phoneDisplay}</a> or{" "}
            <Link href="/request-service">request a fuel-mitigation consultation</Link>.
          </p>
          {flags.claims.hours ? <p>{HOURS_LABEL}</p> : null}
          <p>
            <a href="mailto:Paul@treelineforestry.com">Paul@treelineforestry.com</a>
            {" · "}
            <a href="mailto:Chris@treelineforestry.com">Chris@treelineforestry.com</a>
            {" · "}
            <a href="mailto:Frank@treelineforestry.com">Frank@treelineforestry.com</a>
          </p>
          <p>
            <Link href="/services">Full tree care services</Link>
            {" · "}
            <Link href="/about">Meet Chris and Frank</Link>
            {" · "}
            <Link href="/contact">Contact</Link>
          </p>
          <p>Local roots. Lasting care.</p>
        </div>
      </section>
    </article>
  );
}
