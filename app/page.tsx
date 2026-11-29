/**
 * Home Page - Main Dashboard
 * @module app/page
 */

"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { Spinner } from "@/components/ui/Spinner";
import { Alert, AlertDescription } from "@/components/ui/Alert";
import { AqiOverview } from "@/components/aqi/AqiOverview";
import { HazardousBanner } from "@/components/aqi/HazardousBanner";
import { ForecastChart } from "@/components/aqi/ForecastChart";
import { FamilyProfileModal } from "@/components/family/FamilyProfileModal";
import { ActionPlanModal } from "@/components/plan/ActionPlanModal";
import { ChatModal } from "@/components/chat/ChatModal";
import { METRO_PRESETS } from "@/config/constants";
import type { AqiReading, AqiForecast, FamilyProfile } from "@/domain/types";

// Default household profile
const DEFAULT_FAMILY_PROFILE: FamilyProfile = {
  id: "00000000-0000-4000-8000-000000000001",
  householdName: "Sharma Family",
  createdAt: "2026-11-28T00:00:00.000Z",
  updatedAt: "2026-11-28T00:00:00.000Z",
  members: [
    {
      id: "m-1",
      name: "Aarav",
      age: 8,
      ageCategory: "CHILD",
      healthVulnerability: "HIGH",
      hasRespiratory: true,
      hasCardiac: false,
      hasAllergies: true,
      activityLevel: "moderate",
      commuteMode: "CARPOOL",
      commuteDistanceKm: 6,
    },
    {
      id: "m-2",
      name: "Pooja",
      age: 36,
      ageCategory: "ADULT",
      healthVulnerability: "LOW",
      hasRespiratory: false,
      hasCardiac: false,
      hasAllergies: false,
      activityLevel: "moderate",
      commuteMode: "METRO",
      commuteDistanceKm: 14,
    },
    {
      id: "m-3",
      name: "Dadaji",
      age: 68,
      ageCategory: "SENIOR",
      healthVulnerability: "CRITICAL",
      hasRespiratory: true,
      hasCardiac: true,
      hasAllergies: false,
      activityLevel: "sedentary",
      commuteMode: "WALK",
      commuteDistanceKm: 1,
    },
  ],
  location: {
    latitude: 28.61,
    longitude: 77.23,
  },
  cityName: "Delhi",
  dwellingType: "apartment",
  hasAirPurifier: true,
  hasIndoorPlants: true,
  cookingFuel: "gas",
};

