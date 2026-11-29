/**
 * Demo Video Recorder for AirGuard Family Hub
 * Records a full interactive walkthrough of the live application
 */

import { chromium } from "@playwright/test";
import * as path from "path";
import * as fs from "fs";

async function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function recordDemo() {
  console.log("🎬 Starting AirGuard Family Hub demo recording...\n");

  const videosDir = path.join(process.cwd(), "demo-videos");
  if (!fs.existsSync(videosDir)) {
    fs.mkdirSync(videosDir, { recursive: true });
  }

  // Launch browser with video recording
  const browser = await chromium.launch({
    headless: true,
  });

  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    recordVideo: {
      dir: videosDir,
      size: { width: 1920, height: 1080 },
    },
  });

  const page = await context.newPage();

  try {
    const targetUrl = process.env.DEMO_URL || "https://airguard-family-hub.vercel.app";
    console.log(`📱 Navigating to ${targetUrl}...`);
    await page.goto(targetUrl, { waitUntil: "networkidle" });
    await wait(3000);

    // Scene 1: Header & Live Overview
    console.log("🎬 Scene 1: Header and Real-Time AQI Overview");
    await page.mouse.wheel(0, 150);
    await wait(2500);

    // Scene 2: City Selection Demonstrating Real-Time Data & Forecasts
    console.log("🎬 Scene 2: Metro Selection & Telemetry Updates");
    const cities = ["Mumbai", "Bangalore", "Kolkata", "Delhi"];
    for (const city of cities) {
      console.log(`  → Switching to ${city}...`);
      await page.click(`button:has-text("${city}")`);
      await wait(3000);
    }

    // Scene 3: Manage Family Health Profile
    console.log("🎬 Scene 3: Demonstrating Family Profile Management");
    await page.click('button:has-text("Manage Family Profile")');
    await wait(2500);
    // Scroll inside modal to showcase members and vulnerability tags
    await page.mouse.wheel(0, 300);
    await wait(2500);
    await page.click('button:has-text("Apply & Save Profile")');
    await wait(1500);

    // Scene 4: AI Action Plan & Scientific Berkeley Earth Impact
    console.log("🎬 Scene 4: Generating & Viewing AI Action Plan");
    await page.click('button:has-text("Get Action Plan")');
    await wait(3500); // Wait for plan & impact cards
    // Scroll through the action plan modal
    await page.mouse.wheel(0, 350);
    await wait(2500);
    await page.mouse.wheel(0, 350);
    await wait(2500);
    await page.click('button:has-text("Close")');
    await wait(1500);

    // Scene 5: Conversational AI Assistant Chat
    console.log("🎬 Scene 5: Interactive Chat with AirGuard AI");
    await page.click('button:has-text("Chat with AirGuard AI")');
    await wait(2500);
    // Click a quick question chip
    const chip = page.locator('button:has-text("What mask is best")').first();
    if (await chip.isVisible()) {
      console.log("  → Clicking quick suggestion chip...");
      await chip.click();
      await wait(4500); // Wait for response
    } else {
      await page.fill('input[placeholder*="Ask about masks"]', "What is the best mask for kids during smog?");
      await page.click('button:has-text("Send")');
      await wait(4500);
    }
    // Close chat
    await page.click('button:has-text("×")');
    await wait(1500);

    // Scene 6: 24-Hour Forecast & Scientific Methodology
    console.log("🎬 Scene 6: 24-Hour Forecast Chart & Methodology Section");
    await page.mouse.wheel(0, 400);
    await wait(2500);
    await page.mouse.wheel(0, 400);
    await wait(2500);

    // Scroll back to top
    console.log("🎬 Scene 7: Smooth Scroll to Top");
    await page.mouse.wheel(0, -1500);
    await wait(2500);

    console.log("\n✅ Interactive demo recording complete!");
  } catch (error) {
    console.error("❌ Error during recording:", error);
    throw error;
  } finally {
    console.log("\n💾 Finalizing and saving video...");
    await context.close();
    await browser.close();

    await wait(2000);
    const files = fs.readdirSync(videosDir);
    const recordedVideo = files
      .filter((f) => f.endsWith(".webm") && f !== "airguard-demo.webm")
      .sort((a, b) => {
        const statA = fs.statSync(path.join(videosDir, a));
        const statB = fs.statSync(path.join(videosDir, b));
        return statB.mtimeMs - statA.mtimeMs;
      })[0];

    const finalPath = path.join(videosDir, "airguard-demo.webm");

    if (recordedVideo) {
      const recordedPath = path.join(videosDir, recordedVideo);
      if (fs.existsSync(finalPath)) {
        fs.unlinkSync(finalPath);
      }
      fs.renameSync(recordedPath, finalPath);

      const stats = fs.statSync(finalPath);
      console.log("\n🎉 New demo video created successfully!");
      console.log(`📁 File: ${finalPath}`);
      console.log(`📊 Size: ${(stats.size / 1024 / 1024).toFixed(2)} MB`);
      console.log(`🎬 Format: WebM (1920x1080)`);
    } else if (fs.existsSync(finalPath)) {
      const stats = fs.statSync(finalPath);
      console.log(`\n🎉 Demo video ready at: ${finalPath} (${(stats.size / 1024 / 1024).toFixed(2)} MB)`);
    }
  }
}

recordDemo().catch((error) => {
  console.error("Recording failed:", error);
  process.exit(1);
});
