/** PRD 06 — six service pillars. Icon keys map to nucleo-glass components. */
export type Service = {
  slug: string;
  index: string;
  name: string;
  /** One-line capability for the homepage system view. */
  capability: string;
  /** Client-facing scope / deliverables. */
  deliverables: string[];
  /** Representative deliverable shown on the homepage card. */
  artifact: string;
  icon: string;
  /** Homepage card image, under /public. Every image is 4:3 greyscale. */
  image: string;
};

export const services: Service[] = [
  {
    slug: "product-strategy-design",
    index: "01",
    name: "Product Strategy & Design",
    capability: "We turn an ambition into a defined product with a tested interface.",
    deliverables: [
      "Discovery and problem definition",
      "Feature definition and scoping",
      "UX research, flows and prototypes",
      "UI design and design systems",
    ],
    artifact: "Approved UX direction",
    icon: "RulerPen",
    image: "/images/services/product-strategy-design.jpg",
  },
  {
    slug: "software-engineering",
    index: "02",
    name: "Software Engineering",
    capability: "We build the product in reviewable increments you can see working.",
    deliverables: [
      "Web and mobile products",
      "Internal tools and enterprise portals",
      "Integrations and scalable APIs",
      "Reviewable increments and milestone demos",
    ],
    artifact: "Working increment",
    icon: "CodeEditor",
    image: "/images/services/software-engineering.jpg",
  },
  {
    slug: "quality-assurance",
    index: "03",
    name: "Quality Assurance",
    capability: "We test the workflows that matter before anyone else has to.",
    deliverables: [
      "Manual and automated testing",
      "Regression and risk-based validation",
      "Release readiness review",
      "Test reporting and QA evidence",
    ],
    artifact: "Release readiness report",
    icon: "ClipboardCheck",
    image: "/images/services/quality-assurance.jpg",
  },
  {
    slug: "ai-automation",
    index: "04",
    name: "AI & Intelligent Automation",
    capability: "We automate the work that should be automatic, with a human exit.",
    deliverables: [
      "Practical AI workflows",
      "Agentic systems",
      "Process automation",
      "Clear human exception paths",
    ],
    artifact: "Automated workflow",
    icon: "Bot2",
    image: "/images/services/ai-automation.jpg",
  },
  {
    slug: "security-reliability",
    index: "05",
    name: "Security & Reliability",
    capability: "We check access, risk and failure modes while the product is built.",
    deliverables: [
      "Security-conscious implementation",
      "Auth and access checks",
      "Risk reviews",
      "Operational resilience",
    ],
    artifact: "Risk review",
    icon: "GearKeyhole",
    image: "/images/services/security-reliability.jpg",
  },
  {
    slug: "cloud-devops-support",
    index: "06",
    name: "Cloud, DevOps & Support",
    capability: "We put it into production and keep it running on agreed terms.",
    deliverables: [
      "Infrastructure and CI/CD",
      "Deployment and monitoring",
      "Technical handover",
      "Post-release support",
    ],
    artifact: "Deployment and handover",
    icon: "CloudUpload",
    image: "/images/services/cloud-devops-support.jpg",
  },
];

/** PRD 6.1 — how clients engage. */
export const engagementModels = [
  {
    name: "Project-based",
    summary:
      "Defined scope, deliverables, milestones, review points and acceptance criteria.",
    fit: "You know what you want to build and need it delivered.",
  },
  {
    name: "Retainer",
    summary:
      "Agreed recurring engineering, design and QA capacity with a review cadence and support boundaries.",
    fit: "You need continuous capacity against a moving roadmap.",
  },
  {
    name: "Partnership",
    summary:
      "Collaborative ventures, co-development, referrals or shared opportunities, subject to separate terms.",
    fit: "You want to build or go to market together.",
  },
];

/** PRD 6.1 — what is standard versus separately scoped. Stated plainly. */
export const commercialNotes = [
  "Ongoing maintenance, infrastructure charges and third-party subscriptions are agreed per engagement.",
  "Intellectual-property rights and warranty or support windows are set in the agreement, not assumed.",
  "Post-launch obligations follow the agreement. We do not promise unlimited support.",
];
