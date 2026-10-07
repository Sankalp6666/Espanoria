import "server-only";

/**
 * A small in-memory limiter that stops the inbox from being flooded.
 * It is best-effort: each server instance keeps its own memory, which is
 * enough to block accidental repeats and simple bots without extra services.
 */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_TRACKED_KEYS = 5_000;

const requestLog = new Map<string, number[]>();

function prune(now: number) {
  for (const [key, timestamps] of requestLog) {
    const newest = timestamps.at(-1);
    if (newest === undefined || now - newest >= WINDOW_MS) requestLog.delete(key);
  }
  // Still too many? Drop the oldest entries (Maps keep insertion order).
  while (requestLog.size > MAX_TRACKED_KEYS) {
    const oldestKey = requestLog.keys().next().value;
    if (oldestKey === undefined) break;
    requestLog.delete(oldestKey);
  }
}

/**
 * Records one request for `key` and reports whether it is over `limit`
 * requests in the last 10 minutes.
 */
export function isRateLimited(key: string, limit: number, now = Date.now()): boolean {
  const recent = (requestLog.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
  const limited = recent.length >= limit;
  if (!limited) recent.push(now);

  requestLog.delete(key);
  requestLog.set(key, recent);
  if (requestLog.size > MAX_TRACKED_KEYS) prune(now);

  return limited;
}
