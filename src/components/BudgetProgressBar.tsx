import React from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

interface BudgetProgressBarProps {
  budget: number | null;
  budgetLabel: string;
  selectedTotal: number;
  itemCount: number;
  className?: string;
}

export default function BudgetProgressBar({
  budget,
  budgetLabel,
  selectedTotal,
  itemCount,
  className = '',
}: BudgetProgressBarProps) {
  const isBudgetSet = budget !== null && budget > 0;
  const remaining = isBudgetSet ? budget - selectedTotal : null;
  const isOver = remaining !== null && remaining < 0;
  
  // Percentage calculated for progress bar (capped at 100 for width, but signaled with color if over)
  const percentUsed = isBudgetSet ? Math.min(100, Math.round((selectedTotal / budget) * 100)) : (selectedTotal > 0 ? 50 : 0);

  // Status message
  let statusColor = 'text-[#58D68D]';
  let barGradient = 'from-[#58D68D] via-[#F5B041] to-[#C4622D]';

  if (isOver) {
    statusColor = 'text-[#E74C3C]';
    barGradient = 'from-[#E74C3C] to-[#C0392B]';
  } else if (percentUsed >= 85) {
    statusColor = 'text-[#F5B041]';
  }

  return (
    <div className={`bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 sm:p-5 text-[#F7F3EE] shadow-lg transition-all ${className}`}>
      {/* Top metrics row */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3 text-xs sm:text-sm">
        
        {/* Budget target */}
        <div className="flex items-center gap-1.5">
          <span className="text-[#F7F3EE]/70 font-medium">Budget:</span>
          <span className="font-serif font-bold text-base sm:text-lg text-white">
            {isBudgetSet ? `${budget.toLocaleString()} ETB` : budgetLabel || 'Custom'}
          </span>
        </div>

        {/* Amount selected & item count */}
        <div className="flex items-center gap-1.5">
          <span className="text-[#F7F3EE]/70 font-medium">Selected:</span>
          <span className="font-serif font-bold text-base sm:text-lg text-[#F8D580]">
            {selectedTotal.toLocaleString()} ETB
          </span>
          <span className="text-xs text-[#F7F3EE]/60 bg-white/10 px-2 py-0.5 rounded-full ml-1 font-sans">
            {itemCount} {itemCount === 1 ? 'item' : 'items'}
          </span>
        </div>

        {/* Budget remaining */}
        <div className="flex items-center gap-1.5">
          <span className="text-[#F7F3EE]/70 font-medium">
            {isOver ? 'Exceeded by:' : 'Remaining:'}
          </span>
          <span className={`font-serif font-bold text-base sm:text-lg ${statusColor}`}>
            {remaining !== null ? `${Math.abs(remaining).toLocaleString()} ETB` : 'Flexible'}
          </span>
        </div>

      </div>

      {/* Progress Track */}
      <div className="w-full h-3 bg-black/25 rounded-full overflow-hidden relative p-0.5">
        <div
          className={`h-full rounded-full transition-all duration-500 ease-out bg-gradient-to-r ${barGradient}`}
          style={{ width: `${percentUsed}%` }}
        />
      </div>

      {/* Helper caption */}
      <div className="flex justify-between items-center mt-2 text-[11px] text-[#F7F3EE]/70 font-sans">
        <div className="flex items-center gap-1">
          {isOver ? (
            <span className="text-[#E74C3C] flex items-center gap-1 font-semibold">
              <AlertCircle className="w-3.5 h-3.5" /> Over budget. You can increase budget or adjust quantities.
            </span>
          ) : (
            <span className="flex items-center gap-1 text-[#A9DFBF]">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {isBudgetSet ? `${percentUsed}% of budget selected` : 'Building your bespoke gift box'}
            </span>
          )}
        </div>
        {isBudgetSet && (
          <span className="hidden sm:inline-block text-[#F7F3EE]/50">
            Target: {budget.toLocaleString()} ETB
          </span>
        )}
      </div>
    </div>
  );
}
