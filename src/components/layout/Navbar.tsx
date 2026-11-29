/**
 * Navbar Component
 * @module components/layout/Navbar
 */

import { Button } from "@/components/ui/Button";
import type { FamilyProfile } from "@/domain/types";

interface NavbarProps {
  familyProfile: FamilyProfile;
  vulnerableCount: number;
  onOpenFamilyModal: () => void;
  onOpenChatModal: () => void;
}

export function Navbar({
  familyProfile,
  vulnerableCount,
  onOpenFamilyModal,
  onOpenChatModal,
}: NavbarProps) {
  return (
    <header className="bg-white/80 backdrop-blur-md shadow-sm border-b sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <span>🏠</span> AirGuard Family Hub
          </h1>
          <p className="text-xs text-slate-600 mt-0.5">
            Personalized air quality protection for Indian urban households
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onOpenFamilyModal}
            className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-blue-200 bg-blue-50/70 hover:bg-blue-100/80 text-blue-900 text-xs font-semibold transition-all shadow-sm"
            title="Click to view and edit family members"
          >
            <span>👨‍👩‍👧‍👦</span>
            <span>
              {familyProfile.householdName} ({familyProfile.members.length} members)
            </span>
            {vulnerableCount > 0 && (
              <span className="bg-red-500 text-white text-[10px] px-1.5 py-0.2 rounded-full font-bold">
                {vulnerableCount} vulnerable
              </span>
            )}
            <span className="text-blue-500 text-sm font-bold">✏️</span>
          </button>

          <Button
            variant="outline"
            size="sm"
            onClick={onOpenChatModal}
            className="flex items-center gap-1.5 text-xs font-semibold"
          >
            <span>💬</span> Ask AI
          </Button>
        </div>
      </div>
    </header>
  );
}
