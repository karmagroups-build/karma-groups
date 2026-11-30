/**
 * Per-instance sliding window limiter.
 *
 * This is deliberately simple: it stops casual flooding from one address on
 * one server process. It is NOT a distributed limit — on multiple instances
 * each keeps its own counter, so put a platform-level rule (WAF, edge rate
 * limit) in front of this before launch. See docs/inquiry-workflow.md.
 */
type Hit = { count: number; resetAt: number };

const buckets = new Map<string, Hit>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

export function rateLimit(key: string): { ok: boolean; retryAfterSeconds: number } {
  const now = Date.now();
  const hit = buckets.get(key);

  if (!hit || hit.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return { ok: true, retryAfterSeconds: 0 };
  }

  hit.count += 1;
  if (hit.count > MAX_PER_WINDOW) {
    return { ok: false, retryAfterSeconds: Math.ceil((hit.resetAt - now) / 1000) };
  }
  return { ok: true, retryAfterSeconds: 0 };
}

/** Keeps the map from growing without bound on a long-lived process. */
export function sweep(): void {
  const now = Date.now();
  for (const [key, hit] of buckets) {
    if (hit.resetAt <= now) buckets.delete(key);
  }
}
