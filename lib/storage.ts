import { Expense } from "./types";

const STORAGE_KEY = "spendly_expenses";

export function loadExpenses(): Expense[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveExpenses(expenses: Expense[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
}

export function addExpense(expenses: Expense[], expense: Expense): Expense[] {
  const updated = [expense, ...expenses];
  saveExpenses(updated);
  return updated;
}

export function updateExpense(expenses: Expense[], updated: Expense): Expense[] {
  const next = expenses.map((e) => (e.id === updated.id ? updated : e));
  saveExpenses(next);
  return next;
}

export function deleteExpense(expenses: Expense[], id: string): Expense[] {
  const next = expenses.filter((e) => e.id !== id);
  saveExpenses(next);
  return next;
}
