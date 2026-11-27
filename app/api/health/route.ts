/**
 * Health Check API Route
 * @route GET /api/health
 */

import { NextResponse } from "next/server";
import { cache } from "@/services/cache";

export async function GET() {
  return NextResponse.json({
    status: "healthy",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    cacheSize: cache.size(),
    version: "1.0.0",
    service: "AirGuard Family Hub",
  });
}
