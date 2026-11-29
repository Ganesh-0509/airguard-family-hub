/**
 * AirGuard Family Hub - Fallback Action Plan Generator
 * @module services/fallback-plan
 */

import type { FamilyProfile, AqiReading, ActionPlan, FamilyMember } from "@/domain/types";

/**
 * Generates deterministic fallback plan when AI is unavailable
 */
export function generateFallbackPlan(
  familyProfile: FamilyProfile,
  aqiReading: AqiReading
): ActionPlan {
  const isHazardous = aqiReading.usAqi > 300;
  const isUnhealthy = aqiReading.usAqi > 150;

  return {
    familyId: familyProfile.id || "default",
    timestamp: new Date().toISOString(),
    currentAqi: aqiReading.usAqi,
    category: aqiReading.category,
    routines: [
      {
        timeWindow: "06:00-09:00",
        activity: "Morning Routine",
        recommendation: isHazardous
          ? "Stay indoors, avoid all outdoor activities"
          : "Limit outdoor time, wear N95 mask if going out",
        reasoning: "Peak pollution hours during morning traffic and temperature inversion",
        priority: isHazardous ? ("critical" as const) : ("high" as const),
        targetMembers: familyProfile.members.map((m: FamilyMember) => m.id),
      },
      {
        timeWindow: "13:00-16:00",
        activity: "Afternoon Window",
        recommendation: "Best time for outdoor activities if AQI permits",
        reasoning: "Solar heating lifts boundary layer, improving dispersion",
        priority: "medium" as const,
        targetMembers: familyProfile.members.map((m: FamilyMember) => m.id),
      },
    ],
    indoorHacks: [
      {
        title: "Damp Mopping",
        description: "Wet mop floors twice daily to capture settled particles",
        costTier: "free",
        effectiveness: 20,
        implementationTime: "15 mins",
        materials: ["Bucket", "Mop", "Water"],
        instructions: ["Use damp (not wet) mop", "Start from far corner", "Change water frequently"],
      },
      {
        title: "DIY Box Fan Filter",
        description: "Attach MERV-13 filter to box fan for cost-effective air cleaning",
        costTier: "under_500",
        effectiveness: 65,
        implementationTime: "10 mins",
        materials: ["20-inch box fan", "MERV-13 filter", "Tape"],
        instructions: [
          "Attach filter to intake side",
          "Secure with duct tape",
          "Run on medium speed",
        ],
      },
    ],
    transportAlternatives: [],
    memberSpecificGuidance: familyProfile.members.map((m: FamilyMember) => ({
      memberId: m.id,
      memberName: m.name,
      riskLevel: m.healthVulnerability === "CRITICAL" ? ("critical" as const) : ("moderate" as const),
      specificActions: [
        isHazardous ? "Stay indoors completely" : "Limit outdoor exposure",
        m.hasRespiratory ? "Keep rescue inhaler accessible" : "",
      ].filter(Boolean) as string[],
      medicationReminders: [],
      outdoorRestrictions: isHazardous,
      maskRequired: isUnhealthy,
    })),
    predictedImpact: {
      dailyPm25ReductionUg: 0,
      cigarettesAvoided: 0,
      co2SavedKg: 0,
      healthScoreImprovement: 0,
      monthlyHealthCostAvoidance: 0,
    },
    isFallback: true,
  };
}
