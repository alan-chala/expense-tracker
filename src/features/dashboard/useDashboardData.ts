import { useMemo } from "react";
import { useExpenseStore } from "@/features/expenses/store";
import { useIncomeStore } from "@/features/income/store";
import { useDashboardStore } from "./store";
import {
  getCurrentMonth,
  getDashboardSummary,
  shiftSelectedMonth,
} from "./utils";

export const useDashboardData = () => {
  const expenses = useExpenseStore((state) => state.expenses);
  const incomes = useIncomeStore((state) => state.incomes);
  const selectedMonth = useDashboardStore((state) => state.selectedMonth);
  const setSelectedMonth = useDashboardStore((state) => state.setSelectedMonth);
  const summary = useMemo(
    () => getDashboardSummary(expenses, incomes, selectedMonth),
    [expenses, incomes, selectedMonth],
  );

  return {
    ...summary,
    selectedMonth,
    canGoForward: selectedMonth < getCurrentMonth(),
    goToPreviousMonth: () =>
      setSelectedMonth(shiftSelectedMonth(selectedMonth, -1)),
    goToNextMonth: () => {
      if (selectedMonth < getCurrentMonth()) {
        setSelectedMonth(shiftSelectedMonth(selectedMonth, 1));
      }
    },
  };
};
