/**
 * Spreadsheet-safe values (PRD 13.4).
 *
 * A cell beginning with =, +, -, @, tab or carriage return is executed as a
 * formula by Excel, Sheets and Numbers. Prefixing with an apostrophe keeps the
 * value readable while stopping it being evaluated, and line breaks and
 * Unicode are preserved rather than stripped.
 */
const FORMULA_PREFIX = /^[=+\-@\t\r]/;

export function neutralizeFormula(value: string): string {
  return FORMULA_PREFIX.test(value) ? `'${value}` : value;
}

/** Removes control characters that corrupt a CSV, keeping newlines and tabs. */
export function stripControlChars(value: string): string {
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "");
}

export function cleanField(value: unknown): string {
  if (value == null) return "";
  return stripControlChars(String(value)).trim();
}

/** Quotes a value for CSV output and neutralizes formulas. */
export function toCsvCell(value: unknown): string {
  const cleaned = neutralizeFormula(cleanField(value));
  return `"${cleaned.replace(/"/g, '""')}"`;
}
