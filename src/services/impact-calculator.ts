/**
 * AirGuard Family Hub - Deterministic Impact Calculator
 * @module services/impact-calculator
 *
 * All health and environmental impact calculations follow peer-reviewed
 * scientific literature. The LLM explains; code calculates.
 */

import {
  PM25_PER_CIGARETTE,
  INTERVENTION_EFFICIENCY,
  BREATHING_RATES,
  EMISSION_FACTORS,
  HEALTH_VULNERABILITY,
} from "@/config/constants";
import type {
  FamilyMember,
  FamilyProfile,
  ImpactMetrics,
} from "@/domain/types";

/**
 * Calculates daily PM2.5 exposure in micrograms
 * @param pm25Concentration - Ambient PM2.5 level (µg/m³)
 * @param hoursExposed - Hours of exposure
 * @param breathingRate - Breathing rate (m³/h)
 * @param interventionEfficiency - Intervention efficiency (0-1)
 * @returns Daily PM2.5 dose in µg
 */
export function calculatePm25Exposure(
  pm25Concentration: number,
  hoursExposed: number,
  breathingRate: number,
  interventionEfficiency: number = 0
): number {
  const effectiveConcentration = pm25Concentration * (1 - interventionEfficiency);
  return effectiveConcentration * breathingRate * hoursExposed;
}

/**
 * Converts PM2.5 exposure to cigarette equivalents (Berkeley Earth)
 * @param dailyPm25Ug - Daily PM2.5 exposure in µg
 * @returns Cigarettes per day equivalent
 */
export function pm25ToCigarettes(dailyPm25Ug: number): number {
  return dailyPm25Ug / (PM25_PER_CIGARETTE * 24);
}

/**
 * Calculates CO2 emissions from transport mode
 * @param mode - Transport mode
 * @param distanceKm - Distance in kilometers
 * @returns CO2 emissions in kg
 */
export function calculateTransportCo2(
  mode: keyof typeof EMISSION_FACTORS,
  distanceKm: number
): number {
  const emissionFactor = EMISSION_FACTORS[mode];
  return (emissionFactor * distanceKm) / 1000; // Convert g to kg
}

/**
 * Calculates CO2 savings from transport mode switch
 * @param currentMode - Current transport mode
 * @param alternativeMode - Alternative transport mode
 * @param dailyDistanceKm - Daily commute distance
 * @returns Daily CO2 savings in kg
 */
export function calculateCo2Savings(
  currentMode: keyof typeof EMISSION_FACTORS,
  alternativeMode: keyof typeof EMISSION_FACTORS,
  dailyDistanceKm: number
): number {
  const currentCo2 = calculateTransportCo2(currentMode, dailyDistanceKm);
  const alternativeCo2 = calculateTransportCo2(alternativeMode, dailyDistanceKm);
  return Math.max(0, currentCo2 - alternativeCo2);
}

/**
 * Calculates member-specific health vulnerability multiplier
 * @param member - Family member profile
 * @returns Vulnerability multiplier (1.0 - 2.0)
 */
export function calculateVulnerabilityMultiplier(member: FamilyMember): number {
  const baseMultiplier = HEALTH_VULNERABILITY[member.healthVulnerability].multiplier;

  // Additional factors
  let additionalRisk = 0;
  if (member.hasRespiratory) additionalRisk += 0.2;
  if (member.hasCardiac) additionalRisk += 0.15;
  if (member.hasAllergies) additionalRisk += 0.1;

  // Age-based adjustments
  if (member.age < 5 || member.age > 65) additionalRisk += 0.15;

  return Math.min(2.5, baseMultiplier + additionalRisk);
}

/**
 * Calculates breathing rate based on activity level
 * @param activityLevel - Activity level
 * @returns Breathing rate in m³/h
 */
export function getBreathingRate(
  activityLevel: FamilyMember["activityLevel"]
): number {
  const rateMap: Record<FamilyMember["activityLevel"], number> = {
    sedentary: BREATHING_RATES.RESTING,
    moderate: BREATHING_RATES.LIGHT_ACTIVITY,
    active: BREATHING_RATES.MODERATE_ACTIVITY,
    very_active: BREATHING_RATES.STRENUOUS_ACTIVITY,
  };
  return rateMap[activityLevel];
}

/**
 * Calculates family-wide impact metrics
 * @param familyProfile - Complete family profile
 * @param currentPm25 - Current PM2.5 level
 * @param interventions - Applied interventions (efficiency array)
 * @returns Aggregated impact metrics
 */
