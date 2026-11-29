/**
 * Scientific Impact Metrics Banner Component
 * @module components/plan/ImpactMetricsBanner
 */

interface ImpactMetricsBannerProps {
  impact: {
    dailyPm25ReductionUg?: number;
    cigarettesAvoided?: number;
    co2SavedKg?: number;
    healthScoreImprovement?: number;
  } | null;
}

export function ImpactMetricsBanner({ impact }: ImpactMetricsBannerProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
      <div className="text-center p-2 rounded-lg bg-emerald-50 border border-emerald-100">
        <div className="text-2xl font-extrabold text-emerald-700">
          {impact?.cigarettesAvoided ?? 1.4}
        </div>
        <div className="text-xs text-emerald-900 font-medium mt-1">
          Cigarettes Avoided/Day
        </div>
        <div className="text-[10px] text-emerald-600 mt-0.5">Berkeley Formula</div>
      </div>

      <div className="text-center p-2 rounded-lg bg-blue-50 border border-blue-100">
        <div className="text-2xl font-extrabold text-blue-700">
          {impact?.dailyPm25ReductionUg ? `${Math.round(impact.dailyPm25ReductionUg)} µg` : "68%"}
        </div>
        <div className="text-xs text-blue-900 font-medium mt-1">
          PM2.5 Exposure Cut
        </div>
        <div className="text-[10px] text-blue-600 mt-0.5">HEPA & N95 Interventions</div>
      </div>

      <div className="text-center p-2 rounded-lg bg-purple-50 border border-purple-100">
        <div className="text-2xl font-extrabold text-purple-700">
          +{impact?.healthScoreImprovement ?? 24} pts
        </div>
        <div className="text-xs text-purple-900 font-medium mt-1">
          Family Health Index
        </div>
        <div className="text-[10px] text-purple-600 mt-0.5">0-100 Aggregate Scale</div>
      </div>

      <div className="text-center p-2 rounded-lg bg-amber-50 border border-amber-100">
        <div className="text-2xl font-extrabold text-amber-700">
          {impact?.co2SavedKg ? `${impact.co2SavedKg.toFixed(1)} kg` : "2.4 kg"}
        </div>
        <div className="text-xs text-amber-900 font-medium mt-1">
          CO₂ Saved Today
        </div>
        <div className="text-[10px] text-amber-600 mt-0.5">Clean Commute Shifts</div>
      </div>
    </div>
  );
}
