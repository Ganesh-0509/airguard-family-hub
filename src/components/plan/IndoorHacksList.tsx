/**
 * Indoor Air Quality Hacks List Component
 * @module components/plan/IndoorHacksList
 */

import type { ActionPlan } from "@/domain/types";

interface IndoorHacksListProps {
  hacks: ActionPlan["indoorHacks"];
}

export function IndoorHacksList({ hacks }: IndoorHacksListProps) {
  return (
    <div>
      <h3 className="text-base font-bold text-slate-900 mb-3 flex items-center gap-2">
        <span>💡</span> Budget & DIY Indoor Air Quality Hacks
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {hacks.map((hack, idx) => (
          <div
            key={idx}
            className="p-4 bg-white rounded-xl border border-slate-200 shadow-sm space-y-2"
          >
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-slate-900 text-sm">{hack.title}</h4>
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                {hack.costTier === "free" ? "FREE" : hack.costTier.replace("_", " < ₹")}
              </span>
            </div>
            <p className="text-xs text-slate-600">{hack.description}</p>
            {hack.materials && hack.materials.length > 0 && (
              <div className="text-[11px] text-slate-500">
                <span className="font-semibold text-slate-700">Items: </span>
                {hack.materials.join(", ")}
              </div>
            )}
            <div className="text-[11px] font-medium text-emerald-700 flex items-center gap-1">
              <span>✓</span> Reduces indoor PM2.5 by approx {hack.effectiveness}%
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