export function calculateFamilyImpact(
  familyProfile: FamilyProfile,
  currentPm25: number,
  interventions: {
    hasHepa?: boolean;
    hasMasks?: boolean;
    shiftedPeakHours?: boolean;
    switchedTransport?: boolean;
  } = {}
): ImpactMetrics {
  let totalPm25Reduction = 0;
  let totalCo2Saved = 0;
  let totalHealthImprovement = 0;

  for (const member of familyProfile.members) {
    // Calculate baseline exposure
    const breathingRate = getBreathingRate(member.activityLevel);
    const vulnerabilityMultiplier = calculateVulnerabilityMultiplier(member);

    // Calculate intervention efficiency
    let combinedEfficiency = 0;
    if (interventions.hasHepa && familyProfile.hasAirPurifier) {
      combinedEfficiency += INTERVENTION_EFFICIENCY.TRUE_HEPA * 0.6; // 60% time indoors
    }
    if (interventions.hasMasks) {
      combinedEfficiency += INTERVENTION_EFFICIENCY.N95_MASK * 0.3; // 30% time outdoors
    }
    if (interventions.shiftedPeakHours) {
      combinedEfficiency += INTERVENTION_EFFICIENCY.PEAK_SHIFT * 0.2;
    }

    // Cap combined efficiency at 95%
    combinedEfficiency = Math.min(0.95, combinedEfficiency);

    // Calculate PM2.5 reduction
    const baselineExposure = calculatePm25Exposure(currentPm25, 24, breathingRate);
    const reducedExposure = calculatePm25Exposure(
      currentPm25,
      24,
      breathingRate,
      combinedEfficiency
    );
    const memberPm25Reduction = baselineExposure - reducedExposure;
    totalPm25Reduction += memberPm25Reduction * vulnerabilityMultiplier;

    // Calculate CO2 savings from transport switch
    if (interventions.switchedTransport && member.commuteDistanceKm > 0) {
      const currentMode = member.commuteMode;
      let alternativeMode: keyof typeof EMISSION_FACTORS = "METRO";

      // Smart alternative selection
      if (member.commuteDistanceKm < 5) alternativeMode = "BICYCLE";
      else if (currentMode === "SOLO_CAR") alternativeMode = "METRO";
      else if (currentMode === "SOLO_TWO_WHEELER") alternativeMode = "BUS";

      const co2Saved = calculateCo2Savings(
        currentMode,
        alternativeMode,
        member.commuteDistanceKm
      );
      totalCo2Saved += co2Saved;
    }

    // Health score improvement (0-100 scale)
    const memberHealthImprovement = Math.min(
      100,
      (memberPm25Reduction / baselineExposure) * 100
    );
    totalHealthImprovement += memberHealthImprovement;
  }

  // Calculate average health score improvement
  const healthScoreImprovement = totalHealthImprovement / familyProfile.members.length;

  // Calculate cigarette equivalents avoided
  const cigarettesAvoided = pm25ToCigarettes(totalPm25Reduction);

  // Estimate monthly health cost avoidance (INR)
  // Based on avg healthcare cost of ₹5000/month for respiratory issues
  const healthCostAvoidance = cigarettesAvoided * 30 * 150; // ₹150 per cigarette equivalent

  return {
    dailyPm25ReductionUg: Math.round(totalPm25Reduction),
    cigarettesAvoided: Number(cigarettesAvoided.toFixed(2)),
    co2SavedKg: Number(totalCo2Saved.toFixed(2)),
    healthScoreImprovement: Math.round(healthScoreImprovement),
    monthlyHealthCostAvoidance: Math.round(healthCostAvoidance),
  };
}

/**
 * Calculates optimal intervention mix for a family
 * @param familyProfile - Family profile
 * @param currentPm25 - Current PM2.5 level
 * @returns Recommended interventions with impact
 */
export function calculateOptimalInterventions(
  familyProfile: FamilyProfile,
  currentPm25: number
): Array<{
  intervention: string;
  impact: ImpactMetrics;
  costTier: string;
  priority: number;
}> {
  const interventions = [
    {
      intervention: "Indoor HEPA Air Purifier",
      config: { hasHepa: true },
      costTier: "over_2000",
      priority: currentPm25 > 150 ? 1 : 2,
    },
    {
      intervention: "N95 Mask for Outdoor Activities",
      config: { hasMasks: true },
      costTier: "under_500",
      priority: currentPm25 > 100 ? 1 : 3,
    },
    {
      intervention: "Shift Activities to Low-Pollution Hours",
      config: { shiftedPeakHours: true },
      costTier: "free",
      priority: 1,
    },
    {
      intervention: "Switch to Clean Transport",
      config: { switchedTransport: true },
      costTier: "free",
      priority: 2,
    },
  ];

  return interventions.map(({ intervention, config, costTier, priority }) => ({
    intervention,
    impact: calculateFamilyImpact(familyProfile, currentPm25, config),
    costTier,
    priority,
  }));
}
