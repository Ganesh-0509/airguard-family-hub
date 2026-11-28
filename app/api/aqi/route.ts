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
import { RATE_LIMITS, METRO_PRESETS } from "@/config/constants";
import { locationQuerySchema } from "@/validators/schemas";

export const dynamic = "force-dynamic";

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
    let lat = searchParams.get("lat");
    let lon = searchParams.get("lon");
    let city = searchParams.get("city") || undefined;

    if ((!lat || !lon) && city) {
      const match = METRO_PRESETS.find(
        (p) =>
          p.name.toLowerCase() === city!.toLowerCase() ||
          p.id.toLowerCase() === city!.toLowerCase()
      );
      if (match) {
        lat = match.lat.toString();
        lon = match.lon.toString();
        city = match.name;
      }
    }

    if (!lat || !lon) {
      return validationErrorResponse("Missing required parameters: lat and lon (or valid city)");
    }

    const validated = locationQuerySchema.safeParse({
      lat: parseFloat(lat),
      lon: parseFloat(lon),
      city,
    });

    if (!validated.success || validated.data.lat === undefined || validated.data.lon === undefined) {
      return validationErrorResponse(
        "Invalid coordinates",
        validated.success ? [] : validated.error.issues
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
