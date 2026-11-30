/**
 * Form state shared between the server action and the client form.
 *
 * It lives here rather than in the action module because a "use server" file
 * may only export async functions — exporting the initial-state object from
 * there fails at runtime, not at build time.
 */
export type InquiryState = {
  status: "idle" | "success" | "error";
  /** Field-level messages, keyed by input name. */
  errors?: Record<string, string>;
  /** One message for the form as a whole. */
  message?: string;
  /** Present on success so the confirmation can reference the submission. */
  reference?: string;
};

export const initialInquiryState: InquiryState = { status: "idle" };