export default function Home() {
  const [aqiReading, setAqiReading] = useState<AqiReading | null>(null);
  const [forecast, setForecast] = useState<AqiForecast | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedCity, setSelectedCity] = useState<typeof METRO_PRESETS[number]>(
    METRO_PRESETS[0]
  );

  // Modals state
  const [familyProfile, setFamilyProfile] = useState<FamilyProfile>(DEFAULT_FAMILY_PROFILE);
  const [isFamilyModalOpen, setIsFamilyModalOpen] = useState(false);
  const [isPlanModalOpen, setIsPlanModalOpen] = useState(false);
  const [isChatModalOpen, setIsChatModalOpen] = useState(false);

  // Fetch AQI data
  const fetchAqiData = async (lat: number, lon: number, cityName: string) => {
    setLoading(true);
    setError(null);

    try {
      // Fetch AQI
      const aqiResponse = await fetch(
        `/api/aqi?lat=${lat}&lon=${lon}&city=${encodeURIComponent(cityName)}`
      );
      if (!aqiResponse.ok) throw new Error("Failed to fetch AQI data");
      const aqiData = await aqiResponse.json();
      setAqiReading(aqiData.data);

      // Fetch Forecast
      const forecastResponse = await fetch(
        `/api/forecast?lat=${lat}&lon=${lon}&hours=24`
      );
      if (!forecastResponse.ok) throw new Error("Failed to fetch forecast");
      const forecastData = await forecastResponse.json();
      setForecast(forecastData.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  // Load city on mount or change
  useEffect(() => {
    let ignore = false;
    const loadData = async () => {
      await Promise.resolve();
      if (ignore) return;
      setLoading(true);
      setError(null);

      try {
        const [aqiRes, forecastRes] = await Promise.all([
          fetch(
            `/api/aqi?lat=${selectedCity.lat}&lon=${selectedCity.lon}&city=${encodeURIComponent(selectedCity.name)}`
          ),
          fetch(`/api/forecast?lat=${selectedCity.lat}&lon=${selectedCity.lon}&hours=24`),
        ]);

        if (ignore) return;
        if (aqiRes.ok) {
          const aqiData = await aqiRes.json();
          setAqiReading(aqiData.data);
        }
        if (forecastRes.ok) {
          const forecastData = await forecastRes.json();
          setForecast(forecastData.data);
        }
      } catch (err) {
        if (!ignore) {
          setError(err instanceof Error ? err.message : "Failed to load data");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    void loadData();
    return () => {
      ignore = true;
    };
  }, [selectedCity.lat, selectedCity.lon, selectedCity.name]);

  // Handle city change
  const handleCityChange = (preset: typeof METRO_PRESETS[number]) => {
    setSelectedCity(preset);
    setFamilyProfile((prev) => ({
      ...prev,
      cityName: preset.name,
      location: { latitude: preset.lat, longitude: preset.lon },
    }));
  };

  // Count high risk members
  const vulnerableCount = familyProfile.members.filter(
    (m) => m.healthVulnerability === "HIGH" || m.healthVulnerability === "CRITICAL"
  ).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-emerald-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm border-b sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
              <span>🏠</span> AirGuard Family Hub
            </h1>
            <p className="text-xs text-slate-600 mt-0.5">
              Personalized air quality protection for Indian urban households
            </p>
          </div>

          {/* Family Profile Quick Pill */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsFamilyModalOpen(true)}
              className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-blue-200 bg-blue-50/70 hover:bg-blue-100/80 text-blue-900 text-xs font-semibold transition-all shadow-sm"
              title="Click to view and edit family members"
            >
              <span>👨‍👩‍👧‍👦</span>
              <span>
                {familyProfile.householdName} ({familyProfile.members.length} members)
              </span>
              {vulnerableCount > 0 && (
                <span className="bg-red-500 text-white text-[10px] px-1.5 py-0.2 rounded-full font-bold">
                  {vulnerableCount} vulnerable
                </span>
              )}
              <span className="text-blue-500 text-sm font-bold">✏️</span>
            </button>

            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsChatModalOpen(true)}
              className="flex items-center gap-1.5 text-xs font-semibold"
            >
              <span>💬</span> Ask AI
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* City Selector */}
        <div className="mb-8">
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Select Metro City
          </label>
          <div className="flex flex-wrap gap-2">
            {METRO_PRESETS.map((preset) => (
              <Button
                key={preset.id}
                variant={selectedCity.id === preset.id ? "primary" : "outline"}
                size="sm"
                onClick={() => handleCityChange(preset)}
                disabled={loading}
              >
                {preset.name}
              </Button>
            ))}
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex items-center justify-center py-20">
            <Spinner size="lg" />
            <span className="ml-3 text-slate-600 font-medium">
              Loading real-time sensor telemetry...
            </span>
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <Alert variant="danger" className="mb-6">
            <AlertDescription>
              <p className="font-semibold">Error loading air quality data</p>
              <p className="text-sm mt-1">{error}</p>
              <Button
                variant="outline"
                size="sm"
                className="mt-3"
                onClick={() =>
                  fetchAqiData(selectedCity.lat, selectedCity.lon, selectedCity.name)
                }
              >
                Retry
              </Button>
            </AlertDescription>
          </Alert>
        )}

        {/* Data Display */}
        {aqiReading && !loading && (
          <div className="space-y-6">
            {/* Hazardous Banner */}
            <HazardousBanner aqi={aqiReading.usAqi} />

            {/* Main Grid */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* AQI Overview */}
              <AqiOverview reading={aqiReading} />

              {/* Forecast Chart */}
              {forecast && <ForecastChart forecast={forecast} />}
            </div>

            {/* Interactive Quick Actions Bar */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm mt-6">
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                Family Protection Tools & AI Consultation
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button
                  variant="primary"
                  className="w-full py-3 flex items-center justify-center gap-2 text-sm font-bold shadow-md hover:shadow-lg transition-all"
                  onClick={() => setIsPlanModalOpen(true)}
                >
                  <span>📋</span> Get Action Plan
                </Button>
                <Button
                  variant="outline"
                  className="w-full py-3 flex items-center justify-center gap-2 text-sm font-semibold border-slate-300 hover:border-blue-400 hover:bg-blue-50 transition-all"
                  onClick={() => setIsFamilyModalOpen(true)}
                >
                  <span>👨‍👩‍👧‍👦</span> Manage Family Profile
                </Button>
                <Button
                  variant="outline"
                  className="w-full py-3 flex items-center justify-center gap-2 text-sm font-semibold border-slate-300 hover:border-purple-400 hover:bg-purple-50 transition-all"
                  onClick={() => setIsChatModalOpen(true)}
                >
                  <span>💬</span> Chat with AirGuard AI
                </Button>
              </div>
            </div>

            {/* About & Scientific Architecture */}
            <div className="bg-blue-50/70 border border-blue-100 rounded-2xl p-6 mt-8">
              <h3 className="font-bold text-blue-950 mb-2 flex items-center gap-2">
                <span>💡</span> Why AirGuard Family Hub?
              </h3>
              <p className="text-blue-900 text-sm leading-relaxed">
                Standard apps show one generic AQI number for millions of people. AirGuard
                personalizes environmental protection for each family member based on age,
                respiratory vulnerabilities, and activity schedules. All quantitative health
                metrics use deterministic Berkeley Earth cigarette equivalence math, while
                Google Gemini AI synthesizes actionable guidance.
              </p>
              <div className="grid md:grid-cols-3 gap-4 mt-5 text-sm">
                <div className="bg-white/80 p-3.5 rounded-xl border border-blue-100 shadow-xs">
                  <div className="font-bold text-blue-950 flex items-center gap-1.5">
                    <span>🎯</span> Family-Centric
                  </div>
                  <div className="text-blue-800 text-xs mt-1">
                    Multi-member vulnerability profiles with tailored medication alerts.
                  </div>
                </div>
                <div className="bg-white/80 p-3.5 rounded-xl border border-blue-100 shadow-xs">
                  <div className="font-bold text-blue-950 flex items-center gap-1.5">
                    <span>📊</span> Predictive Forecasting
                  </div>
                  <div className="text-blue-800 text-xs mt-1">
                    24h hourly projections to schedule outdoor runs and school pickups.
                  </div>
                </div>
                <div className="bg-white/80 p-3.5 rounded-xl border border-blue-100 shadow-xs">
                  <div className="font-bold text-blue-950 flex items-center gap-1.5">
                    <span>🔬</span> Scientific Grounding
                  </div>
                  <div className="text-blue-800 text-xs mt-1">
                    Deterministic cigarette equivalence math with zero AI hallucinations.
                  </div>
                </div>
              </div>
            </div>

            {/* Data Attribution */}
            <div className="text-center text-xs text-slate-500 pt-4 pb-8">
              <p>
                Air quality telemetry from Open-Meteo • Last updated:{" "}
                {new Date(aqiReading.timestamp).toLocaleTimeString()}
              </p>
              <p className="mt-1 font-medium text-slate-600">
                Built for Hack2skill PromptWars Challenge 6 • Benchmark Architecture: VayuMitra
              </p>
            </div>
          </div>
        )}
      </main>

      {/* Interactive Modals */}
      {aqiReading && (
        <>
          <FamilyProfileModal
            isOpen={isFamilyModalOpen}
            onClose={() => setIsFamilyModalOpen(false)}
            profile={familyProfile}
            onSaveProfile={(updated) => setFamilyProfile(updated)}
          />

          <ActionPlanModal
            isOpen={isPlanModalOpen}
            onClose={() => setIsPlanModalOpen(false)}
            familyProfile={familyProfile}
            currentReading={aqiReading}
          />

          <ChatModal
            isOpen={isChatModalOpen}
            onClose={() => setIsChatModalOpen(false)}
            familyProfile={familyProfile}
            currentReading={aqiReading}
          />
        </>
      )}
    </div>
  );
}
