/**
 * AirGuard Family Hub - Application Constants
 * @module config/constants
 */

/** AQI Threshold Boundaries (US EPA Standard) */
export const AQI_THRESHOLDS = {
  GOOD: 50,
  MODERATE: 100,
  UNHEALTHY_SENSITIVE: 150,
  UNHEALTHY: 200,
  VERY_UNHEALTHY: 300,
  HAZARDOUS: 301,
} as const;

/** AQI Color Codes for Visual Indicators */
export const AQI_COLORS = {
  GOOD: "text-emerald-600",
  MODERATE: "text-yellow-600",
  UNHEALTHY_SENSITIVE: "text-orange-600",
  UNHEALTHY: "text-red-600",
  VERY_UNHEALTHY: "text-purple-600",
  HAZARDOUS: "text-rose-900",
} as const;

/** Cache Time-To-Live (milliseconds) */
export const CACHE_TTL_MS = {
  AQI: 15 * 60 * 1000, // 15 minutes
  FORECAST: 30 * 60 * 1000, // 30 minutes
  PLAN: 30 * 60 * 1000, // 30 minutes
  GEOCODING: 60 * 60 * 1000, // 1 hour
  FAMILY_PROFILE: 24 * 60 * 60 * 1000, // 24 hours
} as const;

/** Rate Limiting Configuration */
export const RATE_LIMITS = {
  AQI_PER_MINUTE: 30,
  RECOMMENDATIONS_PER_MINUTE: 10,
  CHAT_PER_MINUTE: 15,
  FORECAST_PER_MINUTE: 20,
} as const;

/** HTTP Timeout (milliseconds) */
export const HTTP_TIMEOUT_MS = 6000;

/** Geographic Coordinate Precision (privacy protection) */
export const COORDINATE_PRECISION = 2;

/** Berkeley Earth Cigarette Equivalence (µg/m³ per cigarette) */
export const PM25_PER_CIGARETTE = 22;

/** Intervention Efficiency Factors */
export const INTERVENTION_EFFICIENCY = {
  TRUE_HEPA: 0.8, // 80% reduction
  DIY_BOX_FAN: 0.65, // 65% reduction
  N95_MASK: 0.85, // 85% reduction
  PEAK_SHIFT: 0.4, // 40% reduction
  WET_MOPPING: 0.2, // 20% reduction
  INDOOR_PLANTS: 0.15, // 15% reduction
  WINDOW_SEALING: 0.25, // 25% reduction
} as const;

/** Breathing Rates (m³/hour) by Activity Level */
export const BREATHING_RATES = {
  RESTING: 0.5,
  LIGHT_ACTIVITY: 0.8,
  MODERATE_ACTIVITY: 1.2,
  STRENUOUS_ACTIVITY: 2.5,
} as const;

/** Transport Emission Factors (g CO₂/passenger-km) */
export const EMISSION_FACTORS = {
  SOLO_CAR: 160,
  SOLO_TWO_WHEELER: 55,
  CARPOOL: 53,
  METRO: 18,
  BUS: 25,
  BICYCLE: 0,
  WALK: 0,
  EV_CAR: 45,
  EV_TWO_WHEELER: 15,
} as const;

/** Indian Metro Presets */
export const METRO_PRESETS = [
  { id: "delhi", name: "Delhi NCR", lat: 28.61, lon: 77.21 },
  { id: "mumbai", name: "Mumbai", lat: 19.08, lon: 72.88 },
  { id: "bangalore", name: "Bangalore", lat: 12.97, lon: 77.59 },
  { id: "chennai", name: "Chennai", lat: 13.08, lon: 80.27 },
  { id: "kolkata", name: "Kolkata", lat: 22.57, lon: 88.36 },
  { id: "hyderabad", name: "Hyderabad", lat: 17.39, lon: 78.49 },
  { id: "pune", name: "Pune", lat: 18.52, lon: 73.86 },
  { id: "lucknow", name: "Lucknow", lat: 26.85, lon: 80.95 },
] as const;

/** Family Member Age Categories */
export const AGE_CATEGORIES = {
  INFANT: { min: 0, max: 2, label: "Infant (0-2 years)" },
  TODDLER: { min: 3, max: 5, label: "Toddler (3-5 years)" },
  CHILD: { min: 6, max: 12, label: "Child (6-12 years)" },
  TEEN: { min: 13, max: 17, label: "Teen (13-17 years)" },
  ADULT: { min: 18, max: 59, label: "Adult (18-59 years)" },
  SENIOR: { min: 60, max: 120, label: "Senior (60+ years)" },
} as const;

/** Health Vulnerability Levels */
export const HEALTH_VULNERABILITY = {
  LOW: { value: 1, label: "Low", multiplier: 1.0 },
  MODERATE: { value: 2, label: "Moderate", multiplier: 1.3 },
  HIGH: { value: 3, label: "High", multiplier: 1.6 },
  CRITICAL: { value: 4, label: "Critical", multiplier: 2.0 },
} as const;

/** Supported Languages */
export const SUPPORTED_LANGUAGES = ["en", "hi", "ta"] as const;

/** Default Language */
export const DEFAULT_LANGUAGE = "en" as const;

/** Family Gamification Thresholds */
export const GAMIFICATION = {
  DAILY_GOAL_POINTS: 100,
  WEEKLY_GOAL_POINTS: 700,
  MONTHLY_GOAL_POINTS: 3000,
  LEVEL_UP_POINTS: [0, 100, 300, 600, 1000, 1500, 2500, 4000, 6000, 10000],
  ACHIEVEMENT_BADGES: [
    { id: "first_day", name: "First Day Champion", points: 50 },
    { id: "week_warrior", name: "Week Warrior", points: 100 },
    { id: "clean_air_hero", name: "Clean Air Hero", points: 200 },
    { id: "family_guardian", name: "Family Guardian", points: 500 },
  ],
} as const;

/** Smart Home Integration Webhook Events */
export const WEBHOOK_EVENTS = {
  AQI_SPIKE: "aqi.spike",
  AQI_SAFE: "aqi.safe",
  FORECAST_WARNING: "forecast.warning",
  FAMILY_ALERT: "family.alert",
  ACHIEVEMENT_UNLOCKED: "achievement.unlocked",
} as const;

/** API Response Status Codes */
export const API_STATUS = {
  SUCCESS: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  RATE_LIMIT: 429,
  SERVER_ERROR: 500,
  SERVICE_UNAVAILABLE: 503,
} as const;
