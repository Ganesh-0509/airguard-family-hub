/**
 * Member List Component for Family Profile
 * @module components/family/MemberList
 */

import { Badge } from "@/components/ui/Badge";
import type { FamilyMember } from "@/domain/types";

interface MemberListProps {
  members: FamilyMember[];
  onRemove: (id: string) => void;
}

export function MemberList({ members, onRemove }: MemberListProps) {
  return (
    <div className="space-y-3">
      {members.map((member) => (
        <div
          key={member.id}
          className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200 bg-white hover:border-blue-200 transition-colors shadow-sm"
        >
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-slate-900">{member.name}</span>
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
            onClick={() => onRemove(member.id)}
            className="text-slate-400 hover:text-red-600 p-1.5 rounded-lg hover:bg-red-50 transition-colors"
            title="Remove member"
            aria-label={`Remove ${member.name}`}
          >
            🗑️
          </button>
        </div>
      ))}
    </div>
  );
}
