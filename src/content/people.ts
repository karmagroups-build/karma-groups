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
  /** Featured in the Beat 07 grid once consent is recorded. */
  featured?: boolean;
};

export const team: TeamMember[] = [
  { name: "Ezeocha Obioma", role: "CEO / Founder", team: "Leadership", consent: false, featured: true },
  { name: "Olusayo Kuti", role: "Human Relations", team: "Leadership", consent: false },
  { name: "Oluwatunmise", role: "Executive Assistant", team: "Leadership", consent: false },
  { name: "Omilabu Samuel", role: "Creative Director", team: "Marketing", consent: false, featured: true },
  { name: "Jiwon Koh", role: "Marketing", team: "Marketing", consent: false },
  { name: "Dele", role: "Design", team: "Marketing", consent: false },
  { name: "Divine", role: "Design", team: "Marketing", consent: false },
  { name: "Eren", role: "Design", team: "Marketing", consent: false },
  { name: "Poju", role: "Brand Design", team: "Marketing", consent: false },
  { name: "Adebayo", role: "Lead Engineer", team: "Product and Engineering", consent: false, featured: true },
  { name: "Cybersmith", role: "Design Engineer", team: "Product and Engineering", consent: false, featured: true },
  { name: "Prosper", role: "Backend Engineer", team: "Product and Engineering", consent: false },
  { name: "Wave", role: "Senior Engineer", team: "Product and Engineering", consent: false },
  { name: "Tofunmi", role: "UI/UX Designer", team: "Product and Engineering", consent: false },
  { name: "Doyin", role: "UI/UX Designer", team: "Product and Engineering", consent: false },
  { name: "Joshua", role: "Software Engineer", team: "Product and Engineering", consent: false },
];

/** The four chosen for Beat 07, rendered as placeholders until consent lands. */
export const featuredTeam = team.filter((m) => m.featured).slice(0, 4);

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
