/**
 * AirGuard Family Hub - Main Dashboard Page
 * @module app/page
 */

"use client";

import { useState, useEffect } from "react";
import { AqiOverview } from "@/components/aqi/AqiOverview";
import { ForecastChart } from "@/components/aqi/ForecastChart";
import { HazardousBanner } from "@/components/aqi/HazardousBanner";
import { Alert, AlertDescription } from "@/components/ui/Alert";
import { Spinner } from "@/components/ui/Spinner";
import { Button } from "@/components/ui/Button";
import { FamilyProfileModal } from "@/components/family/FamilyProfileModal";
import { ActionPlanModal } from "@/components/plan/ActionPlanModal";
import { ChatModal } from "@/components/chat/ChatModal";
import { Navbar } from "@/components/layout/Navbar";
import { CitySelector } from "@/components/layout/CitySelector";
import { QuickActionsBar } from "@/components/layout/QuickActionsBar";
import { WhyAirGuardCard } from "@/components/layout/WhyAirGuardCard";
import { METRO_PRESETS } from "@/config/constants";
import type { AqiReading, AqiForecast, FamilyProfile } from "@/domain/types";

const INITIAL_FAMILY: FamilyProfile = {
  id: "family-default-1",
  householdName: "Sharma Family",
  cityName: "Delhi NCR",
  location: { latitude: 28.61, longitude: 77.21 },
  dwellingType: "apartment",
  hasAirPurifier: true,
  hasIndoorPlants: true,
  cookingFuel: "electric",
  createdAt: "2026-11-20T00:00:00.000Z",
  updatedAt: "2026-11-20T00:00:00.000Z",
  members: [
    {
      id: "mem-1",
      name: "Rajesh",
      age: 42,
      ageCategory: "ADULT",
      healthVulnerability: "LOW",
      hasRespiratory: false,
      hasCardiac: false,
      hasAllergies: false,
      activityLevel: "moderate",
      commuteMode: "METRO",
      commuteDistanceKm: 18,
    },
    {
      id: "mem-2",
      name: "Priya",
      age: 39,
      ageCategory: "ADULT",
      healthVulnerability: "MODERATE",
      hasRespiratory: false,
      hasCardiac: false,
      hasAllergies: true,
      activityLevel: "moderate",
      commuteMode: "CARPOOL",
      commuteDistanceKm: 12,
    },
    {
      id: "mem-3",
      name: "Aarav",
      age: 7,
      ageCategory: "CHILD",
      healthVulnerability: "HIGH",
      hasRespiratory: true,
      hasCardiac: false,
      hasAllergies: true,
      activityLevel: "active",
      commuteMode: "BUS",
      commuteDistanceKm: 4,
    },
    {
      id: "mem-4",
      name: "Savitri Devi",
      age: 68,
      ageCategory: "SENIOR",
      healthVulnerability: "CRITICAL",
      hasRespiratory: true,
      hasCardiac: true,
      hasAllergies: false,
      activityLevel: "sedentary",
      commuteMode: "WALK",
      commuteDistanceKm: 0,
    },
  ],
};

export default function Home() {
  const [selectedCity, setSelectedCity] = useState<(typeof METRO_PRESETS)[number]>(
    METRO_PRESETS[0]
  );
  const [aqiReading, setAqiReading] = useState<AqiReading | null>(null);
  const [forecast, setForecast] = useState<AqiForecast | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [familyProfile, setFamilyProfile] = useState<FamilyProfile>(INITIAL_FAMILY);
  const [isFamilyModalOpen, setIsFamilyModalOpen] = useState(false);
  const [isPlanModalOpen, setIsPlanModalOpen] = useState(false);
  const [isChatModalOpen, setIsChatModalOpen] = useState(false);

  const fetchAqiData = async (lat: number, lon: number, cityName: string) => {
    setLoading(true);
    setError(null);
    try {
      const aqiRes = await fetch(
        `/api/aqi?lat=${lat}&lon=${lon}&city=${encodeURIComponent(cityName)}`
      );
      if (!aqiRes.ok) throw new Error("Failed to fetch AQI data");
      const aqiData = await aqiRes.json();
      setAqiReading(aqiData.data);

      const forecastRes = await fetch(`/api/forecast?lat=${lat}&lon=${lon}&hours=24`);
      if (!forecastRes.ok) throw new Error("Failed to fetch forecast");
      const forecastData = await forecastRes.json();
      setForecast(forecastData.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load data");
    } finally {
      setLoading(false);
    }
  };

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

  const handleCityChange = (preset: typeof METRO_PRESETS[number]) => {
    setSelectedCity(preset);
    setFamilyProfile((prev) => ({
      ...prev,
      cityName: preset.name,
      location: { latitude: preset.lat, longitude: preset.lon },
    }));
  };

  const vulnerableCount = familyProfile.members.filter(
    (m) => m.healthVulnerability === "HIGH" || m.healthVulnerability === "CRITICAL"
  ).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-emerald-50">
      <Navbar
        familyProfile={familyProfile}
        vulnerableCount={vulnerableCount}
        onOpenFamilyModal={() => setIsFamilyModalOpen(true)}
        onOpenChatModal={() => setIsChatModalOpen(true)}
      />

      <main className="max-w-7xl mx-auto px-4 py-8">
        <CitySelector
          selectedCityId={selectedCity.id}
          onSelectCity={handleCityChange}
          disabled={loading}
        />

        {loading && (
          <div className="flex items-center justify-center py-20">
            <Spinner size="lg" />
            <span className="ml-3 text-slate-600 font-medium">
              Loading real-time sensor telemetry...
            </span>
          </div>
        )}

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

        {aqiReading && !loading && (
          <div className="space-y-6">
            <HazardousBanner aqi={aqiReading.usAqi} />

            <div className="grid md:grid-cols-2 gap-6">
              <AqiOverview reading={aqiReading} />
              {forecast && <ForecastChart forecast={forecast} />}
            </div>

            <QuickActionsBar
              onOpenPlan={() => setIsPlanModalOpen(true)}
              onOpenFamily={() => setIsFamilyModalOpen(true)}
              onOpenChat={() => setIsChatModalOpen(true)}
            />

            <WhyAirGuardCard lastUpdated={aqiReading.timestamp} />
          </div>
        )}
      </main>

      <FamilyProfileModal
        isOpen={isFamilyModalOpen}
        onClose={() => setIsFamilyModalOpen(false)}
        currentProfile={familyProfile}
        onSaveProfile={(updated) => setFamilyProfile(updated)}
      />

      {aqiReading && (
        <>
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
