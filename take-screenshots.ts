/**
 * Screenshot Capture Script for LinkedIn & Social Media Posts
 * Captures pixel-perfect Full HD screenshots of AirGuard Family Hub
 */

import { chromium } from "@playwright/test";
import * as path from "path";
import * as fs from "fs";

async function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function captureScreenshots() {
  console.log("📸 Starting high-res screenshot capture for AirGuard Family Hub...\n");

  const outDir = path.join(process.cwd(), "screenshots");
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    deviceScaleFactor: 2, // 2x Retina resolution for razor-sharp social media images
  });

  const page = await context.newPage();
  const url = process.env.DEMO_URL || "https://airguard-family-hub.vercel.app";

  try {
    console.log(`📱 Loading ${url}...`);
    await page.goto(url, { waitUntil: "networkidle" });
    await wait(3000);

    // 1. Dashboard Overview
    console.log("📸 1. Capturing Dashboard Hero...");
    await page.screenshot({
      path: path.join(outDir, "01-dashboard-hero.png"),
      fullPage: false,
    });

    // 2. Family Health Profile Modal
    console.log("📸 2. Capturing Family Profile Modal...");
    await page.click('button:has-text("Manage Family Profile")');
    await wait(2000);
    await page.screenshot({
      path: path.join(outDir, "02-family-health-profile.png"),
      fullPage: false,
    });
    await page.click('button:has-text("Apply & Save Profile")');
    await wait(1500);

    // 3. AI Action Plan & Berkeley Earth Impact
    console.log("📸 3. Capturing AI Action Plan & Scientific Impact...");
    await page.click('button:has-text("Get Action Plan")');
    await wait(3500);
    await page.screenshot({
      path: path.join(outDir, "03-ai-action-plan.png"),
      fullPage: false,
    });
    await page.click('button:has-text("Close")');
    await wait(1500);

    // 4. AirGuard AI Conversational Assistant
    console.log("📸 4. Capturing AirGuard AI Assistant...");
    await page.click('button:has-text("Chat with AirGuard AI")');
    await wait(2000);
    const chip = page.locator('button:has-text("What mask is best")').first();
    if (await chip.isVisible()) {
      await chip.click();
      await wait(4000);
    }
    await page.screenshot({
      path: path.join(outDir, "04-ai-chat-assistant.png"),
      fullPage: false,
    });
    await page.click('button:has-text("×")');
    await wait(1500);

    // 5. 24-Hour Predictive Forecast & Peak Window Chart
    console.log("📸 5. Capturing 24-Hour Forecast & Trend Chart...");
    await page.mouse.wheel(0, 300);
    await wait(1500);
    await page.screenshot({
      path: path.join(outDir, "05-forecast-and-science.png"),
      fullPage: false,
    });

    console.log("\n✅ All 5 high-resolution screenshots captured successfully!");
    console.log(`📁 Saved to: ${outDir}`);
  } catch (err) {
    console.error("❌ Error capturing screenshots:", err);
    throw err;
  } finally {
    await browser.close();
  }
}

captureScreenshots().catch((e) => {
  console.error(e);
  process.exit(1);
});
