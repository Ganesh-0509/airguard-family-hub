/**
 * Family Profile Modal Component
 * @module components/family/FamilyProfileModal
 */

"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { MemberList } from "./MemberList";
import { AddMemberForm } from "./AddMemberForm";
import type { FamilyProfile, FamilyMember } from "@/domain/types";

interface FamilyProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentProfile: FamilyProfile;
  onSaveProfile: (profile: FamilyProfile) => void;
}

export function FamilyProfileModal({
  isOpen,
  onClose,
  currentProfile,
  onSaveProfile,
}: FamilyProfileModalProps) {
  const [household, setHousehold] = useState<FamilyProfile>(currentProfile);
  const [showAddMember, setShowAddMember] = useState(false);

  if (!isOpen) return null;

  const handleAddMember = (member: FamilyMember) => {
    setHousehold({
      ...household,
      members: [...household.members, member],
    });
    setShowAddMember(false);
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
            aria-label="Close modal"
          >
            ×
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* Household details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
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
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Home Dwelling Type
              </label>
              <select
                value={household.dwellingType}
                onChange={(e) =>
                  setHousehold({
                    ...household,
                    dwellingType: e.target.value as "apartment" | "house" | "villa",
                  })
                }
                className="w-full h-10 px-3 rounded-lg border border-slate-300 bg-white text-sm"
              >
                <option value="apartment">Apartment / Flat</option>
                <option value="house">Independent House</option>
                <option value="villa">Gated Villa</option>
              </select>
            </div>
          </div>

          {/* Environmental Mitigations */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <h4 className="font-semibold text-sm text-slate-900">
              Home Air Quality Safeguards
            </h4>
            <div className="flex flex-wrap gap-4 pt-1">
              <label className="flex items-center gap-2 text-sm text-slate-700">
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
                HEPA Air Purifier Installed
              </label>
              <label className="flex items-center gap-2 text-sm text-slate-700">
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

            <MemberList
              members={household.members}
              onRemove={handleRemoveMember}
            />
          </div>

          {/* Add Member Subform */}
          {showAddMember && (
            <AddMemberForm
              onAdd={handleAddMember}
              onCancel={() => setShowAddMember(false)}
            />
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t bg-slate-50 flex items-center justify-end gap-3">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSave}>
            Save Changes
          </Button>
        </div>
      </div>
    </div>
  );
}
