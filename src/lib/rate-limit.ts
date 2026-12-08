type Bucket = {
  hits: number[];
};

const buckets = new Map<string, Bucket>();

type RateLimitOptions = {
  limit: number;
  windowMs: number;
};

export type RateLimitResult = {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
};

/**
 * Small in-memory sliding-window limiter for public booking endpoints.
 *
 * This is deliberately simple for the MVP. On serverless/multi-instance
 * deployments replace it with a shared store (for example Upstash Redis),
 * otherwise each instance keeps its own counters.
 */
export function rateLimit(
  key: string,
  { limit, windowMs }: RateLimitOptions,
  now = Date.now(),
): RateLimitResult {
  const cutoff = now - windowMs;
  const existing = buckets.get(key) ?? { hits: [] };
  const hits = existing.hits.filter((hit) => hit > cutoff);

  if (hits.length >= limit) {
    const oldest = hits[0];
    buckets.set(key, { hits });
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds: Math.max(1, Math.ceil((oldest + windowMs - now) / 1000)),
    };
  }

  hits.push(now);
  buckets.set(key, { hits });

  // Opportunistic cleanup so the map cannot grow without bound.
  if (buckets.size > 5000) {
    for (const [bucketKey, bucket] of buckets) {
      if (bucket.hits.every((hit) => hit <= cutoff)) buckets.delete(bucketKey);
    }
  }

  return {
    allowed: true,
    remaining: limit - hits.length,
    retryAfterSeconds: 0,
  };
}

export function clientIpFromHeaders(headers: Headers) {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return headers.get("x-real-ip")?.trim() || "unknown";
}
