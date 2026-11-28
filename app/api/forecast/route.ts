/**
 * AQI Forecast API Route
 * @route GET /api/forecast?lat=<latitude>&lon=<longitude>&hours=<hours>
 */

import { NextRequest } from "next/server";
import {
  successResponse,
  errorResponse,
  rateLimitResponse,
  validationErrorResponse,
} from "@/services/api-response";
import { fetchAqiForecast } from "@/services/aqi-service";
import {
  checkRateLimit,
  extractIpAddress,
  forecastRateLimiter,
} from "@/services/rate-limiter";
import { RATE_LIMITS, CACHE_TTL_MS, METRO_PRESETS } from "@/config/constants";
import { forecastRequestSchema } from "@/validators/schemas";
import { cache, forecastCacheKey } from "@/services/cache";
import type { AqiForecast } from "@/domain/types";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    // Rate limiting
    const ip = extractIpAddress(request.headers);
    const rateLimit = checkRateLimit(
      forecastRateLimiter,
      ip,
      RATE_LIMITS.FORECAST_PER_MINUTE
    );

    if (!rateLimit.allowed) {
      return rateLimitResponse(rateLimit.resetAt);
    }

    // Extract and validate query parameters
    const searchParams = request.nextUrl.searchParams;
    let lat = searchParams.get("lat");
    let lon = searchParams.get("lon");
    const city = searchParams.get("city") || undefined;
    const hours = searchParams.get("hours") || "24";

    if ((!lat || !lon) && city) {
      const match = METRO_PRESETS.find(
        (p) =>
          p.name.toLowerCase() === city.toLowerCase() ||
          p.id.toLowerCase() === city.toLowerCase()
      );
      if (match) {
        lat = match.lat.toString();
        lon = match.lon.toString();
      }
    }

    if (!lat || !lon) {
      return validationErrorResponse("Missing required parameters: lat and lon (or valid city)");
    }

    const validated = forecastRequestSchema.safeParse({
      lat: parseFloat(lat),
      lon: parseFloat(lon),
      hours: parseInt(hours),
    });

    if (!validated.success) {
      return validationErrorResponse(
        "Invalid parameters",
        validated.error.issues
      );
    }

    // Check cache first
    const cacheKey = forecastCacheKey(validated.data.lat, validated.data.lon);
    const cached = cache.get<AqiForecast>(cacheKey);
    if (cached) {
      return successResponse(cached, true);
    }

    // Fetch forecast data
    const hourlyData = await fetchAqiForecast(
      validated.data.lat,
      validated.data.lon,
      validated.data.hours
    );

    // Analyze forecast for peak and safe hours
    const aqiValues = hourlyData.map((h) => h.aqi);
    const maxAqi = Math.max(...aqiValues);
    const minAqi = Math.min(...aqiValues);
    const maxIndex = aqiValues.indexOf(maxAqi);

    // Determine trend direction
    const firstHalfAvg = aqiValues.slice(0, 12).reduce((a, b) => a + b, 0) / 12;
    const secondHalfAvg =
      aqiValues.slice(12).reduce((a, b) => a + b, 0) / (aqiValues.length - 12);
    let trendDirection: "rising" | "falling" | "stable" = "stable";
    if (secondHalfAvg > firstHalfAvg + 10) trendDirection = "rising";
    else if (secondHalfAvg < firstHalfAvg - 10) trendDirection = "falling";

    // Find peak hours (AQI > 150 or top 25%)
    const threshold = Math.max(150, maxAqi * 0.75);
    const peakHours = hourlyData
      .filter((h) => h.aqi >= threshold)
      .map((h) => h.time);

    // Find safest hours (AQI < 100 or bottom 25%)
    const safeThreshold = Math.min(100, minAqi * 1.25);
    const safestHours = hourlyData
      .filter((h) => h.aqi <= safeThreshold)
      .map((h) => h.time);

    const forecast: AqiForecast = {
      hourly: hourlyData,
      peakHours,
      safestHours,
      trendDirection,
      predictedMaxAqi: maxAqi,
      predictedMaxTime: hourlyData[maxIndex].time,
    };

    // Cache the forecast
    cache.set(cacheKey, forecast, CACHE_TTL_MS.FORECAST);

    return successResponse(forecast);
  } catch (error) {
    console.error("Forecast API error:", error);
    return errorResponse(
      "FORECAST_FAILED",
      error instanceof Error ? error.message : "Failed to fetch forecast data"
    );
  }
}
