/** PRD 09 — authoritative source for method copy across all pages. */
export type Stage = {
  index: string;
  name: string;
  experience: string;
  deliverable: string;
  icon: string;
  /**
   * Background for the homepage process slide. `video` is optional; until a
   * clip is supplied the poster image shows on its own. Videos live in
   * /public/videos/method, muted and greyscale; posters are their first frame.
   */
  media: { video?: string; poster: string };
};

export const stages: Stage[] = [
  {
    index: "01",
    name: "Understand",
    experience:
      "We listen to the dream, then clarify the problem, users, goals, constraints and commercial context.",
    deliverable: "Discovery summary, problem definition, assumptions, success criteria.",
    icon: "Magnifier",
    media: { video: "/videos/method/understand.mp4", poster: "/videos/method/understand-poster.jpg" },
  },
  {
    index: "02",
    name: "Design",
    experience:
      "We make the idea visible through flows, prototypes, interface design and architecture.",
    deliverable: "Approved UX direction, technical plan, requirements baseline.",
    icon: "RulerPen",
    media: { poster: "/images/services/product-strategy-design.jpg" },
  },
  {
    index: "03",
    name: "Build",
    experience:
      "A cross-functional team develops in increments and demonstrates real progress.",
    deliverable: "Reviewable increments, change log, milestone demos.",
    icon: "Hammer",
    media: { poster: "/images/services/software-engineering.jpg" },
  },
  {
    index: "04",
    name: "Test",
    experience:
      "We validate workflows, security, reliability and real-world edge cases. You test staging.",
    deliverable: "QA evidence, defect resolution, client staging feedback and acceptance.",
    icon: "ClipboardCheck",
    media: { poster: "/images/services/quality-assurance.jpg" },
  },
  {
    index: "05",
    name: "Launch",
    experience:
      "After release gates and your approval, we carefully put the product into production.",
    deliverable: "Deployment, smoke checks, rollback plan, handover.",
    icon: "Rocket",
    media: { poster: "/images/services/cloud-devops-support.jpg" },
  },
  {
    index: "06",
    name: "Improve",
    experience:
      "We monitor, learn and propose fixes or new capabilities under agreed support terms.",
    deliverable: "Post-launch report, feedback backlog, improvement plan.",
    icon: "Refresh",
    media: { poster: "/images/services/ai-automation.jpg" },
  },
];

/** PRD 9.1 — cross-cutting commitments that span every stage. */
export const crossCutting = [
  {
    name: "Transparent collaboration",
    text: "Shared status and review checkpoints matched to the engagement.",
  },
  {
    name: "Continuous QA",
    text: "Test strategy starts during discovery; verification runs through implementation.",
  },
  {
    name: "Client control",
    text: "Design review, staged demonstrations and explicit staging acceptance before go-live.",
  },
  {
    name: "Responsible change",
    text: "Scope, timeline and acceptance changes are documented and approved.",
  },
  {
    name: "Practical support",
    text: "Post-launch obligations follow the agreement, not an unlimited guarantee.",
  },
];
