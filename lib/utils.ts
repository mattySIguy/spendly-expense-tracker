import { Expense, Category, CATEGORIES } from "./types";
import { format, parseISO, startOfMonth, endOfMonth, isWithinInterval } from "date-fns";

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(amount);
}

export function formatDate(dateStr: string): string {
  return format(parseISO(dateStr), "MMM d, yyyy");
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function getTotalSpending(expenses: Expense[]): number {
  return expenses.reduce((sum, e) => sum + e.amount, 0);
}

export function getMonthlySpending(expenses: Expense[], date = new Date()): number {
  const start = startOfMonth(date);
  const end = endOfMonth(date);
  return expenses
    .filter((e) => {
      const d = parseISO(e.date);
      return isWithinInterval(d, { start, end });
    })
    .reduce((sum, e) => sum + e.amount, 0);
}

export function getSpendingByCategory(expenses: Expense[]): Record<Category, number> {
  const result = Object.fromEntries(CATEGORIES.map((c) => [c, 0])) as Record<Category, number>;
  for (const e of expenses) {
    result[e.category] = (result[e.category] || 0) + e.amount;
  }
  return result;
}

export function getTopCategory(expenses: Expense[]): { category: Category; amount: number } | null {
  if (expenses.length === 0) return null;
  const byCategory = getSpendingByCategory(expenses);
  const top = Object.entries(byCategory).sort(([, a], [, b]) => b - a)[0];
  return { category: top[0] as Category, amount: top[1] };
}

export function getMonthlyTrend(expenses: Expense[], months = 6): { month: string; total: number }[] {
  const result: { month: string; total: number }[] = [];
  const now = new Date();
  for (let i = months - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const start = startOfMonth(d);
    const end = endOfMonth(d);
    const total = expenses
      .filter((e) => {
        const ed = parseISO(e.date);
        return isWithinInterval(ed, { start, end });
      })
      .reduce((sum, e) => sum + e.amount, 0);
    result.push({ month: format(d, "MMM yy"), total });
  }
  return result;
}

export function exportToCSV(expenses: Expense[]): void {
  const headers = ["Date", "Amount", "Category", "Description"];
  const rows = expenses.map((e) => [
    e.date,
    e.amount.toFixed(2),
    e.category,
    `"${e.description.replace(/"/g, '""')}"`,
  ]);
  const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `expenses-${format(new Date(), "yyyy-MM-dd")}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}
