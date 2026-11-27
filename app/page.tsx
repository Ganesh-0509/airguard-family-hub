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
import { METRO_PRESETS } from "@/config/constants";
import type { AqiReading, AqiForecast } from "@/domain/types";

export default function Home() {
  const [aqiReading, setAqiReading] = useState<AqiReading | null>(null);
  const [forecast, setForecast] = useState<AqiForecast | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedCity, setSelectedCity] = useState<typeof METRO_PRESETS[number]>(
    METRO_PRESETS[0]
  );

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

  // Load default city on mount
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchAqiData(selectedCity.lat, selectedCity.lon, selectedCity.name);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Handle city change
  const handleCityChange = (preset: typeof METRO_PRESETS[number]) => {
    setSelectedCity(preset);
    fetchAqiData(preset.lat, preset.lon, preset.name);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-emerald-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">
                🏠 AirGuard Family Hub
              </h1>
              <p className="text-slate-600 mt-1">
                Your family&apos;s air quality protection system
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* City Selector */}
        <div className="mb-8">
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Select City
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
            <span className="ml-3 text-slate-600">Loading air quality data...</span>
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <Alert variant="danger" className="mb-6">
            <AlertDescription>
              <p className="font-semibold">Error loading data</p>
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

            {/* Quick Actions */}
            <div className="grid md:grid-cols-3 gap-4 pt-6">
              <Button variant="primary" className="w-full">
                📋 Get Action Plan
              </Button>
              <Button variant="outline" className="w-full">
                👨‍👩‍👧‍👦 Family Profile
              </Button>
              <Button variant="outline" className="w-full">
                💬 Chat with AirGuard
              </Button>
            </div>

            {/* Info Section */}
            <div className="bg-blue-50 rounded-lg p-6 mt-8">
              <h3 className="font-semibold text-blue-900 mb-2">
                💡 About AirGuard Family Hub
              </h3>
              <p className="text-blue-800 text-sm leading-relaxed">
                AirGuard provides real-time air quality monitoring with AI-powered
                personalized recommendations for your family. We use scientific
                calculations based on Berkeley Earth research to show health
                impacts in cigarette equivalents, helping you make informed
                decisions to protect your loved ones.
              </p>
              <div className="grid md:grid-cols-3 gap-4 mt-4 text-sm">
                <div>
                  <div className="font-semibold text-blue-900">🎯 Family-Centric</div>
                  <div className="text-blue-800">Personalized for each member</div>
                </div>
                <div>
                  <div className="font-semibold text-blue-900">📊 Predictive</div>
                  <div className="text-blue-800">24-hour forecasts</div>
                </div>
                <div>
                  <div className="font-semibold text-blue-900">🤝 Community</div>
                  <div className="text-blue-800">Neighborhood challenges</div>
                </div>
              </div>
            </div>

            {/* Data Attribution */}
            <div className="text-center text-xs text-slate-500 pt-4">
              <p>
                Air quality data from Open-Meteo • Last updated:{" "}
                {new Date(aqiReading.timestamp).toLocaleTimeString()}
              </p>
              <p className="mt-1">
                Built with ❤️ for Hack2skill PromptWars Challenge 6
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
