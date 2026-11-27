/**
 * AQI Fetch API Route
 * @route GET /api/aqi?lat=<latitude>&lon=<longitude>&city=<cityName>
 */

import { NextRequest } from "next/server";
import {
  successResponse,
  errorResponse,
  rateLimitResponse,
  validationErrorResponse,
} from "@/services/api-response";
import { fetchAirQuality } from "@/services/aqi-service";
import {
  checkRateLimit,
  extractIpAddress,
  aqiRateLimiter,
} from "@/services/rate-limiter";
import { RATE_LIMITS } from "@/config/constants";
import { locationQuerySchema } from "@/validators/schemas";

export async function GET(request: NextRequest) {
  try {
    // Rate limiting
    const ip = extractIpAddress(request.headers);
    const rateLimit = checkRateLimit(aqiRateLimiter, ip, RATE_LIMITS.AQI_PER_MINUTE);

    if (!rateLimit.allowed) {
      return rateLimitResponse(rateLimit.resetAt);
    }

    // Extract and validate query parameters
    const searchParams = request.nextUrl.searchParams;
    const lat = searchParams.get("lat");
    const lon = searchParams.get("lon");
    const city = searchParams.get("city") || undefined;

    if (!lat || !lon) {
      return validationErrorResponse("Missing required parameters: lat and lon");
    }

    const validated = locationQuerySchema.safeParse({
      lat: parseFloat(lat),
      lon: parseFloat(lon),
      city,
    });

    if (!validated.success) {
      return validationErrorResponse(
        "Invalid coordinates",
        validated.error.issues
      );
    }

    // Fetch air quality data
    const aqiReading = await fetchAirQuality(
      validated.data.lat,
      validated.data.lon,
      validated.data.city
    );

    return successResponse(aqiReading);
  } catch (error) {
    console.error("AQI API error:", error);
    return errorResponse(
      "FETCH_FAILED",
      error instanceof Error ? error.message : "Failed to fetch air quality data"
    );
  }
}
