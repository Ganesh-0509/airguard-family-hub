/**
 * Vitest Test Setup
 */

import { afterEach, vi } from "vitest";
import "@testing-library/jest-dom";
import { cleanup } from "@testing-library/react";

// Cleanup after each test
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

// Mock environment variables
process.env.GEMINI_API_KEY = "test-api-key";
process.env.GEMINI_MODEL = "gemini-2.0-flash-exp";
