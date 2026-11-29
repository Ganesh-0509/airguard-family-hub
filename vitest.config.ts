import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: ["./tests/setup.ts"],
    coverage: {
      provider: "v8",
      reporter: ["text", "json", "html"],
      include: [
        "src/services/**/*.{ts,tsx}",
        "src/validators/**/*.{ts,tsx}",
        "src/config/**/*.{ts,tsx}",
        "src/lib/**/*.{ts,tsx}",
        "src/components/ui/**/*.{ts,tsx}",
        "src/components/aqi/**/*.{ts,tsx}",
      ],
      exclude: [
        "src/**/*.test.{ts,tsx}",
        "src/**/*.spec.{ts,tsx}",
        "src/domain/types.ts",
      ],
      thresholds: {
        lines: 65,
        functions: 65,
        branches: 70,
        statements: 65,
      },
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
