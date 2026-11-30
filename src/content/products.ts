/**
 * PRD 07 — proprietary product studio register.
 *
 * Governance encoded in data, not in prose:
 *  - `stage` uses only the approved vocabulary.
 *  - `published` is the owner sign-off gate (PRD 3.4). Nothing renders publicly
 *    without it; the page shows how many entries are held back instead.
 *  - `repoUrl` is only ever set where KARMA intends the source to be public
 *    (PRD 7.1). Repositories are never exposed automatically.
 */
export type ProductStage =
  | "In development"
  | "Exploring"
  | "Waitlist"
  | "Live"
  | "Concept";

export type Product = {
  slug: string;
  name: string;
  /** One-sentence problem. */
  problem: string;
  /** Intended users. */
  audience: string;
  category: string;
  stage: ProductStage;
  /** Verbatim public stage language approved in PRD 07. */
  stageNote: string;
  order: number;
  published: boolean;
  /** Why an unpublished entry is held, for the internal register view. */
  holdReason?: string;
  repoUrl?: string;
};

export const products: Product[] = [
  {
    slug: "campuspulse",
    name: "CampusPulse",
    problem:
      "Campus events are scattered across group chats, so students miss what is happening around them.",
    audience: "Students, campus organisers and societies",
    category: "Community and events",
    stage: "In development",
    stageNote: "In development.",
    order: 1,
    published: true,
  },
  {
    slug: "tovi",
    name: "Tovi",
    problem:
      "Moving a file between two devices in the same room should not require the cloud.",
    audience: "People and teams moving files between their own devices",
    category: "Developer and desktop tooling",
    stage: "In development",
    stageNote: "In development. No general-availability claim.",
    order: 2,
    published: true,
  },
  {
    slug: "greenlit",
    name: "Greenlit",
    problem:
      "Release decisions are made from memory because requirements, tests, defects and evidence live in different tools.",
    audience: "QA leads, delivery managers and release owners",
    category: "Quality and release",
    stage: "In development",
    stageNote: "In development. Live capability unverified.",
    order: 3,
    published: true,
  },
  {
    slug: "tracck",
    name: "Tracck",
    problem:
      "A resume is a claim; the evidence behind each claim is hard to carry with it.",
    audience: "Candidates and the people who assess them",
    category: "Career and credentials",
    stage: "In development",
    stageNote: "In development. Production integrations pending.",
    order: 4,
    published: true,
  },
  {
    slug: "ryde",
    name: "Ryde",
    problem:
      "Getting around a campus is a daily logistics problem with no dependable local option.",
    audience: "Students and campus transport operators",
    category: "Mobility",
    stage: "Waitlist",
    stageNote: "Waitlist and concept. Stage to confirm.",
    order: 5,
    published: true,
  },
  {
    slug: "talvia",
    name: "Talvia",
    problem:
      "Early-career talent and the employers looking for them rarely meet in the same place.",
    audience: "Early-career candidates, internship and placement employers",
    category: "Talent",
    stage: "Exploring",
    stageNote: "Discovery and validation.",
    order: 6,
    published: false,
    holdReason: "Stage to verify before publish (PRD 07).",
  },
  {
    slug: "kase-ai",
    name: "Kase AI",
    problem:
      "Teams decide to ship without a clear, auditable read on software quality.",
    audience: "QA and engineering leadership",
    category: "Quality intelligence",
    stage: "Concept",
    stageNote: "Concept and research initiative.",
    order: 7,
    published: false,
    holdReason:
      "Overlaps Greenlit. The product owner must state the distinct problem each solves, or present them as one initiative (PRD 07).",
  },
  {
    slug: "chopwise",
    name: "ChopWise",
    problem:
      "Nutrition guidance is generic because structured food information is hard to get.",
    audience: "People managing how they eat",
    category: "Health and nutrition",
    stage: "Concept",
    stageNote: "Concept and product direction.",
    order: 8,
    published: false,
    holdReason: "Concept direction awaiting owner approval of public stage language.",
  },
];

export const publishedProducts = products
  .filter((p) => p.published)
  .sort((a, b) => a.order - b.order);

export const heldProducts = products.filter((p) => !p.published);

/** PRD 7.2 — CampusPulse leads, three more alongside it. */
export const featuredProducts = publishedProducts.slice(0, 4);
