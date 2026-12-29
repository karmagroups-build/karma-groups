/**
 * Site configuration — PRD 12.2 "Site configuration" content model.
 * Verified contacts are gated: destinations must be re-confirmed by the
 * product owner before deployment (PRD 10.6), so they live in one place.
 */
const generalEmail = "hello@karmagroups.tech";
const partnershipEmail = "hello-admin@karmagroups.tech";

export const site = {
  entity: "KARMA Groups",
  brand: "KARMA",
  descriptor: "Technology Agency and Product Studio",
  soul: "To take people's dreams from idea to product.",
  promise:
    "We partner with clients to turn ambitious ideas into well-designed, tested and usable digital products.",
  mission:
    "To design and build reliable technology that solves real business problems, improves digital experiences, and helps organizations scale.",
  vision:
    "To shape the future of digital innovation by building exceptional talent, products, and technology that help businesses and communities grow.",
  philosophy: ["Precision-driven", "People-centered", "Solution-oriented"],
  slogan: "Build Bold. Design Clean. Deliver Fast.",
  /** Homepage search title and description. */
  seo: {
    title: "KARMA Groups | Software Development, Product Engineering & AI",
    description:
      "KARMA Groups helps businesses and founders build reliable digital products through product strategy, UI/UX design, software engineering, quality assurance and AI automation.",
  },
  /**
   * Shown under the contact buttons when set, e.g. "We reply within two
   * working days." TODO(owner): fill in once the team commits to a time.
   */
  replyTime: "",
  /**
   * The address the site is actually served from. Canonicals, Open Graph,
   * the sitemap and robots.txt all derive from it, so it must match the
   * deployment. Defaults to the production domain; set NEXT_PUBLIC_SITE_URL
   * (no trailing slash) to override it, e.g. for a preview deployment.
   */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.karmagroups.tech").replace(/\/+$/, ""),
  locale: "en",
  contacts: {
    general: generalEmail,
    partnership: partnershipEmail,
    linkedin: "https://www.linkedin.com/company/karma-groups/",
  },
  cta: {
    primary: { label: "Start a project", href: `mailto:${generalEmail}` },
    secondary: { label: "Explore our work", href: "/work" },
    partnership: { label: "Discuss a partnership", href: `mailto:${partnershipEmail}` },
  },
} as const;

export type NavItem = { id: string; label: string; href: string };

/** Header menu: sections of the homepage, by their element id. */
export const navigation: NavItem[] = [
  { id: "capability", label: "Services", href: "/#capability" },
  { id: "studio", label: "Projects", href: "/#studio" },
  { id: "method", label: "Process", href: "/#method" },
  { id: "partners", label: "Partners", href: "/#partners" },
  { id: "people", label: "Team", href: "/#people" },
  { id: "invitation", label: "Contact", href: "/#invitation" },
];

export type FooterLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type FooterColumn = {
  heading: string;
  links: FooterLink[];
};

/** Sitemap columns either side of the footer mark. */
export const footerColumns: FooterColumn[] = [
  {
    heading: "Explore",
    links: [
      { label: "Services", href: "/#capability" },
      { label: "Work", href: "/work" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: site.cta.primary.label, href: site.cta.primary.href },
      { label: site.cta.partnership.label, href: site.cta.partnership.href },
    ],
  },
  {
    heading: "Connect",
    links: [
      { label: "LinkedIn", href: site.contacts.linkedin, external: true },
      { label: "Email", href: `mailto:${site.contacts.general}` },
      { label: "Partnerships", href: `mailto:${site.contacts.partnership}` },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy", href: "/privacy" },
      { label: "Accessibility", href: "/accessibility" },
    ],
  },
];
