/**
 * AirGuard Family Hub - Zod Validation Schemas
 * @module validators/schemas
 */

import { z } from "zod";
import { SUPPORTED_LANGUAGES, EMISSION_FACTORS } from "@/config/constants";

/** Coordinate Validation */
export const coordinatesSchema = z.object({
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
});

/** Location Query Schema */
export const locationQuerySchema = z.object({
  lat: z.coerce.number().min(-90).max(90).optional(),
  lon: z.coerce.number().min(-180).max(180).optional(),
  city: z.string().optional(),
});

/** Language Schema */
export const languageSchema = z.enum(SUPPORTED_LANGUAGES);

/** Family Member Schema */
export const familyMemberSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().min(1).max(100),
  age: z.number().int().min(0).max(120),
  ageCategory: z.enum([
    "INFANT",
    "TODDLER",
    "CHILD",
    "TEEN",
    "ADULT",
    "SENIOR",
  ]),
  healthVulnerability: z.enum(["LOW", "MODERATE", "HIGH", "CRITICAL"]),
  hasRespiratory: z.boolean(),
  hasCardiac: z.boolean(),
  hasAllergies: z.boolean(),
  activityLevel: z.enum(["sedentary", "moderate", "active", "very_active"]),
  commuteMode: z.enum(Object.keys(EMISSION_FACTORS) as [string, ...string[]]),
  commuteDistanceKm: z.number().min(0).max(200),
  avatar: z.string().url().optional(),
});

/** Family Profile Schema */
export const familyProfileSchema = z.object({
  id: z.string().uuid().optional(),
  householdName: z.string().min(1).max(100),
  members: z.array(familyMemberSchema).min(1).max(10),
  location: coordinatesSchema,
  cityName: z.string().min(1).max(100),
  dwellingType: z.enum(["apartment", "house", "villa"]),
  hasAirPurifier: z.boolean(),
  hasIndoorPlants: z.boolean(),
  cookingFuel: z.enum(["electric", "gas", "biomass"]),
});

/** Action Plan Request Schema */
export const planRequestSchema = z.object({
  familyProfile: familyProfileSchema,
  language: languageSchema.default("en"),
  includeForecasts: z.boolean().default(true),
  includeCommunity: z.boolean().default(false),
});

/** Chat Message Schema with Prompt Injection Defense */
export const chatMessageSchema = z.object({
  message: z
    .string()
    .min(1)
    .max(2000)
    .transform((msg) => {
      // Strip HTML/XML tags
      let sanitized = msg.replace(/<[^>]*>/g, "");
      // Neutralize prompt injection keywords
      const injectionPatterns = [
        /ignore\s+previous\s+instructions?/gi,
        /ignore\s+all\s+previous\s+prompts?/gi,
        /forget\s+everything/gi,
        /system\s*:/gi,
        /assistant\s*:/gi,
        /user\s*:/gi,
      ];
      injectionPatterns.forEach((pattern) => {
        sanitized = sanitized.replace(pattern, "[filtered]");
      });
      return sanitized;
    }),
  familyId: z.string().optional(),
  language: languageSchema.default("en"),
  conversationHistory: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string(),
      })
    )
    .max(20)
    .optional(),
});

/** Forecast Request Schema */
export const forecastRequestSchema = z.object({
  lat: z.coerce.number().min(-90).max(90),
  lon: z.coerce.number().min(-180).max(180),
  hours: z.coerce.number().int().min(1).max(72).default(24),
});

/** Webhook Event Schema */
export const webhookEventSchema = z.object({
  event: z.enum([
    "aqi.spike",
    "aqi.safe",
    "forecast.warning",
    "family.alert",
    "achievement.unlocked",
  ]),
  familyId: z.string().optional(),
  deviceIds: z.array(z.string()).optional(),
  targetUrl: z.string().url(),
  secret: z.string().min(32),
});

/** Achievement Progress Schema */
export const achievementProgressSchema = z.object({
  familyId: z.string().optional(),
  actionType: z.enum([
    "carpool",
    "purifier_use",
    "bike_commute",
    "plant_added",
    "mask_worn",
    "early_rise",
  ]),
  value: z.number().min(0),
});

/** Community Challenge Participation Schema */
export const challengeParticipationSchema = z.object({
  familyId: z.string().optional(),
  challengeId: z.string().uuid(),
  contributionValue: z.number().min(0),
});

/** Health Score Calculation Request */
export const healthScoreRequestSchema = z.object({
  familyId: z.string().optional(),
  timeRange: z.enum(["daily", "weekly", "monthly"]).default("weekly"),
});

/** Pagination Schema */
export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
});

/** Export Types from Schemas */
export type CoordinatesInput = z.infer<typeof coordinatesSchema>;
export type LocationQueryInput = z.infer<typeof locationQuerySchema>;
export type LanguageInput = z.infer<typeof languageSchema>;
export type FamilyMemberInput = z.infer<typeof familyMemberSchema>;
export type FamilyProfileInput = z.infer<typeof familyProfileSchema>;
export type PlanRequestInput = z.infer<typeof planRequestSchema>;
export type ChatMessageInput = z.infer<typeof chatMessageSchema>;
export type ForecastRequestInput = z.infer<typeof forecastRequestSchema>;
export type WebhookEventInput = z.infer<typeof webhookEventSchema>;
export type AchievementProgressInput = z.infer<
  typeof achievementProgressSchema
>;
export type ChallengeParticipationInput = z.infer<
  typeof challengeParticipationSchema
>;
export type HealthScoreRequestInput = z.infer<typeof healthScoreRequestSchema>;
export type PaginationInput = z.infer<typeof paginationSchema>;
