/**
 * AirGuard Family Hub - Domain Types
 * @module domain/types
 */

import type { SUPPORTED_LANGUAGES } from "@/config/constants";

/** Supported Language Type */
export type Language = (typeof SUPPORTED_LANGUAGES)[number];

/** Geographic Coordinates */
export interface Coordinates {
  latitude: number;
  longitude: number;
}

/** AQI Classification Category */
export type AqiCategory =
  | "good"
  | "moderate"
  | "unhealthy_sensitive"
  | "unhealthy"
  | "very_unhealthy"
  | "hazardous";

/** Air Quality Reading with Telemetry */
export interface AqiReading {
  usAqi: number;
  category: AqiCategory;
  pm25: number;
  pm10: number;
  no2: number | null;
  o3: number | null;
  so2: number | null;
  co: number | null;
  temperature: number;
  humidity: number;
  windSpeed: number;
  boundaryLayerHeight: number;
  inversionDetected: boolean;
  timestamp: string;
  location: Coordinates;
  cityName?: string;
}

/** 24-Hour AQI Forecast */
export interface AqiForecast {
  hourly: Array<{
    time: string;
    aqi: number;
    pm25: number;
    category: AqiCategory;
  }>;
  peakHours: string[];
  safestHours: string[];
  trendDirection: "rising" | "falling" | "stable";
  predictedMaxAqi: number;
  predictedMaxTime: string;
}

/** Family Member Profile */
export interface FamilyMember {
  id: string;
  name: string;
  age: number;
  ageCategory: keyof typeof import("@/config/constants").AGE_CATEGORIES;
  healthVulnerability: "LOW" | "MODERATE" | "HIGH" | "CRITICAL";
  hasRespiratory: boolean;
  hasCardiac: boolean;
  hasAllergies: boolean;
  activityLevel: "sedentary" | "moderate" | "active" | "very_active";
  commuteMode: keyof typeof import("@/config/constants").EMISSION_FACTORS;
  commuteDistanceKm: number;
  avatar?: string;
}

/** Family Profile */
export interface FamilyProfile {
  id: string;
  householdName: string;
  members: FamilyMember[];
  location: Coordinates;
  cityName: string;
  dwellingType: "apartment" | "house" | "villa";
  hasAirPurifier: boolean;
  hasIndoorPlants: boolean;
  cookingFuel: "electric" | "gas" | "biomass";
  createdAt: string;
  updatedAt: string;
}

/** Personalized Action Plan */
export interface ActionPlan {
  familyId: string;
  timestamp: string;
  currentAqi: number;
  category: AqiCategory;
  routines: DailyRoutine[];
  indoorHacks: IndoorHack[];
  transportAlternatives: TransportAlternative[];
  memberSpecificGuidance: MemberGuidance[];
  predictedImpact: ImpactMetrics;
  isFallback: boolean;
}

/** Daily Routine Recommendation */
export interface DailyRoutine {
  timeWindow: string;
  activity: string;
  recommendation: string;
  reasoning: string;
  priority: "critical" | "high" | "medium" | "low";
  targetMembers: string[]; // member IDs
}

/** Indoor Air Quality Hack */
export interface IndoorHack {
  title: string;
  description: string;
  costTier: "free" | "under_500" | "under_2000" | "over_2000";
  effectiveness: number; // 0-100
  implementationTime: string;
  materials: string[];
  instructions: string[];
}

/** Transport Alternative Suggestion */
export interface TransportAlternative {
  memberId: string;
  currentMode: string;
  suggestedMode: string;
  savedCo2Kg: number;
  savedPm25Ug: number;
  timeDifference: string;
  costDifference: string;
}

/** Member-Specific Guidance */
export interface MemberGuidance {
  memberId: string;
  memberName: string;
  riskLevel: "low" | "moderate" | "high" | "critical";
  specificActions: string[];
  medicationReminders: string[];
  outdoorRestrictions: boolean;
  maskRequired: boolean;
}

/** Impact Metrics */
export interface ImpactMetrics {
  dailyPm25ReductionUg: number;
  cigarettesAvoided: number;
  co2SavedKg: number;
  healthScoreImprovement: number; // 0-100
  monthlyHealthCostAvoidance: number; // INR
}

/** Family Health Score */
export interface FamilyHealthScore {
  overall: number; // 0-100
  members: Array<{
    memberId: string;
    score: number;
    trend: "improving" | "stable" | "declining";
  }>;
  weeklyChange: number;
  monthlyChange: number;
  lastCalculated: string;
}

/** Community Challenge */
export interface CommunityChallenge {
  id: string;
  title: string;
  description: string;
  goalType: "carpool" | "purifier" | "biking" | "planting";
  targetValue: number;
  currentValue: number;
  participantCount: number;
  rewardPoints: number;
  startDate: string;
  endDate: string;
  status: "active" | "completed" | "expired";
}

/** Achievement Badge */
export interface Achievement {
  id: string;
  name: string;
  description: string;
  iconUrl: string;
  earnedAt: string;
  points: number;
  rarity: "common" | "rare" | "epic" | "legendary";
}

/** Neighborhood Air Quality Summary */
export interface NeighborhoodSummary {
  areaName: string;
  radius: number; // km
  averageAqi: number;
  participatingFamilies: number;
  topContributors: Array<{
    anonymousId: string;
    points: number;
    rank: number;
  }>;
  communityImpact: {
    totalCo2SavedKg: number;
    totalCigarettesAvoided: number;
    treesEquivalent: number;
  };
}

/** Smart Home Webhook Payload */
export interface WebhookPayload {
  event: string;
  timestamp: string;
  familyId: string;
  data: {
    aqi?: number;
    message?: string;
    action?: string;
    deviceIds?: string[];
  };
}

/** API Error Response */
export interface ApiErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
  timestamp: string;
}

/** API Success Response */
export interface ApiSuccessResponse<T> {
  success: true;
  data: T;
  timestamp: string;
  cached?: boolean;
}

/** Deterministic Fallback Flag */
export interface FallbackIndicator {
  isFallback: boolean;
  reason?: string;
}

/** Pagination Metadata */
export interface PaginationMeta {
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}
