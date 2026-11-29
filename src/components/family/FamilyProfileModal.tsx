/**
 * Family Profile Modal Component
 * @module components/family/FamilyProfileModal
 */

"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import type { FamilyProfile, FamilyMember } from "@/domain/types";

interface FamilyProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: FamilyProfile;
  onSaveProfile: (updatedProfile: FamilyProfile) => void;
}

export function FamilyProfileModal({
  isOpen,
  onClose,
  profile,
  onSaveProfile,
}: FamilyProfileModalProps) {
  const [household, setHousehold] = useState<FamilyProfile>(profile);
  const [showAddMember, setShowAddMember] = useState(false);

  // New member form state
  const [newName, setNewName] = useState("");
  const [newAge, setNewAge] = useState(30);
  const [newVulnerability, setNewVulnerability] = useState<
    "LOW" | "MODERATE" | "HIGH" | "CRITICAL"
  >("LOW");
  const [hasRespiratory, setHasRespiratory] = useState(false);
  const [hasCardiac, setHasCardiac] = useState(false);
  const [hasAllergies, setHasAllergies] = useState(false);
  const [commuteMode, setCommuteMode] = useState<
    "SOLO_CAR" | "CARPOOL" | "METRO" | "BUS" | "BICYCLE" | "WALK"
  >("METRO");
  const [commuteDistanceKm, setCommuteDistanceKm] = useState(10);

  if (!isOpen) return null;

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;

    let ageCat: FamilyMember["ageCategory"] = "ADULT";
    if (newAge <= 1) ageCat = "INFANT";
    else if (newAge <= 3) ageCat = "TODDLER";
    else if (newAge <= 12) ageCat = "CHILD";
    else if (newAge <= 19) ageCat = "TEEN";
    else if (newAge >= 60) ageCat = "SENIOR";

    const newMember: FamilyMember = {
      id: crypto.randomUUID ? crypto.randomUUID() : `m-${Date.now()}`,
      name: newName.trim(),
      age: Number(newAge),
      ageCategory: ageCat,
      healthVulnerability: newVulnerability,
      hasRespiratory,
      hasCardiac,
      hasAllergies,
      activityLevel: "moderate",
      commuteMode,
      commuteDistanceKm: Number(commuteDistanceKm),
    };

    const updated = {
      ...household,
      members: [...household.members, newMember],
    };

    setHousehold(updated);
    setShowAddMember(false);
    // Reset form
    setNewName("");
    setNewAge(30);
    setNewVulnerability("LOW");
    setHasRespiratory(false);
    setHasCardiac(false);
    setHasAllergies(false);
    setCommuteMode("METRO");
    setCommuteDistanceKm(10);
  };

  const handleRemoveMember = (id: string) => {
    if (household.members.length <= 1) {
      alert("At least one family member is required.");
      return;
    }
    setHousehold({
      ...household,
      members: household.members.filter((m) => m.id !== id),
    });
  };

  const handleSave = () => {
    onSaveProfile(household);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-5 border-b flex items-center justify-between bg-slate-50">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              👨‍👩‍👧‍👦 Family Health Profile
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Customize members & home conditions to receive personalized AQI protection.
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 text-2xl font-light w-8 h-8 rounded-full flex items-center justify-center hover:bg-slate-200 transition-colors"
          >
            ×
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* Household Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-blue-50/50 rounded-xl border border-blue-100">
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                Household Name
              </label>
              <Input
                value={household.householdName}
                onChange={(e) =>
                  setHousehold({ ...household, householdName: e.target.value })
                }
                placeholder="e.g. Sharma Family"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                Dwelling Type
              </label>
              <select
                value={household.dwellingType}
                onChange={(e) =>
                  setHousehold({
                    ...household,
                    dwellingType: e.target.value as "apartment" | "house" | "villa",
                  })
                }
                className="w-full h-10 px-3 rounded-lg border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="apartment">Apartment</option>
                <option value="house">Independent House</option>
                <option value="villa">Villa</option>
              </select>
            </div>

            {/* Toggles */}
            <div className="flex items-center gap-6 pt-2 md:col-span-2">
              <label className="flex items-center gap-2 cursor-pointer text-sm font-medium text-slate-700">
                <input
                  type="checkbox"
                  checked={household.hasAirPurifier}
                  onChange={(e) =>
                    setHousehold({
                      ...household,
                      hasAirPurifier: e.target.checked,
                    })
                  }
                  className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                />
                Has Air Purifier
              </label>
              <label className="flex items-center gap-2 cursor-pointer text-sm font-medium text-slate-700">
                <input
                  type="checkbox"
                  checked={household.hasIndoorPlants}
                  onChange={(e) =>
                    setHousehold({
                      ...household,
                      hasIndoorPlants: e.target.checked,
                    })
                  }
                  className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                />
                Indoor Air Plants
              </label>
            </div>
          </div>

          {/* Members List */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-slate-900">
                Household Members ({household.members.length})
              </h3>
              {!showAddMember && (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setShowAddMember(true)}
                >
                  + Add Member
                </Button>
              )}
            </div>

            <div className="space-y-3">
              {household.members.map((member) => (
                <div
                  key={member.id}
                  className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200 bg-white hover:border-blue-200 transition-colors shadow-sm"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-slate-900">
                        {member.name}
                      </span>
                      <span className="text-xs text-slate-500">
                        ({member.age} yrs • {member.ageCategory})
                      </span>
                      <Badge
                        variant={
                          member.healthVulnerability === "CRITICAL"
                            ? "danger"
                            : member.healthVulnerability === "HIGH"
                            ? "warning"
                            : "default"
                        }
                      >
                        {member.healthVulnerability} RISK
                      </Badge>
                    </div>

                    <div className="flex flex-wrap gap-1.5 text-xs text-slate-600">
                      {member.hasRespiratory && (
                        <span className="bg-red-50 text-red-700 px-2 py-0.5 rounded-md border border-red-200 font-medium">
                          Asthma / Respiratory
                        </span>
                      )}
                      {member.hasCardiac && (
                        <span className="bg-rose-50 text-rose-700 px-2 py-0.5 rounded-md border border-rose-200 font-medium">
                          Cardiac Sensitivity
                        </span>
                      )}
                      {member.hasAllergies && (
                        <span className="bg-amber-50 text-amber-700 px-2 py-0.5 rounded-md border border-amber-200 font-medium">
                          Allergies
                        </span>
                      )}
                      <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md">
                        Commute: {member.commuteMode} ({member.commuteDistanceKm}km)
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleRemoveMember(member.id)}
                    className="text-slate-400 hover:text-red-600 p-1.5 rounded-lg hover:bg-red-50 transition-colors"
                    title="Remove member"
                  >
                    🗑️
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Add Member Subform */}
          {showAddMember && (
            <form
              onSubmit={handleAddMember}
              className="p-4 rounded-xl border-2 border-dashed border-blue-300 bg-blue-50/30 space-y-3"
            >
              <h4 className="font-semibold text-sm text-blue-900">
                Add Family Member
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs text-slate-600 mb-1">
                    Name
                  </label>
                  <Input
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="e.g. Aarav"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-600 mb-1">
                    Age
                  </label>
                  <Input
                    type="number"
                    min="0"
                    max="110"
                    value={newAge}
                    onChange={(e) => setNewAge(Number(e.target.value))}
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-600 mb-1">
                    Vulnerability Tier
                  </label>
                  <select
                    value={newVulnerability}
                    onChange={(e) =>
                      setNewVulnerability(
                        e.target.value as "LOW" | "MODERATE" | "HIGH" | "CRITICAL"
                      )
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

              {/* Conditions */}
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

              {/* Commute settings */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="block text-xs text-slate-600 mb-1">
                    Daily Commute Mode
                  </label>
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
                  <label className="block text-xs text-slate-600 mb-1">
                    Commute Distance (km)
                  </label>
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
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => setShowAddMember(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" size="sm" variant="primary">
                  Save Member
                </Button>
              </div>
            </form>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t bg-slate-50 flex items-center justify-between">
          <span className="text-xs text-slate-500">
            Zero PII storage • Profiles exist locally in session state only.
          </span>
          <div className="flex gap-2">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleSave}>
              Apply & Save Profile
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
