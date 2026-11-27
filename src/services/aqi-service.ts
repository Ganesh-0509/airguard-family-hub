/**
 * AirGuard Family Hub - Air Quality Service
 * @module services/aqi-service
 *
 * Interfaces with Open-Meteo Air Quality & Weather APIs
 * Provides real-time AQI readings and atmospheric telemetry
 */

import { HTTP_TIMEOUT_MS, AQI_THRESHOLDS, CACHE_TTL_MS } from "@/config/constants";
import type { AqiReading, AqiCategory } from "@/domain/types";
import { cache, aqiCacheKey } from "./cache";

/**
 * Classifies AQI into EPA categories
 */
export function classifyAqi(aqi: number): AqiCategory {
  if (aqi <= AQI_THRESHOLDS.GOOD) return "good";
  if (aqi <= AQI_THRESHOLDS.MODERATE) return "moderate";
  if (aqi <= AQI_THRESHOLDS.UNHEALTHY_SENSITIVE) return "unhealthy_sensitive";
  if (aqi <= AQI_THRESHOLDS.UNHEALTHY) return "unhealthy";
  if (aqi <= AQI_THRESHOLDS.VERY_UNHEALTHY) return "very_unhealthy";
  return "hazardous";
}

/**
 * Detects atmospheric temperature inversion conditions
 */
export function detectInversion(
  boundaryLayerHeight: number,
  windSpeed: number
): boolean {
  // Winter smog inversion indicators:
  // - Low boundary layer height (< 300m)
  // - Calm winds (< 5 km/h = 1.39 m/s)
  return boundaryLayerHeight < 300 && windSpeed < 1.4;
}

/**
 * Fetches air quality data from Open-Meteo with timeout
 */
async function fetchWithTimeout(
  url: string,
  timeoutMs: number = HTTP_TIMEOUT_MS
): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: {
        "User-Agent": "AirGuardFamilyHub/1.0",
      },
    });
    clearTimeout(timeoutId);
    return response;
  } catch (error) {
    clearTimeout(timeoutId);
    throw error;
  }
}

/**
 * Fetches current air quality reading for coordinates
 * @param lat - Latitude
 * @param lon - Longitude
 * @param cityName - Optional city name for display
 * @returns Air quality reading with telemetry
 */
export async function fetchAirQuality(
  lat: number,
  lon: number,
  cityName?: string
): Promise<AqiReading> {
  // Check cache first
  const cacheKey = aqiCacheKey(lat, lon);
  const cached = cache.get<AqiReading>(cacheKey);
  if (cached) {
    return cached;
  }

  try {
    // Fetch air quality data
    const aqiUrl = `https://air-quality-api.open-meteo.com/v1/air-quality?` +
      `latitude=${lat}&longitude=${lon}&current=us_aqi,pm2_5,pm10,nitrogen_dioxide,ozone,sulphur_dioxide,carbon_monoxide&timezone=auto`;

    const aqiResponse = await fetchWithTimeout(aqiUrl);
    if (!aqiResponse.ok) {
      throw new Error(`Open-Meteo AQI API error: ${aqiResponse.status}`);
    }
    const aqiData = await aqiResponse.json();

    // Fetch weather data for inversion detection
    const weatherUrl = `https://api.open-meteo.com/v1/forecast?` +
      `latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m&hourly=boundary_layer_height&timezone=auto`;

    const weatherResponse = await fetchWithTimeout(weatherUrl);
    if (!weatherResponse.ok) {
      throw new Error(`Open-Meteo Weather API error: ${weatherResponse.status}`);
    }
    const weatherData = await weatherResponse.json();

    // Extract current values
    const current = aqiData.current || {};
    const weatherCurrent = weatherData.current || {};
    const hourly = weatherData.hourly || {};

    const usAqi = current.us_aqi ?? 50;
    const pm25 = current.pm2_5 ?? 15;
    const pm10 = current.pm10 ?? 25;
    const temperature = weatherCurrent.temperature_2m ?? 20;
    const humidity = weatherCurrent.relative_humidity_2m ?? 60;
    const windSpeed = weatherCurrent.wind_speed_10m ?? 5;

    // Get current boundary layer height (first value in hourly array)
    const boundaryLayerHeight = hourly.boundary_layer_height?.[0] ?? 350;

    // Detect inversion
    const inversionDetected = detectInversion(boundaryLayerHeight, windSpeed);

    const reading: AqiReading = {
      usAqi: Math.round(usAqi),
      category: classifyAqi(usAqi),
      pm25: Math.round(pm25 * 10) / 10,
      pm10: Math.round(pm10 * 10) / 10,
      no2: current.nitrogen_dioxide ?? null,
      o3: current.ozone ?? null,
      so2: current.sulphur_dioxide ?? null,
      co: current.carbon_monoxide ?? null,
      temperature: Math.round(temperature * 10) / 10,
      humidity: Math.round(humidity),
      windSpeed: Math.round(windSpeed * 10) / 10,
      boundaryLayerHeight: Math.round(boundaryLayerHeight),
      inversionDetected,
      timestamp: new Date().toISOString(),
      location: { latitude: lat, longitude: lon },
      cityName,
    };

    // Cache the reading
    cache.set(cacheKey, reading, CACHE_TTL_MS.AQI);

    return reading;
  } catch (error) {
    // Log error and return fallback safe data
    console.error("Failed to fetch air quality:", error);
    throw new Error(
      error instanceof Error ? error.message : "Failed to fetch air quality data"
    );
  }
}

/**
 * Fetches 24-hour AQI forecast
 * @param lat - Latitude
 * @param lon - Longitude
 * @param hours - Number of hours to forecast (default: 24)
 * @returns Hourly forecast array
 */
export async function fetchAqiForecast(
  lat: number,
  lon: number,
  hours: number = 24
): Promise<Array<{ time: string; aqi: number; pm25: number; category: AqiCategory }>> {
  try {
    const url = `https://air-quality-api.open-meteo.com/v1/air-quality?` +
      `latitude=${lat}&longitude=${lon}&hourly=us_aqi,pm2_5&timezone=auto&forecast_days=${Math.ceil(hours / 24)}`;

    const response = await fetchWithTimeout(url);
    if (!response.ok) {
      throw new Error(`Open-Meteo Forecast API error: ${response.status}`);
    }

    const data = await response.json();
    const hourly = data.hourly || {};
    const times = hourly.time || [];
    const aqiValues = hourly.us_aqi || [];
    const pm25Values = hourly.pm2_5 || [];

    // Return next N hours
    return times.slice(0, hours).map((time: string, index: number) => ({
      time,
      aqi: Math.round(aqiValues[index] ?? 50),
      pm25: Math.round((pm25Values[index] ?? 15) * 10) / 10,
      category: classifyAqi(aqiValues[index] ?? 50),
    }));
  } catch (error) {
    console.error("Failed to fetch AQI forecast:", error);
    throw new Error(
      error instanceof Error ? error.message : "Failed to fetch forecast data"
    );
  }
}
