/**
 * AirGuard Family Hub - AQI Service Unit Tests
 */

import { describe, it, expect } from "vitest";
import { classifyAqi, detectInversion } from "@/services/aqi-service";

describe("AQI Service Unit Tests", () => {
  describe("classifyAqi", () => {
    it("correctly categorizes EPA AQI ranges", () => {
      expect(classifyAqi(35)).toBe("good");
      expect(classifyAqi(75)).toBe("moderate");
      expect(classifyAqi(125)).toBe("unhealthy_sensitive");
      expect(classifyAqi(175)).toBe("unhealthy");
      expect(classifyAqi(250)).toBe("very_unhealthy");
      expect(classifyAqi(380)).toBe("hazardous");
      expect(classifyAqi(500)).toBe("hazardous");
    });

    it("handles boundary values accurately", () => {
      expect(classifyAqi(50)).toBe("good");
      expect(classifyAqi(51)).toBe("moderate");
      expect(classifyAqi(100)).toBe("moderate");
      expect(classifyAqi(101)).toBe("unhealthy_sensitive");
      expect(classifyAqi(150)).toBe("unhealthy_sensitive");
      expect(classifyAqi(151)).toBe("unhealthy");
      expect(classifyAqi(200)).toBe("unhealthy");
      expect(classifyAqi(201)).toBe("very_unhealthy");
      expect(classifyAqi(300)).toBe("very_unhealthy");
      expect(classifyAqi(301)).toBe("hazardous");
    });
  });

  describe("detectInversion", () => {
    it("flags inversion conditions when boundary layer is low and wind is calm", () => {
      // Boundary layer < 300m and wind < 1.4 m/s (severe winter smog trapping)
      expect(detectInversion(180, 0.8)).toBe(true);
      expect(detectInversion(290, 1.2)).toBe(true);
    });

    it("returns false when atmosphere has good vertical mixing or strong wind", () => {
      expect(detectInversion(600, 0.5)).toBe(false); // High boundary layer
      expect(detectInversion(250, 4.5)).toBe(false); // High wind disperses smog
      expect(detectInversion(800, 5.0)).toBe(false); // Good mixing and wind
    });
  });
});
