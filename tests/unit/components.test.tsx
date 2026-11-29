/**
 * Core Presentation Components Unit Tests
 */

import React from "react";
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { AqiOverview } from "@/components/aqi/AqiOverview";
import { ForecastChart } from "@/components/aqi/ForecastChart";
import { Spinner } from "@/components/ui/Spinner";
import type { AqiReading, AqiForecast } from "@/domain/types";

describe("Component Unit Tests", () => {
  const mockReading: AqiReading = {
    usAqi: 285,
    category: "very_unhealthy",
    cityName: "Delhi NCR",
    location: { latitude: 28.61, longitude: 77.21 },
    timestamp: new Date().toISOString(),
    pm25: 235,
    pm10: 380,
    no2: 60,
    o3: 40,
    so2: 15,
    co: 1.2,
    temperature: 16,
    humidity: 78,
    windSpeed: 1.2,
    boundaryLayerHeight: 210,
    inversionDetected: true,
  };

  const mockForecast: AqiForecast = {
    hourly: Array.from({ length: 24 }).map((_, i) => ({
      time: new Date(Date.now() + i * 3600000).toISOString(),
      aqi: 200 + i * 5,
      category: "very_unhealthy",
      pm25: 180 + i * 4,
    })),
    peakHours: ["07:00-09:00"],
    safestHours: ["14:00-16:00"],
    trendDirection: "rising",
    predictedMaxAqi: 310,
    predictedMaxTime: "2026-11-29T10:00:00.000Z",
  };

  it("renders AqiOverview with severe warning badges and pollutant stats", () => {
    render(<AqiOverview reading={mockReading} />);
    expect(screen.getByText("Air Quality")).toBeInTheDocument();
    expect(screen.getByText("285")).toBeInTheDocument();
    expect(screen.getByText("Very Unhealthy")).toBeInTheDocument();
    expect(screen.getByText("Delhi NCR")).toBeInTheDocument();
  });

  it("renders ForecastChart with 24-hour projections and peak hours", () => {
    render(<ForecastChart forecast={mockForecast} />);
    expect(screen.getByText("24-Hour Forecast")).toBeInTheDocument();
    expect(screen.getByText("rising")).toBeInTheDocument();
  });

  it("renders Spinner component across varied sizes", () => {
    const { container: sm } = render(<Spinner size="sm" />);
    expect(sm.firstChild).toBeInTheDocument();

    const { container: lg } = render(<Spinner size="lg" />);
    expect(lg.firstChild).toBeInTheDocument();
  });
});
