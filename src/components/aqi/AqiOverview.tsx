/**
 * AQI Overview Component
 * @module components/aqi/AqiOverview
 */

"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import type { AqiReading } from "@/domain/types";
import { AQI_THRESHOLDS } from "@/config/constants";

interface AqiOverviewProps {
  reading: AqiReading;
}

export function AqiOverview({ reading }: AqiOverviewProps) {
  const getAqiColor = (aqi: number) => {
    if (aqi <= AQI_THRESHOLDS.GOOD) return "text-emerald-600";
    if (aqi <= AQI_THRESHOLDS.MODERATE) return "text-yellow-600";
    if (aqi <= AQI_THRESHOLDS.UNHEALTHY_SENSITIVE) return "text-orange-600";
    if (aqi <= AQI_THRESHOLDS.UNHEALTHY) return "text-red-600";
    if (aqi <= AQI_THRESHOLDS.VERY_UNHEALTHY) return "text-purple-600";
    return "text-rose-900";
  };

  const getAqiLabel = (aqi: number) => {
    if (aqi <= AQI_THRESHOLDS.GOOD) return "Good";
    if (aqi <= AQI_THRESHOLDS.MODERATE) return "Moderate";
    if (aqi <= AQI_THRESHOLDS.UNHEALTHY_SENSITIVE) return "Unhealthy for Sensitive Groups";
    if (aqi <= AQI_THRESHOLDS.UNHEALTHY) return "Unhealthy";
    if (aqi <= AQI_THRESHOLDS.VERY_UNHEALTHY) return "Very Unhealthy";
    return "Hazardous";
  };

  const getAqiVariant = (aqi: number): "default" | "success" | "warning" | "danger" | "info" => {
    if (aqi <= AQI_THRESHOLDS.GOOD) return "success";
    if (aqi <= AQI_THRESHOLDS.MODERATE) return "warning";
    if (aqi <= AQI_THRESHOLDS.UNHEALTHY) return "warning";
    return "danger";
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Air Quality</span>
          <Badge variant={getAqiVariant(reading.usAqi)}>
            {reading.cityName || "Current Location"}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Main AQI Display */}
        <div className="text-center">
          <div className={`text-6xl font-bold ${getAqiColor(reading.usAqi)}`}>
            {reading.usAqi}
          </div>
          <div className="text-lg text-slate-600 mt-2">
            {getAqiLabel(reading.usAqi)}
          </div>
        </div>

        {/* Pollutant Details */}
        <div className="grid grid-cols-2 gap-4 pt-4 border-t">
          <div>
            <div className="text-sm text-slate-600">PM2.5</div>
            <div className="text-xl font-semibold">{reading.pm25} µg/m³</div>
          </div>
          <div>
            <div className="text-sm text-slate-600">PM10</div>
            <div className="text-xl font-semibold">{reading.pm10} µg/m³</div>
          </div>
          {reading.no2 && (
            <div>
              <div className="text-sm text-slate-600">NO₂</div>
              <div className="text-xl font-semibold">{reading.no2.toFixed(1)}</div>
            </div>
          )}
          {reading.o3 && (
            <div>
              <div className="text-sm text-slate-600">O₃</div>
              <div className="text-xl font-semibold">{reading.o3.toFixed(1)}</div>
            </div>
          )}
        </div>

        {/* Weather Conditions */}
        <div className="grid grid-cols-3 gap-2 pt-4 border-t text-sm">
          <div>
            <div className="text-slate-600">Temp</div>
            <div className="font-medium">{reading.temperature}°C</div>
          </div>
          <div>
            <div className="text-slate-600">Humidity</div>
            <div className="font-medium">{reading.humidity}%</div>
          </div>
          <div>
            <div className="text-slate-600">Wind</div>
            <div className="font-medium">{reading.windSpeed} km/h</div>
          </div>
        </div>

        {/* Inversion Warning */}
        {reading.inversionDetected && (
          <div className="pt-4 border-t">
            <Badge variant="danger" className="w-full justify-center py-2">
              ⚠️ Temperature Inversion Detected
            </Badge>
            <p className="text-xs text-slate-600 mt-2 text-center">
              Pollutants trapped near ground level
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
