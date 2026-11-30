/**
 * Idempotency (PRD 10.5 step 07, AC-09).
 *
 * The browser sends one key per form instance, so a retry after a slow
 * response cannot create a second accepted record. Like the rate limiter this
 * is per-instance; the destination should also treat the record id as a unique
 * key so a multi-instance deployment stays duplicate-free.
 */
const seen = new Map<string, { id: string; at: number }>();
const TTL_MS = 30 * 60 * 1000;

export function recall(key: string | undefined): string | null {
  if (!key) return null;
  const hit = seen.get(key);
  if (!hit) return null;
  if (Date.now() - hit.at > TTL_MS) {
    seen.delete(key);
    return null;
  }
  return hit.id;
}

export function remember(key: string | undefined, id: string): void {
  if (!key) return;
  const now = Date.now();
  seen.set(key, { id, at: now });
  for (const [k, v] of seen) {
    if (now - v.at > TTL_MS) seen.delete(k);
  }
}
