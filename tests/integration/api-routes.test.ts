/**
 * AirGuard Family Hub - API Routes Integration Tests
 */

import { describe, it, expect } from "vitest";
import { NextRequest } from "next/server";
import { GET as healthHandler } from "@/../app/api/health/route";
import { GET as aqiHandler } from "@/../app/api/aqi/route";
import { GET as forecastHandler } from "@/../app/api/forecast/route";
import { POST as recommendationsHandler } from "@/../app/api/recommendations/route";

describe("API Routes Integration Tests", () => {
  it("GET /api/health returns 200 with service status and cache size", async () => {
    const response = await healthHandler();
    expect(response.status).toBe(200);

    const body = await response.json();
    expect(body.status).toBe("healthy");
    expect(body.service).toBe("AirGuard Family Hub");
    expect(typeof body.cacheSize).toBe("number");
  });

  it("GET /api/aqi validates query parameters and returns 400 when missing location", async () => {
    const req = new NextRequest("http://localhost:3000/api/aqi");
    const response = await aqiHandler(req);
    expect(response.status).toBe(400);

    const body = await response.json();
    expect(body.success).toBe(false);
    expect(body.error).toBeDefined();
  });

  it("GET /api/forecast validates coordinates", async () => {
    const req = new NextRequest("http://localhost:3000/api/forecast?lat=invalid&lon=77.209");
    const response = await forecastHandler(req);
    expect(response.status).toBe(400);

    const body = await response.json();
    expect(body.success).toBe(false);
  });

  it("POST /api/recommendations rejects invalid schema with 400 validation error", async () => {
    const req = new NextRequest("http://localhost:3000/api/recommendations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ invalid: true }),
    });

    const response = await recommendationsHandler(req);
    expect(response.status).toBe(400);

    const body = await response.json();
    expect(body.success).toBe(false);
    expect(body.error.code).toBe("VALIDATION_ERROR");
  });
});
