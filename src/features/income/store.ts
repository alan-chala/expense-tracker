import { create } from "zustand";
import { paymentMethods } from "@/features/expenses/types";
import {
  incomeSchema,
  incomeSources,
  type Income,
  type IncomeDraft,
  type IncomeFieldErrors,
} from "./types";
import { sortIncomeByDate } from "./utils";

const getToday = () => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const createInitialDraft = (): IncomeDraft => ({
  amount: "",
  date: getToday(),
  source: incomeSources[0],
  paymentMethod: paymentMethods[0],
  notes: "",
});

type IncomeState = {
  incomes: Income[];
  isFormOpen: boolean;
  draft: IncomeDraft;
  errors: IncomeFieldErrors;
  setFormOpen: (open: boolean) => void;
  updateDraft: <K extends keyof IncomeDraft>(
    field: K,
    value: IncomeDraft[K],
  ) => void;
  resetDraft: () => void;
  submitDraft: () => void;
};

export const useIncomeStore = create<IncomeState>((set, get) => ({
  incomes: [],
  isFormOpen: false,
  draft: createInitialDraft(),
  errors: {},
  setFormOpen: (isFormOpen) =>
    set(
      isFormOpen
        ? { isFormOpen }
        : { isFormOpen, draft: createInitialDraft(), errors: {} },
    ),
  updateDraft: (field, value) =>
    set((state) => ({
      draft: { ...state.draft, [field]: value },
      errors: { ...state.errors, [field]: undefined },
    })),
  resetDraft: () =>
    set({ isFormOpen: false, draft: createInitialDraft(), errors: {} }),
  submitDraft: () => {
    const result = incomeSchema.safeParse(get().draft);

    if (!result.success) {
      const errors: IncomeFieldErrors = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0];
        if (
          (field === "amount" ||
            field === "date" ||
            field === "source" ||
            field === "paymentMethod" ||
            field === "notes") &&
          !errors[field]
        ) {
          errors[field] = issue.message;
        }
      }
      set({ errors });
      return;
    }

    const income: Income = {
      ...result.data,
      id: crypto.randomUUID(),
    };

    set((state) => ({
      incomes: sortIncomeByDate([income, ...state.incomes]),
      isFormOpen: false,
      draft: createInitialDraft(),
      errors: {},
    }));
  },
}));
