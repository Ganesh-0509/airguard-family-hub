/**
 * Demo Video Recorder for AirGuard Family Hub
 * Records a full walkthrough of the application
 */

import { chromium } from "@playwright/test";
import * as path from "path";
import * as fs from "fs";

async function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function recordDemo() {
  console.log("🎬 Starting AirGuard Family Hub demo recording...\n");

  // Create videos directory
  const videosDir = path.join(process.cwd(), "demo-videos");
  if (!fs.existsSync(videosDir)) {
    fs.mkdirSync(videosDir, { recursive: true });
  }

  // Launch browser with video recording
  const browser = await chromium.launch({
    headless: false, // Show browser for better recording
    slowMo: 50, // Slow down actions for visibility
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
    console.log("📱 Navigating to application...");
    await page.goto("http://localhost:3001", { waitUntil: "networkidle" });
    await wait(3000);

    // Scene 1: Show Header and Title
    console.log("🎬 Scene 1: Header and Introduction");
    await wait(2500);

    // Scene 2: Show City Selection - Delhi first
    console.log("🎬 Scene 2: Demonstrating City Selection");
    await page.mouse.move(400, 300);
    await wait(1000);

    const cities = ["Delhi", "Mumbai", "Chennai", "Kolkata", "Bangalore"];
    for (const city of cities) {
      console.log(`  → Selecting ${city}...`);
      await page.click(`button:has-text("${city}")`);
      await wait(4000); // Wait for data to load and display
    }

    // Scene 3: Scroll to show AQI Details
    console.log("🎬 Scene 3: AQI Overview Card");
    await page.mouse.wheel(0, 200);
    await wait(2500);

    // Scene 4: Show Forecast Chart
    console.log("🎬 Scene 4: 24-Hour Forecast");
    await page.mouse.wheel(0, 300);
    await wait(3000);

    // Scene 5: Show Action Buttons
    console.log("🎬 Scene 5: Quick Actions");
    await page.mouse.wheel(0, 200);
    await wait(2500);

    // Hover over action buttons
    await page.hover('button:has-text("Get Action Plan")');
    await wait(800);
    await page.hover('button:has-text("Family Profile")');
    await wait(800);
    await page.hover('button:has-text("Chat with AirGuard")');
    await wait(800);

    // Scene 6: Show Info Section
    console.log("🎬 Scene 6: Features Overview");
    await page.mouse.wheel(0, 300);
    await wait(3000);

    // Scene 7: Scroll back to top
    console.log("🎬 Scene 7: Back to Top");
    await page.mouse.wheel(0, -1200);
    await wait(2000);

    // Scene 8: Final demo - show another city
    console.log("🎬 Scene 8: Final Demo (Lucknow)");
    await page.click('button:has-text("Lucknow")');
    await wait(4000);

    // Show the full page one more time
    await page.mouse.wheel(0, 400);
    await wait(2000);
    await page.mouse.wheel(0, -400);
    await wait(2000);

    console.log("\n✅ Recording complete!");
    await wait(2000);

  } catch (error) {
    console.error("❌ Error during recording:", error);
    throw error;
  } finally {
    // Close and save video
    console.log("\n💾 Saving video...");
    await context.close();
    await browser.close();

    // Find the video file
    await wait(2000); // Wait for file to be written
    const files = fs.readdirSync(videosDir);
    const videoFile = files.find((f) => f.endsWith(".webm"));

    if (videoFile) {
      const oldPath = path.join(videosDir, videoFile);
      const newPath = path.join(videosDir, "airguard-demo.webm");

      // Remove old file if exists
      if (fs.existsSync(newPath)) {
        fs.unlinkSync(newPath);
      }

      fs.renameSync(oldPath, newPath);

      console.log("\n🎉 Demo video saved successfully!");
      console.log(`📁 Location: ${newPath}`);
      console.log("\n📊 Video Stats:");
      const stats = fs.statSync(newPath);
      console.log(`   Size: ${(stats.size / 1024 / 1024).toFixed(2)} MB`);
      console.log(`   Format: WebM`);
      console.log(`   Resolution: 1920x1080`);
      console.log("\n✅ You can now share this video for your demo!");
    } else {
      console.log("\n⚠️  Video file not found. Files in directory:", files);
    }
  }
}

// Run the demo
recordDemo().catch((error) => {
  console.error("Failed to record demo:", error);
  process.exit(1);
});
