import { EXPERIENCE_LINE, flags, HOURS_LABEL } from "@/lib/flags";

export type Faq = { question: string; answer: string; group: "Fuel mitigation" | "Carbondale" };

export type ServiceBlock = { heading?: string; paragraphs: string[] };

export type ServicePage = {
  slug: string;
  name: string;
  title: string;
  description: string;
  h1: string;
  summary: string;
  icon: string;
  image: { src: string; width: number; height: number; alt: string };
  blocks: ServiceBlock[];
};

const fuelFaqSource: Faq[] = [
  {
    group: "Fuel mitigation",
    question: "WHAT IS DEFENSIBLE SPACE?",
    answer:
      "Defensible space is the managed area around a home where vegetation and other fuels are reduced so fire has less intensity and less chance to ignite the structure. In the Roaring Fork Valley, prioritize the home ignition zone—especially the first five feet—then spacing and fuel breaks farther out.",
  },
  {
    group: "Fuel mitigation",
    question: "DO I NEED A PERMIT TO REMOVE TREES FOR WILDFIRE MITIGATION IN ASPEN?",
    answer:
      "Inside City of Aspen limits, standalone wildfire-related tree removals generally follow a free Aspen Fire assessment, a Parks and Open Space tree-removal permit, and a City Forester determination. Outside city limits, rules may differ—check your jurisdiction before cutting. We do not issue the permit.",
  },
  {
    group: "Fuel mitigation",
    question: "CAN TREELINE HELP IF MY INSURANCE COMPANY ASKED FOR MITIGATION?",
    answer:
      "Yes. Our consultation can help develop mitigation strategies aligned with common insurance and HOA expectations, and we can implement agreed vegetation work. We do not guarantee that any carrier will approve a claim, renewal, or premium change.",
  },
  {
    group: "Fuel mitigation",
    question: "ARE YOUR ARBORISTS ISA-CERTIFIED?",
    answer:
      "Yes. Chris DePriest is an ISA Certified Arborist and Certified Treecare Safety Professional (CTSP). Frank Houpt is a certified arborist raised in the valley. See our About page.",
  },
  {
    group: "Fuel mitigation",
    question: "WHAT AREAS DO YOU SERVE?",
    answer:
      "We serve Aspen, Carbondale, Snowmass Village / Old Snowmass, Basalt / El Jebel, Glenwood Springs, and the broader Roaring Fork Valley. Unsure if your address is in range? Call (970) 414-0128.",
  },
  {
    group: "Fuel mitigation",
    question: "DOES AN ASPEN FIRE ASSESSMENT REQUIRE ME TO HIRE A CONTRACTOR?",
    answer:
      "No. Aspen Fire assessments are recommendations only. You may do the work yourself or hire a local tree company or landscaper. Many owners hire an ISA-certified arborist for thinning, clearance pruning, and removals near structures.",
  },
  {
    group: "Fuel mitigation",
    question: "WHAT SHOULD I DO FIRST WITHIN 5 FEET OF MY HOUSE?",
    answer:
      "Keep living and flammable material away from the home and attached structures such as decks or carports. Favor noncombustible or ignition-resistant surfaces and plantings, clear dead debris, and avoid continuous fuel against siding. Aspen and CSFS-style guidance treat this 0–5 foot zone as the highest priority.",
  },
  {
    group: "Fuel mitigation",
    question: "HOW DO I REQUEST FUEL MITIGATION SERVICE?",
    answer:
      "Call (970) 414-0128, use our request service form, or email Paul@treelineforestry.com, Chris@treelineforestry.com, or Frank@treelineforestry.com. Bring any Aspen Fire or Collaborative assessment if you already have one.",
  },
];

