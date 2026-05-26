"use client";

import { useState } from "react";
import { useExpenses } from "@/lib/useExpenses";
import { Expense } from "@/lib/types";
import { exportToCSV } from "@/lib/utils";
import SummaryCards from "@/components/SummaryCards";
import SpendingChart from "@/components/SpendingChart";
import CategoryBreakdown from "@/components/CategoryBreakdown";
import FilterBar from "@/components/FilterBar";
import ExpenseList from "@/components/ExpenseList";
import ExpenseForm from "@/components/ExpenseForm";
import { Plus, Download, Wallet } from "lucide-react";

export default function HomePage() {
  const {
    expenses,
    filteredExpenses,
    filters,
    setFilters,
    addNew,
    update,
    remove,
    isLoaded,
    resetFilters,
  } = useExpenses();
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Expense | null>(null);

  function openAdd() {
    setEditing(null);
    setShowForm(true);
  }

  function openEdit(expense: Expense) {
    setEditing(expense);
    setShowForm(true);
  }

  function closeForm() {
    setShowForm(false);
    setEditing(null);
  }

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-8 h-8 rounded-full border-4 border-indigo-200 border-t-indigo-600 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-100 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
              <Wallet size={16} className="text-white" />
            </div>
            <span className="text-lg font-bold text-slate-800">Spendly</span>
          </div>

          <div className="flex items-center gap-2">
            {expenses.length > 0 && (
              <button
                onClick={() => exportToCSV(expenses)}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium text-slate-600 border border-slate-200 hover:bg-slate-50 transition-colors"
              >
                <Download size={15} />
                <span className="hidden sm:inline">Export CSV</span>
              </button>
            )}
            <button
              onClick={openAdd}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 active:scale-95 transition-all"
            >
              <Plus size={16} />
              <span>Add Expense</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-5">
        {/* Summary cards — always use full expense set */}
        <SummaryCards expenses={expenses} />

        {/* Charts + breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2">
            <SpendingChart expenses={expenses} />
          </div>
          <div>
            <CategoryBreakdown expenses={expenses} />
          </div>
        </div>

        {/* Filters + list */}
        <FilterBar
          filters={filters}
          onChange={(partial) => setFilters((prev) => ({ ...prev, ...partial }))}
          onReset={resetFilters}
        />

        <ExpenseList
          expenses={filteredExpenses}
          onEdit={openEdit}
          onDelete={remove}
        />
      </main>

      {/* Floating add button — mobile only */}
      <button
        onClick={openAdd}
        className="fixed bottom-6 right-6 lg:hidden w-14 h-14 rounded-full bg-indigo-600 text-white shadow-lg hover:bg-indigo-700 active:scale-95 transition-all flex items-center justify-center z-40"
        aria-label="Add expense"
      >
        <Plus size={22} />
      </button>

      {showForm && (
        <ExpenseForm
          onSave={addNew}
          onUpdate={update}
          editing={editing}
          onClose={closeForm}
        />
      )}
    </div>
  );
}
