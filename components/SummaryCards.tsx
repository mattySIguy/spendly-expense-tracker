"use client";

import { Expense, CATEGORY_ICONS } from "@/lib/types";
import {
  formatCurrency,
  getTotalSpending,
  getMonthlySpending,
  getTopCategory,
} from "@/lib/utils";
import { TrendingUp, Calendar, DollarSign, Tag } from "lucide-react";
import { format } from "date-fns";

interface Props {
  expenses: Expense[];
}

export default function SummaryCards({ expenses }: Props) {
  const total = getTotalSpending(expenses);
  const monthly = getMonthlySpending(expenses);
  const topCat = getTopCategory(expenses);
  const currentMonth = format(new Date(), "MMMM");

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <Card
        icon={<DollarSign size={20} />}
        iconBg="bg-indigo-100 text-indigo-600"
        label="Total Spending"
        value={formatCurrency(total)}
        sub={`${expenses.length} expense${expenses.length !== 1 ? "s" : ""}`}
      />
      <Card
        icon={<Calendar size={20} />}
        iconBg="bg-emerald-100 text-emerald-600"
        label={`${currentMonth} Spending`}
        value={formatCurrency(monthly)}
        sub="This month"
      />
      <Card
        icon={<Tag size={20} />}
        iconBg="bg-orange-100 text-orange-600"
        label="Top Category"
        value={
          topCat
            ? `${CATEGORY_ICONS[topCat.category]} ${topCat.category}`
            : "—"
        }
        sub={topCat ? formatCurrency(topCat.amount) : "No data yet"}
      />
      <Card
        icon={<TrendingUp size={20} />}
        iconBg="bg-purple-100 text-purple-600"
        label="Avg per Expense"
        value={
          expenses.length > 0
            ? formatCurrency(total / expenses.length)
            : "$0.00"
        }
        sub="Per transaction"
      />
    </div>
  );
}

function Card({
  icon,
  iconBg,
  label,
  value,
  sub,
}: {
  icon: React.ReactNode;
  iconBg: string;
  label: string;
  value: string;
  sub: string;
}) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 flex items-center gap-4">
      <div className={`p-3 rounded-xl ${iconBg} shrink-0`}>{icon}</div>
      <div className="min-w-0">
        <p className="text-xs text-slate-500 font-medium uppercase tracking-wide truncate">
          {label}
        </p>
        <p className="text-xl font-bold text-slate-800 mt-0.5 truncate">{value}</p>
        <p className="text-xs text-slate-400 mt-0.5">{sub}</p>
      </div>
    </div>
  );
}
