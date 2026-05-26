"use client";

import { Expense } from "@/lib/types";
import { formatCurrency, formatDate } from "@/lib/utils";
import CategoryBadge from "./CategoryBadge";
import { Pencil, Trash2, Receipt } from "lucide-react";
import { useState } from "react";

interface Props {
  expenses: Expense[];
  onEdit: (e: Expense) => void;
  onDelete: (id: string) => void;
}

export default function ExpenseList({ expenses, onEdit, onDelete }: Props) {
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  if (expenses.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-12 flex flex-col items-center text-center">
        <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center mb-4">
          <Receipt size={24} className="text-slate-400" />
        </div>
        <p className="text-slate-600 font-medium">No expenses found</p>
        <p className="text-slate-400 text-sm mt-1">
          Add your first expense or adjust your filters
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
        <h2 className="text-base font-semibold text-slate-800">Transactions</h2>
        <span className="text-sm text-slate-400">{expenses.length} item{expenses.length !== 1 ? "s" : ""}</span>
      </div>

      <ul className="divide-y divide-slate-50">
        {expenses.map((expense) => (
          <li key={expense.id} className="group px-5 py-4 hover:bg-slate-50 transition-colors">
            <div className="flex items-center gap-4">
              {/* Category icon bubble */}
              <div className="shrink-0 w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-lg">
                {expense.category === "Food" && "🍔"}
                {expense.category === "Transportation" && "🚗"}
                {expense.category === "Entertainment" && "🎬"}
                {expense.category === "Shopping" && "🛍️"}
                {expense.category === "Bills" && "📄"}
                {expense.category === "Other" && "📦"}
              </div>

              {/* Description + date */}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-800 truncate">
                  {expense.description}
                </p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-xs text-slate-400">{formatDate(expense.date)}</span>
                  <CategoryBadge category={expense.category} size="sm" />
                </div>
              </div>

              {/* Amount */}
              <span className="text-base font-bold text-slate-800 shrink-0">
                {formatCurrency(expense.amount)}
              </span>

              {/* Actions */}
              <div className="flex items-center gap-1 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => onEdit(expense)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
                  title="Edit"
                >
                  <Pencil size={15} />
                </button>
                {confirmDelete === expense.id ? (
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => {
                        onDelete(expense.id);
                        setConfirmDelete(null);
                      }}
                      className="px-2 py-1 rounded-lg bg-red-600 text-white text-xs font-semibold hover:bg-red-700 transition-colors"
                    >
                      Delete
                    </button>
                    <button
                      onClick={() => setConfirmDelete(null)}
                      className="px-2 py-1 rounded-lg bg-slate-100 text-slate-600 text-xs font-semibold hover:bg-slate-200 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setConfirmDelete(expense.id)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                    title="Delete"
                  >
                    <Trash2 size={15} />
                  </button>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
