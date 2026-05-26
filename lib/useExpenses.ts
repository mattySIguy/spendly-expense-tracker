"use client";

import { useState, useEffect, useCallback } from "react";
import { Expense, ExpenseFilters } from "./types";
import { loadExpenses, addExpense, updateExpense, deleteExpense } from "./storage";
import { generateId } from "./utils";
import { parseISO, isWithinInterval, isValid } from "date-fns";

const DEFAULT_FILTERS: ExpenseFilters = {
  dateFrom: "",
  dateTo: "",
  category: "All",
  search: "",
};

export function useExpenses() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [filters, setFilters] = useState<ExpenseFilters>(DEFAULT_FILTERS);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setExpenses(loadExpenses());
    setIsLoaded(true);
  }, []);

  const addNew = useCallback(
    (data: Omit<Expense, "id" | "createdAt">) => {
      const expense: Expense = {
        ...data,
        id: generateId(),
        createdAt: new Date().toISOString(),
      };
      setExpenses((prev) => addExpense(prev, expense));
    },
    []
  );

  const update = useCallback((updated: Expense) => {
    setExpenses((prev) => updateExpense(prev, updated));
  }, []);

  const remove = useCallback((id: string) => {
    setExpenses((prev) => deleteExpense(prev, id));
  }, []);

  const filteredExpenses = expenses.filter((e) => {
    if (filters.category !== "All" && e.category !== filters.category) return false;

    if (filters.search) {
      const q = filters.search.toLowerCase();
      if (
        !e.description.toLowerCase().includes(q) &&
        !e.category.toLowerCase().includes(q)
      )
        return false;
    }

    if (filters.dateFrom || filters.dateTo) {
      const d = parseISO(e.date);
      const from = filters.dateFrom ? parseISO(filters.dateFrom) : new Date(0);
      const to = filters.dateTo ? parseISO(filters.dateTo) : new Date(8640000000000000);
      if (isValid(from) && isValid(to)) {
        if (!isWithinInterval(d, { start: from, end: to })) return false;
      }
    }

    return true;
  });

  return {
    expenses,
    filteredExpenses,
    filters,
    setFilters,
    addNew,
    update,
    remove,
    isLoaded,
    resetFilters: () => setFilters(DEFAULT_FILTERS),
  };
}
