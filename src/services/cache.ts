/**
 * AirGuard Family Hub - In-Memory TTL Cache Service
 * @module services/cache
 */

import { COORDINATE_PRECISION } from "@/config/constants";

interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

/**
 * High-throughput in-memory cache with TTL and geohash rounding
 */
class MemoryCache {
  private store: Map<string, CacheEntry<unknown>>;

  constructor() {
    this.store = new Map();
  }

  /**
   * Retrieves cached value if not expired
   */
  get<T>(key: string): T | null {
    const entry = this.store.get(key) as CacheEntry<T> | undefined;
    if (!entry) return null;
    if (Date.now() > entry.expiresAt) {
      this.store.delete(key);
      return null;
    }
    return entry.value;
  }

  /**
   * Stores value with TTL
   */
  set<T>(key: string, value: T, ttlMs: number): void {
    this.store.set(key, {
      value,
      expiresAt: Date.now() + ttlMs,
    });
  }

  /**
   * Checks if key exists and is not expired
   */
  has(key: string): boolean {
    return this.get(key) !== null;
  }

  /**
   * Deletes specific key
   */
  delete(key: string): boolean {
    return this.store.delete(key);
  }

  /**
   * Clears all cached entries
   */
  clear(): void {
    this.store.clear();
  }

  /**
   * Returns current cache size
   */
  size(): number {
    // Clean expired entries first
    const now = Date.now();
    for (const [key, entry] of this.store.entries()) {
      if (now > entry.expiresAt) {
        this.store.delete(key);
      }
    }
    return this.store.size;
  }
}

/**
 * Global cache instance
 */
export const cache = new MemoryCache();

/**
 * Rounds coordinates to configured precision for privacy and cache deduplication
 * @param lat - Latitude coordinate
 * @param lon - Longitude coordinate
 * @returns Rounded coordinate string
 */
export function quantizeCoordinates(lat: number, lon: number): string {
  const roundedLat = Number(lat.toFixed(COORDINATE_PRECISION));
  const roundedLon = Number(lon.toFixed(COORDINATE_PRECISION));
  return `${roundedLat},${roundedLon}`;
}

/**
 * Generates cache key for AQI data
 */
export function aqiCacheKey(lat: number, lon: number): string {
  return `aqi:${quantizeCoordinates(lat, lon)}`;
}

/**
 * Generates cache key for forecast data
 */
export function forecastCacheKey(lat: number, lon: number): string {
  return `forecast:${quantizeCoordinates(lat, lon)}`;
}

/**
 * Generates cache key for family profile
 */
export function familyCacheKey(familyId: string): string {
  return `family:${familyId}`;
}

/**
 * Generates cache key for action plan
 */
export function planCacheKey(familyId: string, aqiBucket: number): string {
  // Bucket AQI into ranges to increase cache hit rate
  const bucket = Math.floor(aqiBucket / 50) * 50;
  return `plan:${familyId}:${bucket}`;
}

/**
 * Clears cache store (for testing)
 */
export function clearCache(): void {
  cache.clear();
}
