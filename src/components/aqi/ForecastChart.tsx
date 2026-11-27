/**
 * Forecast Chart Component
 * @module components/aqi/ForecastChart
 */

"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import type { AqiForecast } from "@/domain/types";
import { AQI_THRESHOLDS } from "@/config/constants";

interface ForecastChartProps {
  forecast: AqiForecast;
}

export function ForecastChart({ forecast }: ForecastChartProps) {
  const getAqiColor = (aqi: number) => {
    if (aqi <= AQI_THRESHOLDS.GOOD) return "bg-emerald-500";
    if (aqi <= AQI_THRESHOLDS.MODERATE) return "bg-yellow-500";
    if (aqi <= AQI_THRESHOLDS.UNHEALTHY_SENSITIVE) return "bg-orange-500";
    if (aqi <= AQI_THRESHOLDS.UNHEALTHY) return "bg-red-500";
    if (aqi <= AQI_THRESHOLDS.VERY_UNHEALTHY) return "bg-purple-500";
    return "bg-rose-900";
  };

  const maxAqi = Math.max(...forecast.hourly.map((h) => h.aqi));
  const displayHours = forecast.hourly.slice(0, 24); // Show 24 hours

  return (
    <Card>
      <CardHeader>
        <CardTitle>24-Hour Forecast</CardTitle>
        <div className="text-sm text-slate-600 mt-1">
          Trend: <span className="font-semibold capitalize">{forecast.trendDirection}</span>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Simple Bar Chart */}
        <div className="flex items-end justify-between gap-1 h-32">
          {displayHours.map((hour, index) => {
            const heightPercent = (hour.aqi / maxAqi) * 100;
            const time = new Date(hour.time).getHours();
            const showLabel = index % 3 === 0; // Show every 3rd hour

            return (
              <div key={hour.time} className="flex flex-col items-center flex-1">
                <div
                  className={`w-full rounded-t ${getAqiColor(hour.aqi)} transition-all hover:opacity-80`}
                  style={{ height: `${heightPercent}%` }}
                  title={`${time}:00 - AQI ${hour.aqi}`}
                />
                {showLabel && (
                  <div className="text-xs text-slate-600 mt-1">{time}h</div>
                )}
              </div>
            );
          })}
        </div>

        {/* Peak and Safe Hours */}
        <div className="grid grid-cols-2 gap-4 pt-4 border-t text-sm">
          <div>
            <div className="font-medium text-red-600">Peak Hours</div>
            <div className="text-slate-600 mt-1">
              {forecast.peakHours.length > 0
                ? forecast.peakHours.slice(0, 3).map((time) => {
                    const hour = new Date(time).getHours();
                    return `${hour}:00`;
                  }).join(", ")
                : "None detected"}
            </div>
          </div>
          <div>
            <div className="font-medium text-emerald-600">Safest Hours</div>
            <div className="text-slate-600 mt-1">
              {forecast.safestHours.length > 0
                ? forecast.safestHours.slice(0, 3).map((time) => {
                    const hour = new Date(time).getHours();
                    return `${hour}:00`;
                  }).join(", ")
                : "None detected"}
            </div>
          </div>
        </div>

        {/* Max AQI Info */}
        <div className="pt-4 border-t text-sm">
          <span className="text-slate-600">Predicted Maximum: </span>
          <span className="font-bold">{forecast.predictedMaxAqi}</span>
          <span className="text-slate-600"> at </span>
          <span className="font-medium">
            {new Date(forecast.predictedMaxTime).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
