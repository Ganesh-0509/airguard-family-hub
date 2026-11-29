/**
 * Action Plan Modal Component
 * @module components/plan/ActionPlanModal
 */

"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { Spinner } from "@/components/ui/Spinner";
import { ImpactMetricsBanner } from "./ImpactMetricsBanner";
import { RoutineSchedule } from "./RoutineSchedule";
import { IndoorHacksList } from "./IndoorHacksList";
import type { FamilyProfile, AqiReading, ActionPlan } from "@/domain/types";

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
            aria-label="Close action plan"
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
              <ImpactMetricsBanner impact={impact} />
              <RoutineSchedule routines={plan.routines} />
              <IndoorHacksList hacks={plan.indoorHacks} />
            </>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t bg-white flex items-center justify-between">
          <Button size="sm" variant="outline" onClick={fetchPlan} disabled={loading}>
            🔄 Regenerate Plan
          </Button>
          <Button variant="primary" onClick={onClose}>
            Done
          </Button>
        </div>
      </div>
    </div>
  );
}
