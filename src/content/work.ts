/**
 * PRD 08 — client evidence.
 *
 * Every case is held until a content approval record exists (owner, permission
 * status, evidence source, approved copy). `published: false` is the default
 * and the site says so plainly rather than inventing proof.
 */
export type CaseStudy = {
  slug: string;
  client: string;
  /** Exactly what KARMA contributed. Never widened. */
  contribution: string;
  disciplines: string[];
  context: string;
  published: boolean;
  /**
   * Whether the entry appears on /work at all, even as "Client withheld".
   * Entries held from public release entirely stay in the register only.
   */
  listed: boolean;
  releaseControl: string;
};

export const cases: CaseStudy[] = [
  {
    slug: "24hr-truck-services",
    client: "24Hr Truck Services",
    contribution:
      "QA, software-development support, release validation and mission-critical user-flow engineering.",
    disciplines: ["Quality Assurance", "Software Engineering", "Release validation"],
    context:
      "A dispatch and service operation where a failed booking flow is a failed job.",
    published: false,
    listed: true,
    releaseControl:
      "Verify contracting entity, permissible title and screenshots, and exact KARMA scope.",
  },
  {
    slug: "itestify",
    client: "iTestify",
    contribution:
      "QA, regression, security-focused review and technical risk identification.",
    disciplines: ["Quality Assurance", "Security review"],
    context: "A platform where regressions reach users faster than they are found.",
    published: false,
    listed: true,
    releaseControl: "Verify organization attribution and publication permission.",
  },
  {
    slug: "bulwark-pharmacy",
    client: "Bulwark Pharmacy",
    contribution: "Web implementation and patient-centered digital experience support.",
    disciplines: ["Software Engineering", "Product Strategy & Design"],
    context: "A pharmacy whose patients needed a clearer route to what they came for.",
    published: false,
    listed: true,
    releaseControl: "Verify scope and live project assets.",
  },
  {
    slug: "hube",
    client: "Hube",
    contribution: "QA, growth support and marketplace ecosystem work.",
    disciplines: ["Quality Assurance", "Growth support"],
    context: "A marketplace balancing both sides of its ecosystem.",
    published: false,
    listed: true,
    releaseControl:
      "Differentiate a personal staff role from a KARMA engagement before publishing.",
  },
  {
    slug: "brandbuild",
    client: "BrandBuild",
    contribution: "Technical narrative referenced in v2.0; not in the canonical case list.",
    disciplines: ["Software Engineering"],
    context: "Held from public release entirely.",
    published: false,
    listed: false,
    releaseControl:
      "Hold until claim, ownership and consent are confirmed (PRD 08).",
  },
];

/** Entries shown on /work. */
export const listedCases = cases.filter((c) => c.listed);
export const publishedCases = cases.filter((c) => c.published);
export const heldCases = cases.filter((c) => !c.published);

/** PRD 8.1 — the shape every published case must take. */
export const caseStructure = [
  { name: "Context", question: "What challenge did the organization face?" },
  { name: "Scope", question: "Exactly what did KARMA deliver or contribute?" },
  { name: "Constraints", question: "What made the technical problem challenging?" },
  { name: "Approach", question: "Which architecture, UX, QA or operational decisions can be discussed publicly?" },
  { name: "Outcome", question: "Which documented and approved results can we show?" },
  { name: "Evidence", question: "What approved visual proof or anonymized artifact supports it?" },
];
