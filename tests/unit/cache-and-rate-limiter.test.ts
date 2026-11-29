/**
 * AirGuard Family Hub - Cache and Rate Limiter Unit Tests
 */

import { describe, it, expect, beforeEach, vi } from "vitest";
import { cache, quantizeCoordinates, aqiCacheKey, forecastCacheKey } from "@/services/cache";
import {
  RateLimiter,
  aqiRateLimiter,
  chatRateLimiter,
  checkRateLimit,
} from "@/services/rate-limiter";

describe("Cache Service Unit Tests", () => {
  beforeEach(() => {
    cache.clear();
  });

  it("quantizes spatial coordinates to 2 decimal places for user privacy and spatial grid clustering", () => {
    expect(quantizeCoordinates(28.6139384, 77.2090212)).toBe("28.61,77.21");
    expect(quantizeCoordinates(12.971598, 77.594562)).toBe("12.97,77.59");
  });

  it("generates deterministic cache keys based on quantized coordinates", () => {
    const key1 = aqiCacheKey(28.6139, 77.209);
    const key2 = aqiCacheKey(28.6144, 77.2094);
    expect(key1).toBe(key2); // Both quantize to 28.61,77.21
    expect(key1).toBe("aqi:28.61,77.21");

    const forecastKey = forecastCacheKey(19.076, 72.877);
    expect(forecastKey).toBe("forecast:19.08,72.88");
  });

  it("stores and retrieves cached items before TTL expiry", () => {
    cache.set("test-key", { value: 42 }, 1000);
    expect(cache.get("test-key")).toEqual({ value: 42 });
    expect(cache.has("test-key")).toBe(true);
  });

  it("evicts items after TTL expiration", () => {
    vi.useFakeTimers();
    cache.set("expire-key", { value: "data" }, 500);

    expect(cache.get("expire-key")).toEqual({ value: "data" });

    vi.advanceTimersByTime(501);
    expect(cache.get("expire-key")).toBeNull();
    expect(cache.has("expire-key")).toBe(false);
    vi.useRealTimers();
  });
});

describe("Rate Limiter Unit Tests", () => {
  it("allows requests within rate limits and decrements remaining quota", () => {
    const limiter = new RateLimiter(60000);
    const key = "client-ip-1";

    const res1 = limiter.check(key, 5);
    expect(res1.allowed).toBe(true);
    expect(res1.remaining).toBe(4);

    const res2 = limiter.check(key, 5);
    expect(res2.allowed).toBe(true);
    expect(res2.remaining).toBe(3);
  });

  it("blocks requests once maximum threshold is reached", () => {
    const limiter = new RateLimiter(60000);
    const key = "client-ip-2";

    for (let i = 0; i < 3; i++) {
      limiter.check(key, 3);
    }

    const blocked = limiter.check(key, 3);
    expect(blocked.allowed).toBe(false);
    expect(blocked.remaining).toBe(0);
  });

  it("resets limit window after duration passes", () => {
    vi.useFakeTimers();
    const limiter = new RateLimiter(1000);
    const key = "client-ip-3";

    limiter.check(key, 2);
    limiter.check(key, 2);
    expect(limiter.check(key, 2).allowed).toBe(false);

    vi.advanceTimersByTime(1001);
    const fresh = limiter.check(key, 2);
    expect(fresh.allowed).toBe(true);
    expect(fresh.remaining).toBe(1);
    vi.useRealTimers();
  });

  it("provides preconfigured rate limiters with checkRateLimit helper", () => {
    const aqiCheck = checkRateLimit(aqiRateLimiter, "ip-test", 60);
    expect(aqiCheck.allowed).toBe(true);

    const chatCheck = checkRateLimit(chatRateLimiter, "ip-test", 10);
    expect(chatCheck.allowed).toBe(true);
  });
});
