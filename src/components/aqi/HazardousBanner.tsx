/**
 * Hazardous Banner Component
 * @module components/aqi/HazardousBanner
 */

"use client";

import { Alert, AlertTitle, AlertDescription } from "@/components/ui/Alert";

interface HazardousBannerProps {
  aqi: number;
}

export function HazardousBanner({ aqi }: HazardousBannerProps) {
  if (aqi <= 300) return null;

  return (
    <Alert variant="danger" className="mb-6">
      <AlertTitle className="flex items-center gap-2">
        <span className="text-2xl">🚨</span>
        HAZARDOUS AIR QUALITY
      </AlertTitle>
      <AlertDescription>
        <p className="mt-2">
          The air quality is hazardous. Everyone should avoid all outdoor activities.
          Stay indoors with windows closed. Use air purifiers if available.
        </p>
        <ul className="mt-2 ml-4 list-disc space-y-1">
          <li>Keep children and elderly indoors</li>
          <li>Wear N95 masks if you must go outside</li>
          <li>Avoid physical exertion</li>
          <li>Monitor health symptoms closely</li>
        </ul>
      </AlertDescription>
    </Alert>
  );
}