export const carbondaleFaqs: Faq[] = [
  {
    group: "Carbondale",
    question: "HOW LONG DOES A TYPICAL ARBORIST TREE SERVICE APPOINTMENT TAKE IN CARBONDALE?",
    answer:
      "Most residential pruning jobs in Carbondale take between two and six hours depending on the number of trees and the scope of work. Single-tree structural prunes are usually completed in under three hours. Full removals with stump grinding and debris haul-off on larger trees can take a full day. We provide a time estimate with every written quote so you can plan accordingly.",
  },
  {
    group: "Carbondale",
    question: "WHAT PESTS AND TREE DISEASES ARE MOST COMMON IN THE ROARING FORK VALLEY?",
    answer:
      "The Roaring Fork Valley faces active pressure from the Emerald Ash Borer, which has been spreading through Colorado and threatens native and planted ash trees. Western Tent Caterpillars and aphid infestations are common on cottonwoods and aspens. Powdery mildew affects stressed ornamentals, and Cytospora canker targets weakened spruce. Drought stress is the underlying factor that makes most of these problems worse, which is why proactive monitoring matters more here than in wetter climates.",
  },
  {
    group: "Carbondale",
    question: "WHAT SHOULD I PREPARE BEFORE AN ARBORIST VISIT TO MY CARBONDALE PROPERTY?",
    answer:
      "Clear access to the trees you want evaluated and, if possible, note any recent changes you've observed: leaf discoloration, early drop, cracks in the bark, or leaning. If you have an irrigation system, mark the heads near the work zone. You don't need to be present for the entire job, but we recommend being available for the initial walkthrough and the post-work review so we can answer questions directly.",
  },
  {
    group: "Carbondale",
    question: "WHAT HAPPENS IF THE WORK DOESN'T MEET EXPECTATIONS?",
    answer:
      "Treeline Forestry stands behind every job. If something about the finished work does not match the agreed scope, contact us directly and we will return to address it. Chris, Frank, and the team are reachable by phone and email, and because we are a locally owned business in Carbondale, our reputation depends on getting it right.",
  },
  {
    group: "Carbondale",
    question: "HOW MUCH DOES THE PRICE DEPEND ON WHETHER I NEED REMOVAL VERSUS PRUNING?",
    answer:
      "Significantly. Pruning a structurally sound tree to improve clearance and form is almost always less expensive than full removal, especially on larger specimens. Removal costs increase when stump grinding, crane equipment, or multi-day access is required. During your assessment, we will always explore whether pruning or cabling can meet your goals before recommending removal, because keeping a healthy tree is usually the better long-term outcome.",
  },
];

const permitLicensed = "Treeline can perform permitted work as a licensed tree care provider; ";

export function fuelFaqs(): Faq[] {
  return fuelFaqSource.map((faq) => {
    if (
      flags.claims.licensedProvider &&
      faq.question === "DO I NEED A PERMIT TO REMOVE TREES FOR WILDFIRE MITIGATION IN ASPEN?"
    ) {
      return {
        ...faq,
        answer: faq.answer.replace("We do not issue the permit.", `${permitLicensed}we do not issue the permit.`),
      };
    }
    if (flags.claims.hours && faq.question === "HOW DO I REQUEST FUEL MITIGATION SERVICE?") {
      return {
        ...faq,
        answer: faq.answer.replace("Call (970) 414-0128,", `Call (970) 414-0128 ${HOURS_LABEL},`),
      };
    }
    if (flags.claims.experience && faq.question === "ARE YOUR ARBORISTS ISA-CERTIFIED?") {
      return {
        ...faq,
        answer: `Yes. Chris DePriest, ${EXPERIENCE_LINE}. Frank Houpt is a certified arborist raised in the valley. See our About page.`,
      };
    }
    return faq;
  });
}

export function allFaqs(): Faq[] {
  return [...fuelFaqs(), ...carbondaleFaqs];
}

export function homeFaqs(): Faq[] {
  const fuel = fuelFaqs();
  return [fuel[4], fuel[3], fuel[0], carbondaleFaqs[1]];
}

