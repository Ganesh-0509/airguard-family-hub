/**
 * AirGuard Family Hub - Gemini Service & Fallback Unit Tests
 */

import { describe, it, expect } from "vitest";
import { generateFallbackPlan } from "@/services/gemini-service";
import type { FamilyProfile, AqiReading } from "@/domain/types";

describe("Gemini Service & Offline Fallback Plan Tests", () => {
  const mockFamily: FamilyProfile = {
    id: "fam-delhi-1",
    householdName: "Kapoor Family",
    cityName: "Delhi",
    location: { latitude: 28.6139, longitude: 77.209 },
    dwellingType: "apartment",
    hasAirPurifier: true,
    hasIndoorPlants: true,
    cookingFuel: "electric",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    members: [
      {
        id: "m1",
        name: "Vikram",
        age: 38,
        ageCategory: "ADULT",
        healthVulnerability: "LOW",
        hasRespiratory: false,
        hasCardiac: false,
        hasAllergies: false,
        activityLevel: "moderate",
        commuteMode: "METRO",
        commuteDistanceKm: 12,
      },
      {
        id: "m2",
        name: "Dadi",
        age: 68,
        ageCategory: "SENIOR",
        healthVulnerability: "CRITICAL",
        hasRespiratory: true,
        hasCardiac: true,
        hasAllergies: true,
        activityLevel: "sedentary",
        commuteMode: "WALK",
        commuteDistanceKm: 0,
      },
    ],
  };

  const hazardousReading: AqiReading = {
    timestamp: new Date().toISOString(),
    cityName: "Delhi",
    location: { latitude: 28.61, longitude: 77.21 },
    usAqi: 385,
    category: "hazardous",
    pm25: 340,
    pm10: 480,
    no2: 65,
    so2: 18,
    co: 1.8,
    o3: 45,
    temperature: 14,
    humidity: 88,
    windSpeed: 0.9,
    boundaryLayerHeight: 180,
    inversionDetected: true,
  };

  const moderateReading: AqiReading = {
    timestamp: new Date().toISOString(),
    cityName: "Delhi",
    location: { latitude: 28.61, longitude: 77.21 },
    usAqi: 75,
    category: "moderate",
    pm25: 23,
    pm10: 55,
    no2: 25,
    so2: 8,
    co: 0.6,
    o3: 35,
    temperature: 24,
    humidity: 50,
    windSpeed: 3.5,
    boundaryLayerHeight: 850,
    inversionDetected: false,
  };

  it("generates structured emergency action plans during severe hazardous smog", () => {
    const plan = generateFallbackPlan(mockFamily, hazardousReading);

    expect(plan.isFallback).toBe(true);
    expect(plan.currentAqi).toBe(385);
    expect(plan.category).toBe("hazardous");
    expect(plan.routines.length).toBeGreaterThanOrEqual(2);

    // Morning routine should demand complete indoor protection
    const morning = plan.routines.find((r) => r.timeWindow.includes("06:00"));
    expect(morning?.priority).toBe("critical");
    expect(morning?.recommendation).toContain("Stay indoors");

    // Vulnerable member guidance
    const dadiGuidance = plan.memberSpecificGuidance.find((g) => g.memberName === "Dadi");
    expect(dadiGuidance?.riskLevel).toBe("critical");
    expect(dadiGuidance?.outdoorRestrictions).toBe(true);
    expect(dadiGuidance?.specificActions.some((a) => a.includes("inhaler"))).toBe(true);
  });

  it("relaxes outdoor restrictions during moderate AQI days", () => {
    const plan = generateFallbackPlan(mockFamily, moderateReading);

    expect(plan.currentAqi).toBe(75);
    const dadiGuidance = plan.memberSpecificGuidance.find((g) => g.memberName === "Dadi");
    expect(dadiGuidance?.outdoorRestrictions).toBe(false);
  });

  it("provides zero-cost indoor hacks including damp mopping and DIY box fan filters", () => {
    const plan = generateFallbackPlan(mockFamily, hazardousReading);

    expect(plan.indoorHacks.length).toBeGreaterThanOrEqual(2);
    const freeHack = plan.indoorHacks.find((h) => h.costTier === "free");
    expect(freeHack?.title).toBe("Damp Mopping");
    expect(freeHack?.effectiveness).toBeGreaterThan(0);
  });
});
