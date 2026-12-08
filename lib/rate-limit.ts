// Per-instance, best-effort sliding-window limiter (in-memory). Serverless
// instances do not share state; Upstash Redis would be the durable upgrade.
export type RateLimiter = {
  isBlocked(key: string, now?: number): boolean;
  recordFailure(key: string, now?: number): void;
  reset(key: string): void;
};

export function createRateLimiter(maxFailures: number, windowMs: number): RateLimiter {
  const hits = new Map<string, number[]>();

  function recent(key: string, now: number) {
    const list = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
    if (list.length) hits.set(key, list);
    else hits.delete(key);
    return list;
  }

  return {
    isBlocked: (key, now = Date.now()) => recent(key, now).length >= maxFailures,
    recordFailure: (key, now = Date.now()) => {
      const list = recent(key, now);
      list.push(now);
      hits.set(key, list);
    },
    reset: (key) => void hits.delete(key),
  };
}
