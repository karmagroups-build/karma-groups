import "server-only";
import { randomUUID, timingSafeEqual } from "node:crypto";
import { appendFile, mkdir } from "node:fs/promises";
import { dirname } from "node:path";
import type { Inquiry } from "./schema";
import { cleanField, neutralizeFormula } from "./sanitize";

/**
 * Inquiry persistence (PRD 10.4 / 10.5).
 *
 * The record is written to a private destination chosen by environment, never
 * from the browser: no spreadsheet credential ever reaches the client bundle.
 *
 *   INQUIRY_WEBHOOK_URL    endpoint that appends a row to the private sheet
 *                          (an Apps Script web app bound to the Sheet, or any
 *                          managed forms service)
 *   INQUIRY_WEBHOOK_SECRET sent as X-KARMA-Signature for the endpoint to check
 *   INQUIRY_FILE           local JSONL fallback, for development only
 *
 * A submission is reported as successful only after the destination confirms
 * the write.
 */
export type StoredRecord = {
  id: string;
  receivedAt: string;
  type: Inquiry["type"];
  name: string;
  email: string;
  organization: string;
  category: string;
  message: string;
  budget: string;
  timeframe: string;
  link: string;
  sourcePath: string;
};

export type StoreResult =
  | { ok: true; id: string }
  | { ok: false; reason: "unconfigured" | "rejected" | "unreachable" };

/** Flattens an inquiry into the column shape the spreadsheet expects. */
export function toRecord(inquiry: Inquiry): StoredRecord {
  const shared = {
    id: randomUUID(),
    receivedAt: new Date().toISOString(),
    type: inquiry.type,
    name: neutralizeFormula(cleanField(inquiry.name)),
    email: neutralizeFormula(cleanField(inquiry.email)),
    message: neutralizeFormula(cleanField(inquiry.message)),
    sourcePath: cleanField(inquiry.sourcePath),
  };

  if (inquiry.type === "project") {
    return {
      ...shared,
      organization: neutralizeFormula(cleanField(inquiry.company)),
      category: cleanField(inquiry.serviceInterest),
      budget: cleanField(inquiry.budget),
      timeframe: cleanField(inquiry.timeframe),
      link: "",
    };
  }

  return {
    ...shared,
    organization: neutralizeFormula(cleanField(inquiry.organization)),
    category: cleanField(inquiry.category),
    budget: "",
    timeframe: "",
    link: neutralizeFormula(cleanField(inquiry.link)),
  };
}

export function isConfigured(): boolean {
  return Boolean(process.env.INQUIRY_WEBHOOK_URL || process.env.INQUIRY_FILE);
}

export async function persist(record: StoredRecord): Promise<StoreResult> {
  const webhook = process.env.INQUIRY_WEBHOOK_URL;

  if (webhook) {
    try {
      const body = JSON.stringify(record);
      const headers: Record<string, string> = { "content-type": "application/json" };
      const secret = process.env.INQUIRY_WEBHOOK_SECRET;
      if (secret) headers["x-karma-signature"] = secret;

      const res = await fetch(webhook, {
        method: "POST",
        headers,
        body,
        cache: "no-store",
        signal: AbortSignal.timeout(10_000),
      });

      if (!res.ok) return { ok: false, reason: "rejected" };
      return { ok: true, id: record.id };
    } catch {
      // Never log the body: it holds the sender's personal data (PRD 13.2).
      return { ok: false, reason: "unreachable" };
    }
  }

  const file = process.env.INQUIRY_FILE;
  if (file) {
    try {
      await mkdir(dirname(file), { recursive: true });
      await appendFile(file, `${JSON.stringify(record)}\n`, "utf8");
      return { ok: true, id: record.id };
    } catch {
      return { ok: false, reason: "unreachable" };
    }
  }

  return { ok: false, reason: "unconfigured" };
}

/** Constant-time comparison for the webhook secret, where a route needs it. */
export function secretMatches(given: string, expected: string): boolean {
  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}
