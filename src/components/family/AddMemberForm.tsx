/**
 * Add Member Subform Component
 * @module components/family/AddMemberForm
 */

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import type { FamilyMember } from "@/domain/types";

interface AddMemberFormProps {
  onAdd: (member: FamilyMember) => void;
  onCancel: () => void;
}

export function AddMemberForm({ onAdd, onCancel }: AddMemberFormProps) {
  const [name, setName] = useState("");
  const [age, setAge] = useState(30);
  const [vulnerability, setVulnerability] = useState<
    "LOW" | "MODERATE" | "HIGH" | "CRITICAL"
  >("LOW");
  const [hasRespiratory, setHasRespiratory] = useState(false);
  const [hasCardiac, setHasCardiac] = useState(false);
  const [hasAllergies, setHasAllergies] = useState(false);
  const [commuteMode, setCommuteMode] = useState<
    "SOLO_CAR" | "CARPOOL" | "METRO" | "BUS" | "BICYCLE" | "WALK"
  >("METRO");
  const [commuteDistanceKm, setCommuteDistanceKm] = useState(10);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    let ageCat: FamilyMember["ageCategory"] = "ADULT";
    if (age <= 1) ageCat = "INFANT";
    else if (age <= 3) ageCat = "TODDLER";
    else if (age <= 12) ageCat = "CHILD";
    else if (age <= 19) ageCat = "TEEN";
    else if (age >= 60) ageCat = "SENIOR";

    const newMember: FamilyMember = {
      id: crypto.randomUUID ? crypto.randomUUID() : `m-${Date.now()}`,
      name: name.trim(),
      age: Number(age),
      ageCategory: ageCat,
      healthVulnerability: vulnerability,
      hasRespiratory,
      hasCardiac,
      hasAllergies,
      activityLevel: "moderate",
      commuteMode,
      commuteDistanceKm: Number(commuteDistanceKm),
    };

    onAdd(newMember);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-4 rounded-xl border-2 border-dashed border-blue-300 bg-blue-50/30 space-y-3"
    >
      <h4 className="font-semibold text-sm text-blue-900">Add Family Member</h4>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div>
          <label className="block text-xs text-slate-600 mb-1">Name</label>
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Aarav"
            required
          />
        </div>
        <div>
          <label className="block text-xs text-slate-600 mb-1">Age</label>
          <Input
            type="number"
            min="0"
            max="110"
            value={age}
            onChange={(e) => setAge(Number(e.target.value))}
            required
          />
        </div>
        <div>
          <label className="block text-xs text-slate-600 mb-1">Vulnerability Tier</label>
          <select
            value={vulnerability}
            onChange={(e) =>
              setVulnerability(e.target.value as "LOW" | "MODERATE" | "HIGH" | "CRITICAL")
            }
            className="w-full h-10 px-3 rounded-lg border border-slate-300 bg-white text-sm"
          >
            <option value="LOW">Low</option>
            <option value="MODERATE">Moderate</option>
            <option value="HIGH">High</option>
            <option value="CRITICAL">Critical</option>
          </select>
        </div>
      </div>

      <div className="flex flex-wrap gap-4 pt-1">
        <label className="flex items-center gap-1.5 text-xs text-slate-700">
          <input
            type="checkbox"
            checked={hasRespiratory}
            onChange={(e) => setHasRespiratory(e.target.checked)}
          />
          Asthma / Respiratory Issue
        </label>
        <label className="flex items-center gap-1.5 text-xs text-slate-700">
          <input
            type="checkbox"
            checked={hasCardiac}
            onChange={(e) => setHasCardiac(e.target.checked)}
          />
          Heart / Cardiac Condition
        </label>
        <label className="flex items-center gap-1.5 text-xs text-slate-700">
          <input
            type="checkbox"
            checked={hasAllergies}
            onChange={(e) => setHasAllergies(e.target.checked)}
          />
          Dust / Smog Allergies
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
        <div>
          <label className="block text-xs text-slate-600 mb-1">Daily Commute Mode</label>
          <select
            value={commuteMode}
            onChange={(e) =>
              setCommuteMode(
                e.target.value as "SOLO_CAR" | "CARPOOL" | "METRO" | "BUS" | "BICYCLE" | "WALK"
              )
            }
            className="w-full h-10 px-3 rounded-lg border border-slate-300 bg-white text-sm"
          >
            <option value="METRO">Metro / Train</option>
            <option value="BUS">Bus / Public Transit</option>
            <option value="CARPOOL">Carpool / Shared Cab</option>
            <option value="SOLO_CAR">Solo Car / Taxi</option>
            <option value="BICYCLE">Bicycle</option>
            <option value="WALK">Walking</option>
          </select>
        </div>
        <div>
          <label className="block text-xs text-slate-600 mb-1">Commute Distance (km)</label>
          <Input
            type="number"
            min="0"
            max="100"
            value={commuteDistanceKm}
            onChange={(e) => setCommuteDistanceKm(Number(e.target.value))}
          />
        </div>
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" size="sm" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" size="sm" variant="primary">
          Save Member
        </Button>
      </div>
    </form>
  );
}