export const processSteps = [
  { n: "01", title: "Consultation & assessment", text: "Discuss your goals and property conditions." },
  { n: "02", title: "Our recommendations", text: "Identify the right solutions for your needs." },
  { n: "03", title: "Clear scope of work", text: "Review the plan and project details." },
  { n: "04", title: "Professional implementation", text: "Safe, careful and high-quality work." },
  { n: "05", title: "Ongoing care", text: "Follow-up maintenance when appropriate." },
];

export const treeSigns = [
  {
    title: "Leaning or unstable trees",
    text: "A tree that suddenly begins leaning or has lifted soil around its base may have compromised roots or structural instability. An assessment by a qualified tree care professional can help determine whether the tree poses a safety concern.",
  },
  {
    title: "Dead branches or sparse foliage",
    text: "Dead limbs, thinning leaves, or reduced seasonal growth may indicate environmental stress, pest activity, disease, or root problems. Professional tree care can help identify possible causes and determine the appropriate next steps.",
  },
  {
    title: "Fungal growth on the trunk or roots",
    text: "Mushrooms or other fungal growth near a tree's base or on its trunk can sometimes indicate internal wood decay or root deterioration. Although not all fungi signal a serious problem, an arborist can evaluate the tree's condition and recommend suitable care.",
  },
];

const chrisWithoutYears =
  "As a Certified Arborist and Certified Treecare Safety Professional, I help homeowners and property managers with their tree needs. Faith, family, friends, and climbing a good tree are at the heart of who I am. I am also a competitive tree climber, participating in the annual Rocky Mountain Chapter climbing competition of the ISA. My wife, Susanna, and I have three children. We love camping, hunting, fishing, and getting some sweet turns at the locals ski resort.";

const chrisWithExperience = `${EXPERIENCE_LINE}. I help homeowners and property managers with their tree needs. Faith, family, friends, and climbing a good tree are at the heart of who I am. I am also a competitive tree climber, participating in the annual Rocky Mountain Chapter climbing competition of the ISA. My wife, Susanna, and I have three children. We love camping, hunting, fishing, and getting some sweet turns at the locals ski resort.`;

export function founderProfiles() {
  if (!flags.claims.experience) return founders;
  return founders.map((founder) =>
    founder.name === "Chris DePriest" ? { ...founder, paragraphs: [chrisWithExperience] } : founder,
  );
}

export const founders = [
  {
    name: "Chris DePriest",
    role: "Co-founder | Arborist | MW-5918A",
    jobTitle: "Co-founder and Arborist",
    image: {
      src: "/images/IMG_2638.jpeg",
      width: 1000,
      height: 1011,
      alt: "Chris DePriest, co-founder of Treeline Forestry, standing by a dark wooden door",
      objectPosition: "center center",
    },
    paragraphs: [chrisWithoutYears],
  },
  {
    name: "Frank Houpt",
    role: "Co-founder | Arborist | RM-8970AT",
    jobTitle: "Co-founder and Arborist",
    image: {
      src: "/images/IMG_4602.jpg",
      width: 1000,
      height: 1333,
      alt: "Frank Houpt of Treeline Forestry with his son, both in ski helmets and goggles, on a snowy slope with aspens",
      objectPosition: "center 32%",
    },
    paragraphs: [
      "Raised in this valley from a young age, I have a lifelong connection to the landscapes and forests that define our community. As a certified arborist, I am committed to providing skilled, reliable tree care that supports safety, enjoyment and the long-term health of our natural environment.",
      "My wife and I are proud to be raising our two boys here, and I value the opportunity to contribute to a place that has given so much to my family. Outside of work, I enjoy spending time outdoors with my family, sharing with our boys the same love for these mountains and open spaces that was passed down to us.",
      "Driven by a deep appreciation for this region, I am dedicated to helping keep our valley healthy, beautiful, and special for generations to come.",
    ],
  },
];

