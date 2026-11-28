/**
 * Recommendations API Route
 * @route POST /api/recommendations
 */

import { NextRequest } from "next/server";
import {
  successResponse,
  errorResponse,
  rateLimitResponse,
  validationErrorResponse,
} from "@/services/api-response";
import { fetchAirQuality } from "@/services/aqi-service";
import { generateActionPlan } from "@/services/gemini-service";
import { calculateFamilyImpact } from "@/services/impact-calculator";
import {
  checkRateLimit,
  extractIpAddress,
  recommendationsRateLimiter,
} from "@/services/rate-limiter";
import { RATE_LIMITS } from "@/config/constants";
import { planRequestSchema } from "@/validators/schemas";
import { randomUUID } from "crypto";
import type { FamilyProfile } from "@/domain/types";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const ip = extractIpAddress(request.headers);
    const rateLimit = checkRateLimit(
      recommendationsRateLimiter,
      ip,
      RATE_LIMITS.RECOMMENDATIONS_PER_MINUTE
    );

    if (!rateLimit.allowed) {
      return rateLimitResponse(rateLimit.resetAt);
    }

    // Parse and validate request body
    const body = await request.json();
    const validated = planRequestSchema.safeParse(body);

    if (!validated.success) {
      return validationErrorResponse(
        "Invalid request data",
        validated.error.issues
      );
    }

    const { familyProfile, language } = validated.data;

    // Enrich family profile with required fields
    const enrichedProfile: FamilyProfile = {
      ...familyProfile,
      id: familyProfile.id || randomUUID(),
      members: familyProfile.members.map((m) => ({
        ...m,
        id: m.id || randomUUID(),
      })) as FamilyProfile["members"],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    // Fetch current AQI for family location
    const aqiReading = await fetchAirQuality(
      enrichedProfile.location.latitude,
      enrichedProfile.location.longitude,
      enrichedProfile.cityName
    );

    // Generate AI-powered action plan
    const actionPlan = await generateActionPlan(
      enrichedProfile,
      aqiReading,
      language
    );

    // Calculate deterministic impact metrics
    const impact = calculateFamilyImpact(enrichedProfile, aqiReading.pm25, {
      hasHepa: familyProfile.hasAirPurifier,
      hasMasks: aqiReading.usAqi > 100,
      shiftedPeakHours: true,
      switchedTransport: true,
    });

    // Enhance action plan with calculated impact
    actionPlan.predictedImpact = impact;

    return successResponse({
      actionPlan,
      currentAqi: aqiReading,
      generatedAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Recommendations API error:", error);
    return errorResponse(
      "GENERATION_FAILED",
      error instanceof Error
        ? error.message
        : "Failed to generate recommendations"
    );
  }
}
