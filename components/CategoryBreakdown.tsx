"use client";

import { Expense, CATEGORIES, CATEGORY_COLORS, CATEGORY_ICONS, CATEGORY_BG } from "@/lib/types";
import { getSpendingByCategory, formatCurrency, getTotalSpending } from "@/lib/utils";

interface Props {
  expenses: Expense[];
}

export default function CategoryBreakdown({ expenses }: Props) {
  const byCategory = getSpendingByCategory(expenses);
  const total = getTotalSpending(expenses);
  const sorted = CATEGORIES.filter((c) => byCategory[c] > 0).sort(
    (a, b) => byCategory[b] - byCategory[a]
  );

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
      <h2 className="text-base font-semibold text-slate-800 mb-4">Category Breakdown</h2>

      {sorted.length === 0 ? (
        <p className="text-sm text-slate-400 text-center py-6">No data yet</p>
      ) : (
        <div className="space-y-3">
          {sorted.map((cat) => {
            const pct = total > 0 ? (byCategory[cat] / total) * 100 : 0;
            return (
              <div key={cat}>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm">{CATEGORY_ICONS[cat]}</span>
                    <span className="text-sm font-medium text-slate-700">{cat}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-slate-400">{pct.toFixed(1)}%</span>
                    <span className="text-sm font-semibold text-slate-800 w-20 text-right">
                      {formatCurrency(byCategory[cat])}
                    </span>
                  </div>
                </div>
                <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${pct}%`,
                      backgroundColor: CATEGORY_COLORS[cat],
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
