/**
 * Routine Schedule Component for Action Plan
 * @module components/plan/RoutineSchedule
 */

import { Badge } from "@/components/ui/Badge";
import type { ActionPlan } from "@/domain/types";

interface RoutineScheduleProps {
  routines: ActionPlan["routines"];
}

export function RoutineSchedule({ routines }: RoutineScheduleProps) {
  return (
    <div>
      <h3 className="text-base font-bold text-slate-900 mb-3 flex items-center gap-2">
        <span>⏰</span> Scheduled Protection Routines
      </h3>
      <div className="space-y-3">
        {routines.map((routine, idx) => (
          <div
            key={idx}
            className="p-4 bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-3"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                  {routine.timeWindow}
                </span>
                <span className="font-semibold text-slate-900 text-sm">
                  {routine.activity}
                </span>
                <Badge
                  variant={
                    routine.priority === "critical"
                      ? "danger"
                      : routine.priority === "high"
                      ? "warning"
                      : "default"
                  }
                >
                  {routine.priority.toUpperCase()}
                </Badge>
              </div>
              <p className="text-sm text-slate-800 font-medium">
                {routine.recommendation}
              </p>
              <p className="text-xs text-slate-500">{routine.reasoning}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
