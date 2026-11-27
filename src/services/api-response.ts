/**
 * AirGuard Family Hub - API Response Utilities
 * @module services/api-response
 */

import { NextResponse } from "next/server";
import type { ApiSuccessResponse, ApiErrorResponse } from "@/domain/types";
import { API_STATUS } from "@/config/constants";

/**
 * Creates standardized success response
 */
export function successResponse<T>(
  data: T,
  cached: boolean = false
): NextResponse<ApiSuccessResponse<T>> {
  return NextResponse.json(
    {
      success: true,
      data,
      timestamp: new Date().toISOString(),
      cached,
    },
    { status: API_STATUS.SUCCESS }
  );
}

/**
 * Creates standardized error response
 */
export function errorResponse(
  code: string,
  message: string,
  status: number = API_STATUS.SERVER_ERROR,
  details?: unknown
): NextResponse<ApiErrorResponse> {
  return NextResponse.json(
    {
      success: false,
      error: {
        code,
        message,
        details,
      },
      timestamp: new Date().toISOString(),
    },
    { status }
  );
}

/**
 * Creates rate limit exceeded response with headers
 */
export function rateLimitResponse(
  resetAt: number
): NextResponse<ApiErrorResponse> {
  const response = errorResponse(
    "RATE_LIMIT_EXCEEDED",
    "Too many requests. Please try again later.",
    API_STATUS.RATE_LIMIT
  );

  response.headers.set("X-RateLimit-Reset", resetAt.toString());
  response.headers.set(
    "Retry-After",
    Math.ceil((resetAt - Date.now()) / 1000).toString()
  );

  return response;
}

/**
 * Creates validation error response
 */
export function validationErrorResponse(
  message: string,
  details?: unknown
): NextResponse<ApiErrorResponse> {
  return errorResponse("VALIDATION_ERROR", message, API_STATUS.BAD_REQUEST, details);
}

/**
 * Creates not found response
 */
export function notFoundResponse(
  resource: string
): NextResponse<ApiErrorResponse> {
  return errorResponse(
    "NOT_FOUND",
    `${resource} not found`,
    API_STATUS.NOT_FOUND
  );
}

/**
 * Creates service unavailable response
 */
export function serviceUnavailableResponse(
  service: string
): NextResponse<ApiErrorResponse> {
  return errorResponse(
    "SERVICE_UNAVAILABLE",
    `${service} is temporarily unavailable`,
    API_STATUS.SERVICE_UNAVAILABLE
  );
}
