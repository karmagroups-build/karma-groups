/**
 * Exports the local JSONL fallback store to spreadsheet-safe CSV.
 *
 * This exists for the development/self-hosted destination only. When
 * INQUIRY_WEBHOOK_URL points at a managed sheet, the operator exports
 * CSV/XLSX from that provider's own tooling — there is no admin UI in v1 and
 * none is planned (PRD 10.1).
 *
 *   node scripts/export-inquiries.mjs .data/inquiries.jsonl > leads.csv
 */
import { readFileSync } from "node:fs";

const input = process.argv[2] ?? process.env.INQUIRY_FILE;
if (!input) {
  console.error("Usage: node scripts/export-inquiries.mjs <path-to-jsonl>");
  process.exit(1);
}

const COLUMNS = [
  "id",
  "receivedAt",
  "type",
  "name",
  "email",
  "organization",
  "category",
  "budget",
  "timeframe",
  "link",
  "message",
  "sourcePath",
];

/** A leading =, +, -, @, tab or CR is executed as a formula by spreadsheets. */
const neutralize = (v) => (/^[=+\-@\t\r]/.test(v) ? `'${v}` : v);
const cell = (v) => `"${neutralize(String(v ?? "")).replace(/"/g, '""')}"`;

const rows = readFileSync(input, "utf8")
  .split("\n")
  .filter(Boolean)
  .map((line) => JSON.parse(line));

const seen = new Set();
const unique = rows.filter((r) => {
  if (seen.has(r.id)) return false;
  seen.add(r.id);
  return true;
});

// BOM so Excel reads the UTF-8 correctly; CRLF per RFC 4180.
const out = [
  COLUMNS.join(","),
  ...unique.map((row) => COLUMNS.map((c) => cell(row[c])).join(",")),
].join("\r\n");

process.stdout.write(`﻿${out}\r\n`);
console.error(
  `Exported ${unique.length} record(s)${
    rows.length !== unique.length ? ` (${rows.length - unique.length} duplicate id(s) dropped)` : ""
  }.`,
);
