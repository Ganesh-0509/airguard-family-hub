/**
 * Quick Actions Bar Component
 * @module components/layout/QuickActionsBar
 */

import { Button } from "@/components/ui/Button";

interface QuickActionsBarProps {
  onOpenPlan: () => void;
  onOpenFamily: () => void;
  onOpenChat: () => void;
}

export function QuickActionsBar({
  onOpenPlan,
  onOpenFamily,
  onOpenChat,
}: QuickActionsBarProps) {
  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm mt-6">
      <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
        Family Protection Tools & AI Consultation
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Button
          variant="primary"
          className="w-full py-3 flex items-center justify-center gap-2 text-sm font-bold shadow-md hover:shadow-lg transition-all"
          onClick={onOpenPlan}
        >
          <span>📋</span> Get Action Plan
        </Button>
        <Button
          variant="outline"
          className="w-full py-3 flex items-center justify-center gap-2 text-sm font-semibold border-slate-300 hover:border-blue-400 hover:bg-blue-50 transition-all"
          onClick={onOpenFamily}
        >
          <span>👨‍👩‍👧‍👦</span> Manage Family Profile
        </Button>
        <Button
          variant="outline"
          className="w-full py-3 flex items-center justify-center gap-2 text-sm font-semibold border-slate-300 hover:border-purple-400 hover:bg-purple-50 transition-all"
          onClick={onOpenChat}
        >
          <span>💬</span> Chat with AirGuard AI
        </Button>
      </div>
    </div>
  );
}
