import { z } from "zod";

/** PRD 10.2 — service interest options match the six pillars exactly. */
export const SERVICE_INTEREST = [
  "Product strategy & design",
  "Software engineering",
  "Quality assurance",
  "AI & automation",
  "Security & reliability",
  "Cloud & DevOps",
  "Not sure",
] as const;

export const BUDGET_RANGE = [
  "Undecided",
  "Under $5,000",
  "$5,000 – $15,000",
  "$15,000 – $50,000",
  "Over $50,000",
] as const;

export const TIMEFRAME = ["As soon as practical", "1–3 months", "Flexible"] as const;

export const PARTNERSHIP_CATEGORY = ["Referral", "Co-build", "Strategic", "Other"] as const;

const name = z
  .string()
  .trim()
  .min(2, "Please enter at least 2 characters.")
  .max(100, "Please keep this under 100 characters.");

const email = z
  .string()
  .trim()
  .toLowerCase()
  .min(5, "Please enter an email address.")
  .max(254, "That email address is too long.")
  .pipe(z.email("Please enter a valid email address."));

const message = z
  .string()
  .trim()
  .min(20, "Please give us at least 20 characters so we can respond usefully.")
  .max(3000, "Please keep this under 3,000 characters.");

const consent = z
  .literal("on", { error: "Please acknowledge the privacy notice." })
  .transform(() => true);

/** Shared anti-abuse fields. The honeypot must stay empty. */
const common = {
  website: z.string().max(0).optional().or(z.literal("")),
  idempotencyKey: z.string().uuid().optional(),
  sourcePath: z.string().max(512).optional(),
};

export const projectInquirySchema = z.object({
  type: z.literal("project"),
  name,
  email,
  company: z.string().trim().max(120, "Please keep this under 120 characters.").optional().or(z.literal("")),
  serviceInterest: z.enum(SERVICE_INTEREST, {
    error: "Please choose the closest area of interest.",
  }),
  message,
  budget: z.enum(BUDGET_RANGE).optional().or(z.literal("")),
  timeframe: z.enum(TIMEFRAME).optional().or(z.literal("")),
  consent,
  ...common,
});

export const partnershipInquirySchema = z.object({
  type: z.literal("partnership"),
  name,
  email,
  organization: z.string().trim().max(120, "Please keep this under 120 characters.").optional().or(z.literal("")),
  category: z.enum(PARTNERSHIP_CATEGORY, {
    error: "Please choose a partnership type.",
  }),
  message,
  link: z
    .string()
    .trim()
    .max(512)
    .pipe(z.url("Please enter a full URL, including https://"))
    .optional()
    .or(z.literal("")),
  consent,
  ...common,
});

export type ProjectInquiry = z.infer<typeof projectInquirySchema>;
export type PartnershipInquiry = z.infer<typeof partnershipInquirySchema>;
export type Inquiry = ProjectInquiry | PartnershipInquiry;

export type InquiryType = "project" | "partnership";
