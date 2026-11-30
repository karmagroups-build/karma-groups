"use server";

import { headers } from "next/headers";
import {
  projectInquirySchema,
  partnershipInquirySchema,
  type InquiryType,
} from "@/lib/inquiry/schema";
import { isConfigured, persist, toRecord } from "@/lib/inquiry/store";
import { rateLimit } from "@/lib/inquiry/ratelimit";
import { recall, remember } from "@/lib/inquiry/dedupe";
import type { InquiryState } from "@/lib/inquiry/state";

async function clientKey(): Promise<string> {
  const h = await headers();
  // Trusted only as a coarse abuse signal, never stored with the record.
  const forwarded = h.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || h.get("x-real-ip") || "unknown";
}

export async function submitInquiry(
  _prev: InquiryState,
  formData: FormData,
): Promise<InquiryState> {
  const type = String(formData.get("type") ?? "") as InquiryType;
  const schema = type === "partnership" ? partnershipInquirySchema : projectInquirySchema;

  const raw = Object.fromEntries(formData.entries());
  const parsed = schema.safeParse(raw);

  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      // Silently reject the honeypot rather than telling a bot it was caught.
      if (key === "website") {
        return {
          status: "error",
          message: "We could not accept that submission. Please try again.",
        };
      }
      if (!errors[key]) errors[key] = issue.message;
    }
    return {
      status: "error",
      errors,
      message: "Please check the highlighted fields.",
    };
  }

  const inquiry = parsed.data;

  // A retry of the same submission returns the original result, not a new row.
  const existing = recall(inquiry.idempotencyKey);
  if (existing) {
    return {
      status: "success",
      reference: existing.slice(0, 8),
      message: "Your message has been received. We'll review it and get back to you.",
    };
  }

  const limit = rateLimit(`${type}:${await clientKey()}`);
  if (!limit.ok) {
    return {
      status: "error",
      message: `Too many submissions from this connection. Please try again in about ${Math.ceil(
        limit.retryAfterSeconds / 60,
      )} minutes, or email us directly.`,
    };
  }

  if (!isConfigured()) {
    // No false success: the operator has not wired a destination yet.
    return {
      status: "error",
      message:
        "The inquiry form is not connected to its destination yet. Please email us directly — the address is below — and we will pick it up straight away.",
    };
  }

  const record = toRecord(inquiry);
  const result = await persist(record);

  if (!result.ok) {
    return {
      status: "error",
      message:
        "We could not record your message just now. Please try again, or email us directly using the address below.",
    };
  }

  remember(inquiry.idempotencyKey, result.id);

  return {
    status: "success",
    reference: result.id.slice(0, 8),
    message: "Your message has been received. We'll review it and get back to you.",
  };
}
