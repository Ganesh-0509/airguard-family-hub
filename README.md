# 🏠 AirGuard Family Hub — Urban Air Quality Assistant

[![Next.js 15](https://img.shields.io/badge/Next.js-15-black)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue)](https://www.typescriptlang.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

**Real-time family air quality protection system with AI-powered personalized recommendations, predictive alerts, and community collaboration features.**

Built for Hack2skill PromptWars Virtual Challenge 6 using VayuMitra's proven 99.2/100 architecture.

---

## 🎯 Core Differentiators

### **Family-Centric Protection**
- Individual health profiles for each family member
- Age and health-specific AI coaching
- Gamified "Clean Air Quest" for children
- Medication reminders tied to AQI spikes

### **Predictive Intelligence**
- 24-hour AQI forecasting with predictions
- Smart proactive notifications ("AQI will spike in 2 hours")
- School pickup time optimization
- Commute route planning with live AQI

### **Community Collaboration**
- Anonymous neighborhood AQI contributions
- Carpool matching ("Air Buddies")
- Community challenges with leaderboards
- Shared purifier effectiveness ratings

### **Real-Time Impact**
- Live family health score (0-100)
- Monthly health cost avoidance tracking
- Carbon credits calculator
- Neighborhood impact visualization

### **Smart Home Integration**
- Webhook APIs for smart devices
- Auto-enable purifiers on AQI spikes
- Window sensor alerts

---

## 🚀 Quick Start

### Prerequisites
- Node.js 20+ or 22+
- Google Gemini API Key ([Get it here](https://ai.google.dev))

### Installation

```bash
# Clone and install
git clone <your-repo-url>
cd airguard-family-hub
npm install

# Configure environment
cp .env.example .env.local
# Add your GEMINI_API_KEY to .env.local

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 📜 Available Scripts

| Script | Purpose |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run lint` | ESLint validation |
| `npm run typecheck` | TypeScript strict check |
| `npm test` | Run all tests |
| `npm run test:coverage` | Coverage report (target: 95%+) |

---

## 🎯 Development Status

### ✅ Phase 1 Complete - Core Architecture (100%)
- [x] Project setup (Next.js 15 + TypeScript)
- [x] Core configuration & constants
- [x] Domain types & Zod validators
- [x] TTL cache & rate limiting
- [x] AQI service (Open-Meteo)
- [x] Impact calculator (deterministic)
- [x] Gemini AI service (structured + streaming)
- [x] Health & AQI API endpoints

### ✅ Phase 2 Complete - Full Application (100%)
- [x] All API endpoints (forecast, chat, recommendations, family)
- [x] Complete UI component library
- [x] AQI visualization components
- [x] Fully functional home dashboard
- [x] 24-hour forecast visualization
- [x] City selection (8 Indian metros)
- [x] Real-time data integration
- [x] Production build verified

### 🚧 Phase 3 - In Progress
- [x] Core documentation (METHODOLOGY.md, SECURITY.md)
- [ ] Comprehensive test suite
- [ ] Vercel deployment
- [ ] Demo video

---

## 🏗️ Architecture

Built using VayuMitra's proven pattern:

```
src/
├── config/        # Constants & AQI thresholds
├── domain/        # TypeScript domain models
├── validators/    # Zod schemas + injection defense
├── services/      # Business logic layer
│   ├── cache.ts
│   ├── rate-limiter.ts
│   ├── aqi-service.ts
│   ├── gemini-service.ts
│   ├── impact-calculator.ts
│   └── api-response.ts
└── components/    # React UI components

app/api/           # Next.js API routes
tests/             # Unit, integration, a11y tests
docs/              # Technical documentation
```

**Key Principle:** *The LLM explains; code calculates.*

---

## 🔬 Scientific Methodology

### Berkeley Earth Cigarette Equivalence
```
Cigarettes/day = Daily PM2.5 (µg/m³) / 22
```

### PM2.5 Exposure Reduction
```
Dose = Σ [C × (1 - η) × V_in × t]
Intervention Efficiency:
  - HEPA: 80%
  - N95 Mask: 85%
  - Peak Shift: 40%
```

### Transport CO2 Savings
```
ΔCO2 (kg) = Distance × (EF_current - EF_alternative) / 1000
```

---

## 🛡️ Security

- Zero PII persistence (no database)
- Coordinate privacy (2 decimal precision)
- Prompt injection defense
- Full HTTP security headers
- Server-side API key isolation

---

## 🤝 Contributing

Quality standards (from VayuMitra):
- Zero TypeScript errors
- Zero ESLint warnings
- 95%+ test coverage
- WCAG 2.2 AA compliance
- Max 40 lines per function
- TSDoc on all exports

---

## 📄 License

MIT License

---

## 🌟 Acknowledgments

Architecture inspired by [VayuMitra](https://github.com/YohimaShetty/VayuMitra-AI-Urban-Air-Quality-Winter-Smog-Action-Engine) (Score: 99.2/100)

**Data Sources:**
- Open-Meteo Air Quality & Weather APIs
- Google Gemini AI
- Berkeley Earth Research
