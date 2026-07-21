import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';

interface RateLimitResult {
  success: boolean;
  limit: number;
  remaining: number;
  reset: number;
}

// In-memory fallback for local development if Upstash keys are missing
const memoryStore = new Map<string, { count: number; windowStart: number }>();
const FALLBACK_WINDOW_MS = 60 * 60 * 1000; // 1 hour
const FALLBACK_LIMIT = 3;

function fallbackRateLimit(ip: string): RateLimitResult {
  const now = Date.now();
  const key = `ratelimit:${ip}`;
  const record = memoryStore.get(key);

  if (!record || now - record.windowStart > FALLBACK_WINDOW_MS) {
    // Start a new window
    memoryStore.set(key, { count: 1, windowStart: now });
    return {
      success: true,
      limit: FALLBACK_LIMIT,
      remaining: FALLBACK_LIMIT - 1,
      reset: now + FALLBACK_WINDOW_MS,
    };
  }

  if (record.count >= FALLBACK_LIMIT) {
    // Exceeded limit
    return {
      success: false,
      limit: FALLBACK_LIMIT,
      remaining: 0,
      reset: record.windowStart + FALLBACK_WINDOW_MS,
    };
  }

  // Increment count
  record.count += 1;
  memoryStore.set(key, record);
  return {
    success: true,
    limit: FALLBACK_LIMIT,
    remaining: FALLBACK_LIMIT - record.count,
    reset: record.windowStart + FALLBACK_WINDOW_MS,
  };
}

let upstashRatelimit: Ratelimit | null = null;

try {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (url && token) {
    const redis = new Redis({
      url,
      token,
    });

    upstashRatelimit = new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(3, '1 h'),
      analytics: true,
      prefix: 'nexus_ratelimit',
    });
  } else {
    console.warn('--- UPSTASH REDIS CREDENTIALS MISSING: FALLING BACK TO LOCAL IN-MEMORY LIMITER ---');
  }
} catch (error) {
  console.error('Failed to initialize Upstash Redis rate limiter, falling back to local storage:', error);
}

export async function rateLimit(ip: string): Promise<RateLimitResult> {
  const cleanIp = ip || 'unknown';

  if (upstashRatelimit) {
    try {
      const result = await upstashRatelimit.limit(cleanIp);
      return {
        success: result.success,
        limit: result.limit,
        remaining: result.remaining,
        reset: result.reset,
      };
    } catch (error) {
      console.error('Upstash RateLimit API error, falling back to in-memory limiting:', error);
      return fallbackRateLimit(cleanIp);
    }
  }

  // Fallback to local in-memory limiting in development/testing
  return fallbackRateLimit(cleanIp);
}
