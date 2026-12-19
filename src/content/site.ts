/**
 * Site configuration — PRD 12.2 "Site configuration" content model.
 * Verified contacts are gated: destinations must be re-confirmed by the
 * product owner before deployment (PRD 10.6), so they live in one place.
 */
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
  url: "https://karmagroups.com",
  locale: "en",
  contacts: {
    general: "karmagroups19@gmail.com",
    partnership: "obioken.360@gmail.com",
    linkedin: "https://www.linkedin.com/company/karma-groups/",
  },
  cta: {
    primary: { label: "Start a project", href: "mailto:karmagroups19@gmail.com" },
    secondary: { label: "Explore our work", href: "/work" },
    partnership: { label: "Discuss a partnership", href: "mailto:obioken.360@gmail.com" },
  },
} as const;

export type NavItem = { id: string; label: string; href: string };

export const navigation: NavItem[] = [
  { id: "services", label: "Services", href: "/services" },
  { id: "products", label: "Products", href: "/products" },
  { id: "work", label: "Work", href: "/work" },
  { id: "about", label: "About", href: "/about" },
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

/** Sitemap columns for the frosted footer overlay. */
export const footerColumns: FooterColumn[] = [
  {
    heading: "Explore",
    links: [
      { label: "Services", href: "/services" },
      { label: "Products", href: "/products" },
      { label: "Work", href: "/work" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "/about" },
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

/** Homepage beats, used by the scroll spy (PRD 5). */
export const homeBeats: NavItem[] = [
  { id: "promise", label: "Promise", href: "#promise" },
  { id: "belief", label: "Belief", href: "#belief" },
  { id: "capability", label: "Capability", href: "#capability" },
  { id: "studio", label: "Studio", href: "#studio" },
  { id: "method", label: "Method", href: "#method" },
  { id: "people", label: "People", href: "#people" },
  { id: "invitation", label: "Invitation", href: "#invitation" },
];
