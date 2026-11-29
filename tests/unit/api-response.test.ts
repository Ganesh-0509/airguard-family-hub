/**
 * API Response Utilities Unit Tests
 */

import { describe, it, expect } from "vitest";
import {
  successResponse,
  errorResponse,
  rateLimitResponse,
  validationErrorResponse,
  notFoundResponse,
  serviceUnavailableResponse,
} from "@/services/api-response";

describe("API Response Utilities Tests", () => {
  it("generates standard success response", async () => {
    const res = successResponse({ test: 123 }, true);
    expect(res.status).toBe(200);

    const body = await res.json();
    expect(body.success).toBe(true);
    expect(body.data.test).toBe(123);
    expect(body.cached).toBe(true);
  });

  it("generates standardized error response", async () => {
    const res = errorResponse("TEST_ERR", "Something broke", 500);
    expect(res.status).toBe(500);

    const body = await res.json();
    expect(body.success).toBe(false);
    expect(body.error.code).toBe("TEST_ERR");
  });

  it("generates rate limit response with retry headers", async () => {
    const resetTime = Date.now() + 60000;
    const res = rateLimitResponse(resetTime);
    expect(res.status).toBe(429);
    expect(res.headers.get("X-RateLimit-Reset")).toBe(resetTime.toString());
  });

  it("generates validation error response", async () => {
    const res = validationErrorResponse("Bad input", [{ field: "email" }]);
    expect(res.status).toBe(400);

    const body = await res.json();
    expect(body.error.code).toBe("VALIDATION_ERROR");
  });

  it("generates not found response", async () => {
    const res = notFoundResponse("User");
    expect(res.status).toBe(404);

    const body = await res.json();
    expect(body.error.code).toBe("NOT_FOUND");
  });

  it("generates service unavailable response", async () => {
    const res = serviceUnavailableResponse("Open-Meteo");
    expect(res.status).toBe(503);

    const body = await res.json();
    expect(body.error.code).toBe("SERVICE_UNAVAILABLE");
  });
});
