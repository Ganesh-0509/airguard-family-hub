/**
 * Why AirGuard Card & Data Attribution
 * @module components/layout/WhyAirGuardCard
 */

interface WhyAirGuardCardProps {
  lastUpdated?: string;
}

export function WhyAirGuardCard({ lastUpdated }: WhyAirGuardCardProps) {
  return (
    <>
      <div className="bg-blue-50/70 border border-blue-100 rounded-2xl p-6 mt-8">
        <h3 className="font-bold text-blue-950 mb-2 flex items-center gap-2">
          <span>💡</span> Why AirGuard Family Hub?
        </h3>
        <p className="text-blue-900 text-sm leading-relaxed">
          Standard apps show one generic AQI number for millions of people. AirGuard
          personalizes environmental protection for each family member based on age,
          respiratory vulnerabilities, and activity schedules. All quantitative health
          metrics use deterministic Berkeley Earth cigarette equivalence math, while
          Google Gemini AI synthesizes actionable guidance.
        </p>
        <div className="grid md:grid-cols-3 gap-4 mt-5 text-sm">
          <div className="bg-white/80 p-3.5 rounded-xl border border-blue-100 shadow-xs">
            <div className="font-bold text-blue-950 flex items-center gap-1.5">
              <span>🎯</span> Family-Centric
            </div>
            <div className="text-blue-800 text-xs mt-1">
              Multi-member vulnerability profiles with tailored medication alerts.
            </div>
          </div>
          <div className="bg-white/80 p-3.5 rounded-xl border border-blue-100 shadow-xs">
            <div className="font-bold text-blue-950 flex items-center gap-1.5">
              <span>📊</span> Predictive Forecasting
            </div>
            <div className="text-blue-800 text-xs mt-1">
              24h hourly projections to schedule outdoor runs and school pickups.
            </div>
          </div>
          <div className="bg-white/80 p-3.5 rounded-xl border border-blue-100 shadow-xs">
            <div className="font-bold text-blue-950 flex items-center gap-1.5">
              <span>🔬</span> Scientific Grounding
            </div>
            <div className="text-blue-800 text-xs mt-1">
              Deterministic cigarette equivalence math with zero AI hallucinations.
            </div>
          </div>
        </div>
      </div>

      <footer className="text-center text-xs text-slate-500 pt-4 pb-8">
        <p>
          Air quality telemetry from Open-Meteo • Last updated:{" "}
          {lastUpdated ? new Date(lastUpdated).toLocaleTimeString() : "Just now"}
        </p>
        <p className="mt-1 font-medium text-slate-600">
          Built for Hack2skill PromptWars Challenge 6 • Benchmark Architecture: VayuMitra
        </p>
      </footer>
    </>
  );
}
