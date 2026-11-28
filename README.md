# 🏠 AirGuard Family Hub — Urban Air Quality Assistant

[![Next.js 15](https://img.shields.io/badge/Next.js-15-black?style=flat&logo=next.js)](https://nextjs.org)
[![React 19](https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react)](https://react.dev)
[![TypeScript 5.7](https://img.shields.io/badge/TypeScript-5.7-blue?style=flat&logo=typescript)](https://www.typescriptlang.org)
[![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC?style=flat&logo=tailwind-css)](https://tailwindcss.com)
[![Google Gemini](https://img.shields.io/badge/AI-Gemini%20Flash--8B-4285F4?style=flat&logo=google)](https://ai.google.dev)
[![WCAG 2.2 AA](https://img.shields.io/badge/Accessibility-WCAG%202.2%20AA-success)](https://www.w3.org/WAI/standards-guidelines/wcag/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

> **Real-time family air quality protection system with AI-powered personalized recommendations, 24-hour predictive forecasts, temperature inversion detection, and scientific impact analysis.**

Built for **Hack2skill PromptWars Virtual Challenge 6** based on the 99.2/100 benchmark architecture of VayuMitra.

---

## 🔗 Quick Links

* 💻 **Public GitHub Repository**: [https://github.com/Ganesh-0509/airguard-family-hub](https://github.com/Ganesh-0509/airguard-family-hub)
* 🎬 **Demo Video Submission**: [Google Drive Video Link](https://drive.google.com/file/d/18WrMcyHBm0duvaVt-jtjKGTeNTCmFv93/view?usp=sharing)
* 🌐 **Live Deployed Application**: [https://airguard-family-hub.vercel.app](https://airguard-family-hub.vercel.app)

---

## 📑 Table of Contents

- [Overview](#-overview)
- [The Problem We Solve](#-the-problem-we-solve)
- [Key Innovations & Features](#-key-innovations--features)
  - [1. Family-Centric Multi-Member Protection](#1-family-centric-multi-member-protection)
  - [2. 24-Hour Predictive Forecasting](#2-24-hour-predictive-forecasting)
  - [3. Meteorological Temperature Inversion Detection](#3-meteorological-temperature-inversion-detection)
  - [4. AI-Powered Personalization & Streaming Chat](#4-ai-powered-personalization--streaming-chat)
  - [5. Deterministic High-Availability Fallback](#5-deterministic-high-availability-fallback)
- [System Architecture](#-system-architecture)
  - [Architecture Diagram](#architecture-diagram)
  - [Core Design Principle: Code Calculates, LLM Explains](#core-design-principle)
  - [Project Directory Structure](#project-directory-structure)
- [Scientific Methodology & Formulas](#-scientific-methodology--formulas)
  - [1. Berkeley Earth Cigarette Equivalence](#1-berkeley-earth-cigarette-equivalence)
  - [2. PM2.5 Inhalation Dose & Intervention Efficiencies](#2-pm25-inhalation-dose--intervention-efficiencies)
  - [3. Transport Modal Shift & CO₂ Calculations](#3-transport-modal-shift--co-calculations)
- [API Reference](#-api-reference)
- [Security & Privacy Defense](#-security--privacy-defense)
- [Accessibility & UI Standards (WCAG 2.2 AA)](#-accessibility--ui-standards-wcag-22-aa)
- [Getting Started & Installation](#-getting-started--installation)
  - [Prerequisites](#prerequisites)
  - [Installation Steps](#installation-steps)
  - [Environment Variables](#environment-variables)
- [Scripts & Quality Metrics](#-scripts--quality-metrics)
- [Hackathon Submission Answers](#-hackathon-submission-answers)
- [License & Acknowledgments](#-license--acknowledgments)

---

## 🌟 Overview

Urban air pollution—especially seasonal smog in metropolitan areas like Delhi-NCR, Mumbai, and Kolkata—poses severe, differentiated health risks. Most commercial air quality apps display a single city-wide number and generic advice ("wear a mask"). 

**AirGuard Family Hub** bridges this gap by shifting the unit of care from the city to the **family household**. It synthesizes live atmospheric sensor telemetry, 24-hour predictive data, and family member vulnerability profiles through Google Gemini AI to deliver actionable, preventative, and timely health interventions.

---

## ⚠️ The Problem We Solve

1. **One-Size-Fits-All Inadequacy**: Children breathe 50% more air per kilogram of body weight than adults; elderly family members and individuals with asthma suffer acute airway inflammation at lower AQI thresholds. Generic apps fail to tailor guidance.
2. **Reactive Rather Than Proactive**: Most apps report historical or current averages. By the time a parent notices hazardous air, school commutes or outdoor sports have already taken place.
3. **The "Silent Trap" of Temperature Inversions**: During North Indian winters, cool air trapped beneath a warm air lid prevents vertical dispersion, concentrating pollutants near ground level. Most tools ignore this critical meteorological phenomenon.
4. **AI Hallucinations in Health Math**: Relying directly on LLMs to perform health arithmetic causes hallucinations and erratic medical claims.

---

## 🚀 Key Innovations & Features

### 1. Family-Centric Multi-Member Protection
* Configure tailored profiles for every family member (name, age category, pre-existing respiratory or cardiac conditions).
* Individual risk scoring and priority medication/inhaler reminders triggered during sudden AQI surges.
* Tailored indoor/outdoor guidance (e.g., safe ventilation hours, school pickup windows, masking advice).

### 2. 24-Hour Predictive Forecasting
* Real-time hourly AQI and PM2.5 projections for the next 24 hours.
* Algorithmic identification of **Peak Pollution Windows** (avoid outdoor activities) vs. **Safe Activity Windows** (optimal times for outdoor runs or ventilation).
* Covers 8 major Indian metros: **Delhi, Mumbai, Bengaluru, Chennai, Kolkata, Hyderabad, Pune, and Lucknow**.

### 3. Meteorological Temperature Inversion Detection
* Analyzes boundary layer temperature gradients and surface conditions via Open-Meteo telemetry.
* Surfaces prominent warning banners when temperature inversion conditions trap dangerous particulate matter at ground level.

### 4. AI-Powered Personalization & Streaming Chat
* **Google Gemini 1.5 Flash-8B**: Delivers sub-second, highly structured daily routines, low-emission commute alternatives, and indoor air purification strategies via `/api/recommendations`.
* **Streaming Conversational Assistant**: Interactive chat interface powered by Server-Sent Events (SSE) via `/api/chat` for immediate, low-latency parent inquiries.

### 5. Deterministic High-Availability Fallback
* Implements a 100% reliable rule-based fallback system (`src/services/fallback-plan.ts`).
* If Gemini API quotas are exhausted or external networks fail, the application seamlessly serves validated, medically safe recommendations with **zero disruption**.

---

## 🏗️ System Architecture

### Architecture Diagram

```mermaid
flowchart TD
    subgraph Client ["Client Layer (Next.js 15 + React 19)"]
        UI["High-Contrast WCAG 2.2 AA Dashboard"]
        FamilyState["Local React State (Zero PII Storage)"]
        UI -->|User Queries & Metro Select| FamilyState
    end

    subgraph Server ["Next.js Server-Side API Engine"]
        API_AQI["/api/aqi (Open-Meteo Integration)"]
        API_Forecast["/api/forecast (24h Trend)"]
        API_Rec["/api/recommendations (Structured JSON)"]
        API_Chat["/api/chat (SSE Streaming Assistant)"]
        
        Cache["In-Memory TTL Cache (10 min)"]
        RateLimit["Sliding Window Rate Limiter"]
        Security["XML Prompt Defense & Sanitizer"]
        Calc["Deterministic Impact Calculator"]
        Fallback["Deterministic Rule Engine"]
    end

    subgraph ExternalServices ["External Telemetry & AI Services"]
        OpenMeteo["Open-Meteo Air Quality & Weather API"]
        GeminiAPI["Google Gemini 1.5 Flash-8B"]
    end

    FamilyState -->|Request| Server
    API_AQI --> Cache
    Cache --> OpenMeteo
    API_Rec --> Security
    Security --> GeminiAPI
    GeminiAPI -.->|Quota Limit or Failure| Fallback
    API_Rec --> Calc
    API_Forecast --> Calc
```

### Core Design Principle

> **"The LLM Explains; Code Calculates."**  
> All mathematical formulations (cigarette equivalence, exposure reductions, inhalation volumes, carbon savings) are computed strictly by deterministic TypeScript functions. The AI generates synthesized, compassionate prose around verified facts—never hallucinating numbers.

### Project Directory Structure

```text
airguard-family-hub/
├── app/                              # Next.js App Router
│   ├── page.tsx                      # Unified family air quality dashboard
│   ├── layout.tsx                    # Root layout with metadata & fonts
│   ├── globals.css                   # Tailwind v4 styles & high-contrast tokens
│   └── api/                          # Server-side API routes
│       ├── aqi/route.ts              # Current AQI & meteorological data
│       ├── forecast/route.ts         # 24h predictive hourly forecast
│       ├── chat/route.ts             # Gemini SSE streaming chat
│       ├── recommendations/route.ts  # Structured JSON action plans
│       ├── family/route.ts           # Family profile validation & guidance
│       └── health/route.ts           # Service health & uptime probe
│
├── src/
│   ├── config/constants.ts           # Metro coordinates, AQI standards, thresholds
│   ├── domain/types.ts               # Core TypeScript domain models
│   ├── validators/schemas.ts         # Zod schemas & prompt injection sanitizers
│   ├── services/
│   │   ├── aqi-service.ts            # Open-Meteo integration & inversion analysis
│   │   ├── gemini-service.ts         # Google Gemini integration (JSON + streaming)
│   │   ├── impact-calculator.ts      # Scientific exposure & cigarette equivalence
│   │   ├── cache.ts                  # In-memory TTL caching with coordinate quantization
│   │   ├── rate-limiter.ts           # Sliding-window rate limiter
│   │   └── api-response.ts           # Standardized API wrappers
│   └── components/
│       ├── aqi/                      # AqiOverview, ForecastChart, HazardousBanner
│       └── ui/                       # Accessible Button, Card, Badge, Alert, Input, Spinner
│
├── docs/                             # Technical & scientific documentation
│   ├── METHODOLOGY.md                # Mathematical formulas & peer-reviewed sources
│   └── SECURITY.md                   # Threat models, sanitization & defense-in-depth
├── tests/                            # Test suites (unit, integration, a11y)
└── demo-videos/                      # Demo video recordings & upload helpers
```

---

## 🔬 Scientific Methodology & Formulas

### 1. Berkeley Earth Cigarette Equivalence
Based on peer-reviewed epidemiological research (*Muller & Muller, 2015; Berkeley Earth*), inhaling 22 µg/m³ of PM2.5 over 24 hours produces systemic inflammatory and oxidative stress biomarkers equivalent to smoking one conventional cigarette:

$$\text{Cigarettes/day} = \frac{\text{Daily PM}_{2.5} \text{ Exposure } (\mu\text{g/m}^3)}{22}$$

*Implementation*: Located in `src/services/impact-calculator.ts` (`pm25ToCigarettes()`).

### 2. PM2.5 Inhalation Dose & Intervention Efficiencies
Quantifies the actual particulate mass inhaled based on activity level breathing rates and protective interventions:

$$\text{Dose } (\mu\text{g}) = \sum \Big[ C \times (1 - \eta) \times V_{\text{in}} \times t \Big]$$

Where:
* $C$ = Ambient PM2.5 concentration ($\mu\text{g/m}^3$)
* $\eta$ = Intervention filter efficiency factor:
  * **True HEPA Purifier**: $80\%$ ($\eta = 0.80$)
  * **Fitted N95 Respirator**: $85\%$ ($\eta = 0.85$)
  * **Peak Exposure Hour Shift**: $40\%$ ($\eta = 0.40$)
  * **Wet Mopping / Dust Suppression**: $20\%$ ($\eta = 0.20$)
* $V_{\text{in}}$ = Volumetric inhalation rate:
  * Resting: $0.5 \text{ m}^3/\text{h}$ | Light Activity: $0.8 \text{ m}^3/\text{h}$
  * Moderate Activity: $1.2 \text{ m}^3/\text{h}$ | Strenuous Exercise: $2.5 \text{ m}^3/\text{h}$
* $t$ = Exposure duration in hours

### 3. Transport Modal Shift & CO₂ Calculations
Computes avoided carbon emissions when switching from solo fossil vehicles to clean alternatives (CPCB & India GHG Programme factors):

$$\Delta\text{CO}_2 \text{ (kg)} = \frac{\text{Distance (km)} \times (\text{EF}_{\text{current}} - \text{EF}_{\text{alternative}})}{1000}$$

* Emission Factors ($g\text{ CO}_2/\text{passenger-km}$):
  * Solo Petrol Car: $160$
  * Solo Two-Wheeler: $55$
  * Carpool ($3$ occupants): $53$
  * Electric Metro: $18$
  * Electric Bus: $25$
  * Bicycle / Walking: $0$

---

## 📡 API Reference

| Endpoint | Method | Description |
|---|---|---|
| `/api/aqi` | `GET` | Fetches live AQI, PM2.5, PM10, temperature, and inversion flags for a city or coordinates. |
| `/api/forecast` | `GET` | Returns 24-hour hourly AQI forecast with peak and safe activity windows. |
| `/api/recommendations` | `POST` | Generates structured JSON routines and precautions based on family members and AQI. |
| `/api/chat` | `POST` | Real-time SSE streaming conversational assistant for family air health guidance. |
| `/api/family` | `POST` | Validates family roster and computes combined household risk tier. |
| `/api/health` | `GET` | Health check endpoint returning system status and uptime. |

---

## 🛡️ Security & Privacy Defense

* **Zero PII Persistence**: No accounts, passwords, or databases. Family profiles remain in client memory only and vanish on tab closure.
* **Coordinate Privacy Quantization**: Lat/Lon coordinates are quantized to 2 decimal places (~1.1 km resolution) before cache key generation or external API querying, preventing private home geolocation leaks.
* **Server-Side API Key Isolation**: `GEMINI_API_KEY` is loaded strictly within server-side API routes and is never leaked into client JavaScript bundles.
* **Prompt Injection Defense**: All user messages to Gemini are stripped of control tokens, wrapped in XML boundary tags (`<user_message>...</user_message>`), and protected with explicit system role fences.
* **Strict HTTP Headers**: Configured with `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, and strict CSP policies.

---

## ♿ Accessibility & UI Standards (WCAG 2.2 AA)

* **Contrast Ratios**: Exceeds WCAG 2.2 AA standards (minimum 4.5:1 for normal text, 7:1 for headers) across all AQI status indicators.
* **Color Blindness Adaptations**: Every AQI indicator pairs color coding with distinct text labels and iconography—never relying solely on color to convey risk.
* **Full Keyboard Operability**: Complete focus management, ARIA landmarks, and keyboard navigable controls tested via `vitest-axe` and `axe-core`.

---

## 💻 Getting Started & Installation

### Prerequisites
* **Node.js**: `v20.x` or `v22.x`
* **npm**: `v10.x` or higher
* **Google Gemini API Key**: [Get a Gemini API Key](https://ai.google.dev)

### Installation Steps

```bash
# 1. Clone the repository
git clone https://github.com/Ganesh-0509/airguard-family-hub.git
cd airguard-family-hub

# 2. Install dependencies
npm install

# 3. Configure environment variables
cp .env.example .env.local
```

### Environment Variables

Open `.env.local` and add your Google Gemini API key:

```env
# Google Gemini API Key (Required for AI recommendations & chat)
GEMINI_API_KEY=your_actual_gemini_api_key_here

# Optional: Environment flag
NODE_ENV=development
```

### Running the Application

```bash
# Start development server
npm run dev

# Open http://localhost:3000 in your browser
```

---

## 📊 Scripts & Quality Metrics

| Command | Action |
|---|---|
| `npm run dev` | Starts local Next.js development server at `localhost:3000` |
| `npm run build` | Compiles production-ready build with full type validation |
| `npm run typecheck` | Executes TypeScript strict check (`tsc --noEmit`) |
| `npm run lint` | Runs ESLint validation across all code |
| `npm test` | Runs the Vitest test suite |
| `npm run test:coverage` | Generates detailed test coverage reports |
| `npm run record-demo` | Automated Playwright script to record a walkthrough video |

**Quality Guarantee**:
- ✅ **0** TypeScript errors (`tsc --noEmit`)
- ✅ **0** ESLint warnings
- ✅ **100%** WCAG 2.2 AA compliant contrast checks

---

## 📝 Hackathon Submission Answers

For easy reference during the Hack2skill Challenge 6 review:

* **Repository**: [https://github.com/Ganesh-0509/airguard-family-hub](https://github.com/Ganesh-0509/airguard-family-hub)
* **Demo Video**: [https://drive.google.com/file/d/18WrMcyHBm0duvaVt-jtjKGTeNTCmFv93/view?usp=sharing](https://drive.google.com/file/d/18WrMcyHBm0duvaVt-jtjKGTeNTCmFv93/view?usp=sharing)
* **Full Copyable Form Fields**: See [`SUBMISSION_FORM_ANSWERS.md`](SUBMISSION_FORM_ANSWERS.md) and [`COPY_FOR_SUBMISSION.txt`](COPY_FOR_SUBMISSION.txt).

---

## 📄 License & Acknowledgments

* **License**: Released under the [MIT License](LICENSE).
* **Architectural Benchmark**: Inspired by [VayuMitra](https://github.com/YohimaShetty/VayuMitra-AI-Urban-Air-Quality-Winter-Smog-Action-Engine) (Score: 99.2/100).
* **Data Sources**:
  * [Open-Meteo Air Quality & Weather API](https://open-meteo.com)
  * [Google Gemini AI](https://ai.google.dev)
  * [Berkeley Earth Air Quality Research](https://berkeleyearth.org)
