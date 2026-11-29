/**
 * AirGuard Family Hub - Impact Calculator Unit Tests
 */

import { describe, it, expect } from "vitest";
import {
  calculatePm25Exposure,
  pm25ToCigarettes,
  calculateTransportCo2,
  calculateCo2Savings,
  calculateVulnerabilityMultiplier,
  getBreathingRate,
  calculateFamilyImpact,
  calculateOptimalInterventions,
} from "@/services/impact-calculator";
import type { FamilyProfile, FamilyMember } from "@/domain/types";

describe("Impact Calculator Tests", () => {
  const mockMemberAdult: FamilyMember = {
    id: "m1",
    name: "Rajesh",
    age: 42,
    ageCategory: "ADULT",
    healthVulnerability: "LOW",
    hasRespiratory: false,
    hasCardiac: false,
    hasAllergies: false,
    activityLevel: "moderate",
    commuteMode: "SOLO_CAR",
    commuteDistanceKm: 15,
  };

  const mockMemberChild: FamilyMember = {
    id: "m2",
    name: "Ananya",
    age: 4,
    ageCategory: "TODDLER",
    healthVulnerability: "CRITICAL",
    hasRespiratory: true,
    hasCardiac: false,
    hasAllergies: true,
    activityLevel: "active",
    commuteMode: "BUS",
    commuteDistanceKm: 5,
  };

  const mockFamily: FamilyProfile = {
    id: "f1",
    householdName: "Sharma Family",
    cityName: "Delhi",
    location: { latitude: 28.6139, longitude: 77.209 },
    dwellingType: "apartment",
    hasAirPurifier: true,
    hasIndoorPlants: true,
    cookingFuel: "electric",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    members: [mockMemberAdult, mockMemberChild],
  };

  it("calculates PM2.5 exposure accurately", () => {
    // 100 µg/m³ ambient, 24 hours, 0.83 m³/h breathing, 0 intervention
    const exposure = calculatePm25Exposure(100, 24, 0.83, 0);
    expect(exposure).toBeCloseTo(1992, 0);

    // With 50% intervention efficiency
    const reducedExposure = calculatePm25Exposure(100, 24, 0.83, 0.5);
    expect(reducedExposure).toBeCloseTo(996, 0);
  });

  it("converts PM2.5 to Berkeley Earth cigarette equivalents (22 µg/m³ = 1 cigarette)", () => {
    // 22 µg/m³ over 24 hours = 22 * 24 µg
    const cigs = pm25ToCigarettes(22 * 24);
    expect(cigs).toBeCloseTo(1, 1);

    const heavySmogCigs = pm25ToCigarettes(220 * 24);
    expect(heavySmogCigs).toBeCloseTo(10, 1);
  });

  it("calculates transport emissions and modal shift CO2 savings", () => {
    // Solo car: 160g CO2/km * 10 km = 1.60 kg CO2
    const carCo2 = calculateTransportCo2("SOLO_CAR", 10);
    expect(carCo2).toBeCloseTo(1.6, 2);

    // Metro: 18g CO2/km * 10 km = 0.18 kg CO2
    const metroCo2 = calculateTransportCo2("METRO", 10);
    expect(metroCo2).toBeCloseTo(0.18, 2);

    // Savings from shifting Car to Metro
    const savings = calculateCo2Savings("SOLO_CAR", "METRO", 10);
    expect(savings).toBeCloseTo(1.42, 2);
  });

  it("computes accurate vulnerability multipliers based on age, respiratory, and cardiac conditions", () => {
    const adultMultiplier = calculateVulnerabilityMultiplier(mockMemberAdult);
    expect(adultMultiplier).toBe(1.0);

    const childMultiplier = calculateVulnerabilityMultiplier(mockMemberChild);
    // CRITICAL base (2.0) + respiratory (0.2) + allergies (0.1) + age < 5 (0.15) = 2.45 capped at 2.5
    expect(childMultiplier).toBeGreaterThan(2.0);
    expect(childMultiplier).toBeLessThanOrEqual(2.5);
  });

  it("maps activity level to accurate physiologic breathing rates", () => {
    expect(getBreathingRate("sedentary")).toBe(0.5);
    expect(getBreathingRate("moderate")).toBe(0.8);
    expect(getBreathingRate("active")).toBe(1.2);
    expect(getBreathingRate("very_active")).toBe(2.5);
  });

  it("calculates comprehensive family impact metrics", () => {
    const impact = calculateFamilyImpact(mockFamily, 250, {
      hasHepa: true,
      hasMasks: true,
      shiftedPeakHours: true,
      switchedTransport: true,
    });

    expect(impact.dailyPm25ReductionUg).toBeGreaterThan(0);
    expect(impact.cigarettesAvoided).toBeGreaterThan(0);
    expect(impact.co2SavedKg).toBeGreaterThan(0);
    expect(impact.healthScoreImprovement).toBeGreaterThan(0);
    expect(impact.healthScoreImprovement).toBeLessThanOrEqual(100);
    expect(impact.monthlyHealthCostAvoidance).toBeGreaterThan(0);
  });

  it("suggests optimal interventions based on family profile and PM2.5 levels", () => {
    const optimal = calculateOptimalInterventions(mockFamily, 280);
    expect(optimal.length).toBeGreaterThan(0);
    expect(optimal[0].impact.cigarettesAvoided).toBeGreaterThan(0);
  });
});
