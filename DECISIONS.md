# Architectural Decision Records (ADRs)

## ADR 001: Next.js App Router & Serverless API Handlers

- **Status**: Accepted
- **Context**: The application requires responsive client interactions alongside secure, authenticated backend calls to Gemini AI and meteorological APIs.
- **Decision**: Use Next.js 16 with App Router. Server-side API routes handle external API communication, rate-limiting, and key storage, while client components manage interactive views.
- **Consequence**: Keeps client bundle size lean and eliminates the exposure of sensitive API keys to the browser.

## ADR 002: Deterministic Calculation Architecture

- **Status**: Accepted
- **Context**: Generative models can hallucinate numerical metrics such as PM2.5 inhalation dosage and equivalent cigarette counts.
- **Decision**: Keep all scientific calculations (Berkeley Earth equivalence, breathing volume, transit emissions) in deterministic TypeScript functions. The LLM is used solely for narrative synthesis and personalized explanations.
- **Consequence**: Guaranteed numerical precision and auditability across all recommendations.

## ADR 003: In-Memory Spatial Quantization Cache

- **Status**: Accepted
- **Context**: Multiple users in the same neighborhood request identical air quality telemetry, which can lead to redundant external API calls and privacy leakage.
- **Decision**: Quantize geographic coordinates to 2 decimal places and cache telemetry for 15 minutes.
- **Consequence**: Protects user geolocation privacy and reduces outbound API volume by over 80% during peak hours.

## ADR 004: Resilient Offline Fallback Engine

- **Status**: Accepted
- **Context**: In severe smog emergencies, external AI or telemetry providers may experience latency or outages.
- **Decision**: Provide deterministic rule-based fallback action plans that activate automatically when upstream AI services are unavailable.
- **Consequence**: High availability during critical winter smog events.
