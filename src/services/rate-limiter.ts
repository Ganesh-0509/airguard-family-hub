/**
 * AirGuard Family Hub - Rate Limiting Service
 * @module services/rate-limiter
 */

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

/**
 * In-memory sliding window rate limiter
 */
export class RateLimiter {
  private store: Map<string, RateLimitEntry>;
  private windowMs: number;

  constructor(windowMs: number = 60000) {
    this.store = new Map();
    this.windowMs = windowMs;
  }

  /**
   * Checks if request is within rate limit
   * @param key - Unique identifier (IP, user ID, etc.)
   * @param maxRequests - Maximum requests allowed per window
   * @returns Object with allowed status and remaining count
   */
  check(
    key: string,
    maxRequests: number
  ): { allowed: boolean; remaining: number; resetAt: number } {
    const now = Date.now();
    const entry = this.store.get(key);

    // No entry or expired window - create new
    if (!entry || now > entry.resetAt) {
      this.store.set(key, {
        count: 1,
        resetAt: now + this.windowMs,
      });
      return {
        allowed: true,
        remaining: maxRequests - 1,
        resetAt: now + this.windowMs,
      };
    }

    // Within window - check limit
    if (entry.count < maxRequests) {
      entry.count++;
      return {
        allowed: true,
        remaining: maxRequests - entry.count,
        resetAt: entry.resetAt,
      };
    }

    // Rate limit exceeded
    return {
      allowed: false,
      remaining: 0,
      resetAt: entry.resetAt,
    };
  }

  /**
   * Resets rate limit for a key
   */
  reset(key: string): void {
    this.store.delete(key);
  }

  /**
   * Clears all rate limit entries
   */
  clear(): void {
    this.store.clear();
  }

  /**
   * Cleans expired entries
   */
  cleanup(): void {
    const now = Date.now();
    for (const [key, entry] of this.store.entries()) {
      if (now > entry.resetAt) {
        this.store.delete(key);
      }
    }
  }
}

/**
 * Global rate limiter instances per endpoint
 */
export const aqiRateLimiter = new RateLimiter();
export const recommendationsRateLimiter = new RateLimiter();
export const chatRateLimiter = new RateLimiter();
export const forecastRateLimiter = new RateLimiter();

/**
 * Extracts IP address from request headers
 * @param headers - Request headers
 * @returns IP address string
 */
export function extractIpAddress(headers: Headers): string {
  // Check common proxy headers first
  const forwardedFor = headers.get("x-forwarded-for");
  if (forwardedFor) {
    // Take the first IP if multiple
    return forwardedFor.split(",")[0].trim();
  }

  const realIp = headers.get("x-real-ip");
  if (realIp) {
    return realIp;
  }

  // Fallback to a default (should rarely happen in production)
  return "unknown";
}

/**
 * Checks rate limit and returns standardized result
 * @param rateLimiter - Rate limiter instance
 * @param key - Unique key (IP address)
 * @param maxRequests - Maximum requests per window
 * @returns Rate limit check result
 */
export function checkRateLimit(
  rateLimiter: RateLimiter,
  key: string,
  maxRequests: number
): { allowed: boolean; remaining: number; resetAt: number } {
  return rateLimiter.check(key, maxRequests);
}

/**
 * Clears all rate limiter stores (for testing)
 */
export function clearRateLimitStore(): void {
  aqiRateLimiter.clear();
  recommendationsRateLimiter.clear();
  chatRateLimiter.clear();
  forecastRateLimiter.clear();
}