export const detailServices: ServicePage[] = [
  {
    slug: "tree-pruning",
    name: "Tree Pruning",
    title: "Tree Pruning in Roaring Fork Valley | Treeline Forestry",
    description:
      "Tree pruning in the Roaring Fork Valley to improve structure, encourage healthy growth, maintain clearances and reduce safety risks. Talk to Treeline Forestry.",
    h1: "Tree Pruning in the Roaring Fork Valley",
    summary:
      "Improve tree structure, encourage healthy growth, maintain clearances, and address potential safety concerns with professional pruning tailored to your trees and property.",
    icon: "/images/icons/pruning.png",
    image: {
      src: "/images/aspens.jpg",
      width: 1100,
      height: 1466,
      alt: "Golden aspen trees against a deep blue sky",
    },
    blocks: [
      {
        paragraphs: [
          "Tree pruning serves many essential purposes, from improving structure and encouraging healthy growth to preventing the spread of disease and decay. It also plays a key role in reducing safety risks, repairing storm damage, maintaining proper clearances around structures, and enhancing overall aesthetics. At Treeline, our ISA-certified arborists approach pruning with a strong commitment to sustainability—promoting tree health while supporting a balanced, long-lasting relationship between human development and ecological preservation.",
        ],
      },
    ],
  },
  {
    slug: "tree-removal",
    name: "Tree Removal",
    title: "Tree Removal in Roaring Fork Valley | Treeline Forestry",
    description:
      "Tree removal in the Roaring Fork Valley from Treeline Forestry. Climbing and rigging lower tree sections carefully; crane-assisted removal when needed.",
    h1: "Tree Removal in the Roaring Fork Valley",
    summary:
      "When removal is necessary, our team uses professional climbing and rigging techniques to manage tree sections carefully. Crane-assisted removal may be used for suitable projects when needed.",
    icon: "/images/icons/removal.png",
    image: {
      src: "/images/crane.jpg",
      width: 1400,
      height: 1134,
      alt: "Crane boom lifting a cut evergreen treetop against a cloudy sky",
    },
    blocks: [
      {
        paragraphs: [
          "Treeline provides safe, professional tree removal backed by extensive expertise, experience, and industry certifications. Our team includes highly skilled climbers trained in advanced rigging techniques; using ropes, pulleys, and friction devices to carefully lower tree sections in a controlled manner. This ensures the protection of our crew, the public, and any nearby property throughout the process. When needed, we are fully qualified and equipped to perform removals using a crane, allowing us to handle even the most complex or challenging jobs with confidence and precision.",
        ],
      },
    ],
  },
  {
    slug: "plant-health-care",
    name: "Plant Health Care",
    title: "Plant Health Care | Treeline Forestry, Roaring Fork Valley",
    description:
      "Treeline Forestry Plant Health Care is a holistic approach to tree health in the Roaring Fork Valley, evaluating soil, nutrition, pests, diseases and stressors.",
    h1: "Plant Health Care in the Roaring Fork Valley",
    summary:
      "Support healthier trees through a holistic approach to plant health. We evaluate growing conditions, soil nutrition, pests, diseases, and environmental stressors to identify potential problems and develop treatment strategies.",
    icon: "/images/icons/health.png",
    image: {
      src: "/images/aspens.jpg",
      width: 1100,
      height: 1466,
      alt: "Golden aspen trees against a deep blue sky",
    },
    blocks: [
      {
        paragraphs: [
          "Treeline’s Plant Health Care (PHC) program is built on a holistic, science-driven approach to supporting long-term tree health. Instead of focusing only on visible symptoms, our team evaluates the entire environment in which a tree grows. This comprehensive perspective allows us to identify underlying issues, apply responsible treatments, and promote a healthier, more resilient ecosystem.",
        ],
      },
      {
        heading: "Disease and pest control",
        paragraphs: [
          "Our PHC specialists bring extensive experience to diagnoses and treatments of diseases and pests. We recognize that obvious problems are often secondary, appearing only after a tree has been weakened by a less apparent issue. Treeline conducts thorough investigations to uncover root causes and develops targeted, sustainable strategies that support long-term health that can save clients from unnecessary future expenses.",
        ],
      },
      {
        heading: "Tree feeding",
        paragraphs: [
          "Urban environments often limit trees’ access to essential nutrients. Through thorough analysis, and soil and foliar testing when needed, we identify deficiencies and develop tailored tree feeding programs to restore nutrient balance and improve soil health. This proactive approach helps trees thrive despite the challenges of urban environments.",
        ],
      },
    ],
  },
  {
    slug: "cabling-bracing",
    name: "Cabling & Bracing",
    title: "Cabling & Bracing | Treeline Forestry, Roaring Fork Valley",
    description:
      "Cabling and bracing from Treeline Forestry helps stabilize vulnerable trees in the Roaring Fork Valley and reduce risk without major reduction or removal.",
    h1: "Tree Cabling & Bracing in the Roaring Fork Valley",
    summary:
      "Some structurally vulnerable trees may benefit from additional support. Our arborists assess tree structure, explain available options, and recommend suitable cabling or bracing where appropriate.",
    icon: "/images/icons/cabling.png",
    image: {
      src: "/images/climber.jpg",
      width: 1100,
      height: 1466,
      alt: "Arborist climbing a tall tree with climbing rope and harness against a blue sky",
    },
    blocks: [
      {
        paragraphs: [
          "Treeline provides professional cabling and bracing solutions to help stabilize vulnerable trees and reduce risk without resorting to major reduction or removal. Our team is qualified to assess structural concerns, explain available options, and design and install the appropriate support system. We also offer the ongoing inspection and maintenance these systems require to ensure continued effectiveness and long-term tree safety.",
        ],
      },
    ],
  },
  {
    slug: "tree-risk-assessment",
    name: "Tree Risk Assessment & Mitigation",
    title: "Tree Risk Assessment, Carbondale CO | Treeline Forestry",
    description:
      "Understand potential tree hazards with a Treeline Forestry tree risk assessment. We evaluate structural concerns and site conditions and recommend next steps.",
    h1: "Tree Risk Assessment & Mitigation",
    summary:
      "Understand potential tree hazards with a professional assessment. We evaluate structural concerns and site conditions, explain our findings, and recommend practical next steps.",
    icon: "/images/icons/risk.png",
    image: {
      src: "/images/crew.jpg",
      width: 1400,
      height: 1050,
      alt: "Tree crew with a chipper, stump grinder and trailer beside juniper trees on a mountain roadside",
    },
    blocks: [
      {
        paragraphs: [
          "Because trees always carry some level of risk, Treeline focuses on education to help property owners determine their risk tolerance threshold. We identify areas of concern, provide qualified recommendations for mitigation, and work collaboratively with clients to create a detailed plan. Our team then carries out all agreed-upon services safely and professionally, helping manage risk while preserving the value and benefits of our trees.",
        ],
      },
    ],
  },
  {
    slug: "storm-emergency-tree-service",
    name: "Storm Damage & Emergency Response",
    title: "Emergency Tree Service | Treeline Forestry, Carbondale CO",
    description:
      "Storm-damaged, fallen or actively failing tree? Treeline Forestry helps with storm damage and emergency response in the Roaring Fork Valley. Call (970) 414-0128.",
    h1: "Storm Damage & Emergency Response",
    summary:
      "Storm-damaged, fallen, or actively failing trees can create urgent safety concerns. Contact Treeline Forestry to discuss your situation and arrange a response based on the urgency, site conditions, and crew availability.",
    icon: "/images/icons/storm.png",
    image: {
      src: "/images/emergency.jpg",
      width: 1200,
      height: 1599,
      alt: "Evergreen treetop suspended by crane rigging in front of a dark wooden lodge-style house",
    },
    blocks: [
      {
        paragraphs: [
          "When severe weather damages a tree, Treeline Forestry provides responsive emergency tree services in Carbondale and the Roaring Fork Valley. We address fallen, hazardous, or actively failing trees and work to make affected properties safe.",
        ],
      },
    ],
  },
  {
    slug: "arborist-consultation",
    name: "Arborist Consultation",
    title: "Arborist Consultation | Treeline Forestry, Carbondale",
    description:
      "Arborist consultation by Treeline Forestry for tree protection, planting, construction, HOAs and tree management planning in the Roaring Fork Valley.",
    h1: "Arborist Consultation in the Roaring Fork Valley",
    summary:
      "Get guidance for tree protection, planting, construction projects, HOA properties, and tree management planning. We help you understand your options and determine an appropriate course of action.",
    icon: "/images/icons/consult.png",
    image: {
      src: "/images/crew.jpg",
      width: 1400,
      height: 1050,
      alt: "Tree crew with a chipper, stump grinder and trailer beside juniper trees on a mountain roadside",
    },
    blocks: [
      {
        paragraphs: [
          "Treeline’s certified arborists provide a wide range of professional consulting services. We provide tree protection plans for construction projects, offer planting strategies for homeowners, HOAs, and landscape companies, as well as develop and implement mitigation strategies that can help meet insurance requirements and ensure safe, responsible tree management.",
        ],
      },
    ],
  },
];

