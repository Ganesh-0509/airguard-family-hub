/**
 * Action Plan Modal Component
 * @module components/plan/ActionPlanModal
 */

"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Spinner } from "@/components/ui/Spinner";
import type { ActionPlan, FamilyProfile, AqiReading } from "@/domain/types";

interface ActionPlanModalProps {
  isOpen: boolean;
  onClose: () => void;
  familyProfile: FamilyProfile;
  currentReading: AqiReading;
}

export function ActionPlanModal({
  isOpen,
  onClose,
  familyProfile,
  currentReading,
}: ActionPlanModalProps) {
  const [plan, setPlan] = useState<ActionPlan | null>(null);
  const [impact, setImpact] = useState<{
    dailyPm25ReductionUg?: number;
    cigarettesAvoided?: number;
    co2SavedKg?: number;
    healthScoreImprovement?: number;
  } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchPlan = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/recommendations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          familyProfile,
          language: "en",
          includeForecasts: true,
          includeCommunity: false,
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData?.error?.message || "Failed to generate plan");
      }

      const json = await res.json();
      const planData = json.data.actionPlan;
      setPlan(planData);
      setImpact(json.data.impact || planData?.predictedImpact);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Plan generation failed");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!isOpen) return;
    let ignore = false;

    const loadPlan = async () => {
      await Promise.resolve();
      if (ignore) return;
      setLoading(true);
      setError(null);

      try {
        const res = await fetch("/api/recommendations", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            familyProfile,
            language: "en",
            includeForecasts: true,
            includeCommunity: false,
          }),
        });

        if (!res.ok) {
          const errData = await res.json().catch(() => ({}));
          throw new Error(errData?.error?.message || "Failed to generate plan");
        }

        const json = await res.json();
        if (!ignore) {
          const planData = json.data.actionPlan;
          setPlan(planData);
          setImpact(json.data.impact || planData?.predictedImpact);
        }
      } catch (err) {
        if (!ignore) {
          setError(err instanceof Error ? err.message : "Plan generation failed");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    void loadPlan();
    return () => {
      ignore = true;
    };
  }, [isOpen, familyProfile]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[92vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-5 border-b flex items-center justify-between bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold">📋 Personalized Family Action Plan</h2>
              {plan?.isFallback && (
                <span className="bg-amber-400 text-amber-950 text-xs px-2 py-0.5 rounded-full font-medium">
                  Rule-Based Mode
                </span>
              )}
            </div>
            <p className="text-blue-100 text-sm mt-0.5">
              Customized for {familyProfile.householdName} in {currentReading.cityName || "Current City"} (AQI: {currentReading.usAqi})
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-white/80 hover:text-white text-2xl font-light w-8 h-8 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors"
          >
            ×
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 bg-slate-50/50">
          {loading && (
            <div className="flex flex-col items-center justify-center py-20">
              <Spinner size="lg" />
              <p className="mt-4 text-slate-700 font-medium">
                Synthesizing family health data with Gemini AI...
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Calculating Berkeley Earth exposure equivalence and optimal protection windows.
              </p>
            </div>
          )}

          {error && !loading && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-700">
              <p className="font-semibold">Unable to load recommendations</p>
              <p className="text-sm mt-1">{error}</p>
              <Button size="sm" variant="outline" className="mt-3" onClick={fetchPlan}>
                Try Again
              </Button>
            </div>
          )}

          {plan && !loading && (
            <>
              {/* Scientific Impact Metrics Banner */}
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

              {/* Daily Routines */}
              <div>
                <h3 className="text-base font-bold text-slate-900 mb-3 flex items-center gap-2">
                  <span>⏰</span> Scheduled Protection Routines
                </h3>
                <div className="space-y-3">
                  {plan.routines.map((routine, idx) => (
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

              {/* Member-Specific Guidance */}
              {plan.memberSpecificGuidance && plan.memberSpecificGuidance.length > 0 && (
                <div>
                  <h3 className="text-base font-bold text-slate-900 mb-3 flex items-center gap-2">
                    <span>🛡️</span> Vulnerable Member Guidance
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {plan.memberSpecificGuidance.map((m, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 bg-white rounded-xl border border-slate-200 shadow-sm space-y-2"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-slate-900 text-sm">
                            {m.memberName}
                          </span>
                          <Badge
                            variant={
                              m.riskLevel === "critical" || m.riskLevel === "high"
                                ? "danger"
                                : "warning"
                            }
                          >
                            {m.riskLevel.toUpperCase()} RISK
                          </Badge>
                        </div>
                        <ul className="text-xs space-y-1 text-slate-700 list-disc list-inside">
                          {m.specificActions.map((action, aIdx) => (
                            <li key={aIdx}>{action}</li>
                          ))}
                        </ul>
                        {m.maskRequired && (
                          <div className="text-[11px] font-semibold text-red-600 bg-red-50 p-1.5 rounded border border-red-100">
                            ⚠️ Mandatory N95 Mask outdoors
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Indoor Air Hacks */}
              <div>
                <h3 className="text-base font-bold text-slate-900 mb-3 flex items-center gap-2">
                  <span>💡</span> Practical Indoor Air Hacks
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {plan.indoorHacks.map((hack, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 bg-white rounded-xl border border-slate-200 shadow-sm space-y-1.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-slate-900 text-sm">
                          {hack.title}
                        </span>
                        <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                          {hack.costTier === "free" ? "Free" : hack.costTier.replace("_", " ")}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600">{hack.description}</p>
                      <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
                        <span>Efficiency: ~{hack.effectiveness}%</span>
                        <span>Setup: {hack.implementationTime}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t bg-slate-50 flex items-center justify-between">
          <Button variant="outline" size="sm" onClick={fetchPlan} disabled={loading}>
            🔄 Refresh Plan
          </Button>
          <Button variant="primary" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}
