import { create } from "zustand";
import { z } from "zod";

const budgetSchema = z
  .string()
  .trim()
  .min(1, "Enter a monthly budget.")
  .regex(/^\d+(\.\d{1,2})?$/, "Enter a valid amount.")
  .transform(Number)
  .pipe(z.number().finite().positive("Budget must be greater than zero."));

const getCurrentMonth = () => {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
};

type DashboardState = {
  selectedMonth: string;
  monthlyBudget: number;
  budgetDraft: string;
  budgetError: string;
  isBudgetFormOpen: boolean;
  setSelectedMonth: (month: string) => void;
  setBudgetFormOpen: (open: boolean) => void;
  updateBudgetDraft: (budget: string) => void;
  submitBudget: () => void;
};

export const useDashboardStore = create<DashboardState>((set, get) => ({
  selectedMonth: getCurrentMonth(),
  monthlyBudget: 3_000_000,
  budgetDraft: "3000000",
  budgetError: "",
  isBudgetFormOpen: false,
  setSelectedMonth: (selectedMonth) => set({ selectedMonth }),
  setBudgetFormOpen: (isBudgetFormOpen) =>
    set((state) => ({
      isBudgetFormOpen,
      budgetDraft: isBudgetFormOpen
        ? String(state.monthlyBudget)
        : state.budgetDraft,
      budgetError: "",
    })),
  updateBudgetDraft: (budgetDraft) => set({ budgetDraft, budgetError: "" }),
  submitBudget: () => {
    const result = budgetSchema.safeParse(get().budgetDraft);
    if (!result.success) {
      set({
        budgetError:
          result.error.issues[0]?.message ?? "Enter a valid monthly budget.",
      });
      return;
    }

    set({
      monthlyBudget: result.data,
      isBudgetFormOpen: false,
      budgetError: "",
    });
  },
}));