export const fuelCard = {
  slug: "fuel-mitigation-defensible-space",
  name: "Wildfire Fuel Mitigation",
  summary:
    "Help reduce vegetation-related wildfire risks around your property through targeted thinning, clearance pruning, deadwood removal, and other agreed-upon mitigation work.",
  icon: "/images/icons/fuel.png",
  linkLabel: "Explore fuel mitigation",
};

export type ServiceCard = {
  slug: string;
  name: string;
  summary: string;
  icon: string;
  cta: string;
};

export const serviceCards: ServiceCard[] = [
  { slug: detailServices[0].slug, name: detailServices[0].name, summary: detailServices[0].summary, icon: detailServices[0].icon, cta: "Explore tree pruning" },
  { slug: detailServices[1].slug, name: detailServices[1].name, summary: detailServices[1].summary, icon: detailServices[1].icon, cta: "Explore tree removal" },
  { slug: detailServices[2].slug, name: detailServices[2].name, summary: detailServices[2].summary, icon: detailServices[2].icon, cta: "Explore plant health care" },
  { slug: detailServices[3].slug, name: detailServices[3].name, summary: detailServices[3].summary, icon: detailServices[3].icon, cta: "Explore cabling and bracing" },
  { slug: fuelCard.slug, name: fuelCard.name, summary: fuelCard.summary, icon: fuelCard.icon, cta: "Explore fuel mitigation" },
  { slug: detailServices[4].slug, name: detailServices[4].name, summary: detailServices[4].summary, icon: detailServices[4].icon, cta: "Explore tree risk assessment" },
  { slug: detailServices[5].slug, name: detailServices[5].name, summary: detailServices[5].summary, icon: detailServices[5].icon, cta: "Contact our team" },
  { slug: detailServices[6].slug, name: detailServices[6].name, summary: detailServices[6].summary, icon: detailServices[6].icon, cta: "Schedule a consultation" },
];

export function getDetailService(slug: string) {
  return detailServices.find((service) => service.slug === slug);
}

export const serviceAreaSentence =
  "Aspen, Carbondale, Snowmass Village, Woody Creek, Basalt, New Castle, Old Snowmass, El Jebel, Redstone, Glenwood Springs, and Marble.";

export const reviewShots = [
  { src: "/images/reviews/review-1.png", width: 302, height: 488, alt: "Screenshot of a Google review on the Treeline Forestry website" },
  { src: "/images/reviews/review-2.png", width: 302, height: 488, alt: "Screenshot of a Google review on the Treeline Forestry website" },
  { src: "/images/reviews/review-3.png", width: 301, height: 490, alt: "Screenshot of a Google review on the Treeline Forestry website" },
  { src: "/images/reviews/review-4.png", width: 301, height: 488, alt: "Screenshot of a Google review on the Treeline Forestry website" },
];
