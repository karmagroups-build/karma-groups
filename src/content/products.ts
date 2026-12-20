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
  /** Public product site. The homepage button only renders when this is set. */
  url?: string;
  /** Homepage carousel image, 4:3, under /public/images/projects. */
  image?: string;
  /** One line from the product's own site, shown under its name on the homepage. */
  tagline?: string;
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
    url: "https://campuspulse-frontend-lac.vercel.app/",
    image: "/images/projects/campuspulse.jpg",
    tagline: "Every event on campus, in one feed. And a real headcount at the door.",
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
    image: "/images/projects/tovi.jpg",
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
    image: "/images/projects/greenlit.jpg",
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
    url: "https://tracckapp.vercel.app/",
    image: "/images/projects/tracck.jpg",
    tagline:
      "Paste a job description and get a tailored resume where every line traces back to something you actually did.",
  },
  {
    slug: "stellara",
    name: "Stellara",
    problem:
      "Primary pupils preparing for Common Entrance practise without anyone tracking what they have actually mastered.",
    audience: "Primary 5 and 6 pupils and their parents",
    category: "Education",
    stage: "In development",
    stageNote: "In development. Stage to confirm.",
    order: 5,
    published: true,
    url: "https://stellara-umber-two.vercel.app/",
    image: "/images/projects/stellara.jpg",
    tagline:
      "A personal tutor that knows your child, with a weekly report built on evidence, not grades.",
  },
  {
    // Formerly NutriAI. TODO(owner): add the ChopWise site as `url` once it is
    // live, and swap the image for the new brand identity.
    slug: "chopwise",
    name: "ChopWise",
    problem:
      "Nutrition advice rarely fits Nigerian food, Nigerian bodies or a woman's cycle.",
    audience: "People managing how they eat, starting in Nigeria",
    category: "Health and nutrition",
    stage: "In development",
    stageNote: "In development. Stage to confirm.",
    order: 6,
    published: true,
    // https://nutri-ai-s8v9.vercel.app/ returned 404 on 2026-12-20, so no
    // "Visit" button is shown.
    image: "/images/projects/nutriai.jpg",
    tagline:
      "Cycle-aware meal plans, photo-based food scanning and a culturally fluent AI nutritionist.",
  },
  {
    slug: "gbera",
    name: "Gbera",
    // Placeholder copy: the product site was unreachable when this entry was
    // added. Replace problem, audience, category and tagline with the owner's.
    problem: "Description to confirm with the product owner.",
    audience: "To confirm",
    category: "To confirm",
    stage: "Waitlist",
    stageNote: "Waitlist open.",
    order: 7,
    published: true,
    // https://gbera-waitlist.onrender.com/ returned 404 on 2026-12-20. Restore
    // `url` once the waitlist is back up so the "Visit" button returns.
    image: "/images/projects/gbera.jpg",
    // TODO(owner): replace with a one-line description of what Gbera does.
    tagline: "Waitlist open for early access.",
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
    order: 8,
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
    order: 9,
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
    order: 10,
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
    order: 11,
    published: false,
    holdReason: "Concept direction awaiting owner approval of public stage language.",
  },
];

export const publishedProducts = products
  .filter((p) => p.published)
  .sort((a, b) => a.order - b.order);

export const heldProducts = products.filter((p) => !p.published);

/**
 * Homepage carousel: every published product with an image. CampusPulse
 * leads (PRD 7.2), then the ones with a public site, each group in register
 * order.
 */
const carouselRank = (p: Product) => (p.slug === "campuspulse" ? 0 : p.url ? 1 : 2);

export const featuredProducts = publishedProducts
  .filter((p) => p.image)
  .sort((a, b) => carouselRank(a) - carouselRank(b) || a.order - b.order);
