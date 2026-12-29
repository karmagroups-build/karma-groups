/**
 * PRD 8.3 (team register) and PRD 8.2 (advisors).
 *
 * The register is internal. `consent` is the publish gate: a person appears on
 * the site only after they approve name, role and photo in writing. No
 * fictional profiles, and no photography is invented — people without an
 * approved photo degrade to an initials composition (PRD Beat 07).
 */
export type TeamMember = {
  name: string;
  role: string;
  team: "Leadership" | "Marketing" | "Product and Engineering";
  consent: boolean;
  photo?: string;
  /** Shown on the homepage team carousel, in register order. */
  featured?: boolean;
  /** One or two sentences on what they own. Only the person's approved words. */
  bio?: string;
  /** Public LinkedIn profile, shown as a link under the role when set. */
  linkedin?: string;
};

/*
 * Photos live in /public/images/team, named after the person. Names and roles
 * of the featured members follow the files supplied with their photos.
 */
export const team: TeamMember[] = [
  { name: "Obioma Ezeocha", role: "CEO", team: "Leadership", consent: true, featured: true },
  { name: "Omilabu Samuel", role: "Creative Director", team: "Marketing", consent: true, featured: true, photo: "/images/team/omilabu-samuel.jpg" },
  { name: "Oluwatunmise Ileri", role: "Executive Assistant", team: "Leadership", consent: true, featured: true, photo: "/images/team/oluwatunmise-ileri.jpg" },
  { name: "Olusayo Kuti", role: "Human Resources", team: "Leadership", consent: true, featured: true, photo: "/images/team/olusayo-kuti.jpg" },
  { name: "Jiwon Koh", role: "Marketing", team: "Marketing", consent: true, featured: true, photo: "/images/team/jiwon-koh.jpg" },
  { name: "Divine Adeniji", role: "Designer", team: "Marketing", consent: true, featured: true, photo: "/images/team/divine.jpg" },
  { name: "Emmanuel Dele", role: "Designer", team: "Marketing", consent: true, featured: true },
  { name: "Eren", role: "Design", team: "Marketing", consent: false },
  { name: "Poju", role: "Brand Design", team: "Marketing", consent: false },
  { name: "Murewa Abiodun", role: "Design Engineer", team: "Product and Engineering", consent: true, featured: true },
  { name: "Oludinmu Joshua", role: "Software Developer", team: "Product and Engineering", consent: true, featured: true },
  { name: "Adebayo", role: "Lead Engineer", team: "Product and Engineering", consent: false },
  { name: "Cybersmith", role: "Design Engineer", team: "Product and Engineering", consent: false },
  { name: "Prosper", role: "Backend Engineer", team: "Product and Engineering", consent: false },
  { name: "Wave", role: "Senior Engineer", team: "Product and Engineering", consent: false },
  { name: "Tofunmi", role: "UI/UX Designer", team: "Product and Engineering", consent: false },
  { name: "Doyin", role: "UI/UX Designer", team: "Product and Engineering", consent: false },
];

export const featuredTeam = team.filter((m) => m.featured && m.consent);

export const teamCount = team.length;
export const consentedTeam = team.filter((m) => m.consent);

/**
 * PRD 8.2 — advisors. Separate block, never part of the delivery team.
 * Naming an organisation is not an endorsement by it, and no organisation
 * logo may be shown without that organisation's written permission.
 */
export type Advisor = {
  name: string;
  /** Approved affiliation wording only. */
  affiliation: string;
  title: string;
  /** Max 40 words once approved. */
  bio?: string;
  consent: boolean;
  note: string;
};

export const advisors: Advisor[] = [
  {
    name: "Bryan Adamson",
    affiliation: "Affiliation to be confirmed",
    title: "Advisor",
    consent: false,
    note: "Held until written consent and approved bio.",
  },
  {
    name: "Uwa Suleiman",
    affiliation: "NITDA — role held in a personal capacity",
    title: "Advisor",
    consent: false,
    note: "Held until written consent; affiliation wording to be approved.",
  },
  {
    name: "Sam Onye",
    affiliation: "Trace",
    title: "Advisor",
    consent: false,
    note: "Held until written consent and approved affiliation wording.",
  },
];

export const consentedAdvisors = advisors.filter((a) => a.consent);

export const advisoryRules = [
  "Advisors are not employees and do not deliver client work.",
  "Naming an organisation does not mean that organisation endorses KARMA.",
  "No organisation's logo is shown without that organisation's written permission.",
];

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}
