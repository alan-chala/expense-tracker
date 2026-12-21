import { create } from "zustand";
import { persist } from "zustand/middleware";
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
  editingId: string | null;
  draft: IncomeDraft;
  errors: IncomeFieldErrors;
  setFormOpen: (open: boolean) => void;
  startEditing: (id: string) => void;
  deleteIncome: (id: string) => void;
  updateDraft: <K extends keyof IncomeDraft>(
    field: K,
    value: IncomeDraft[K],
  ) => void;
  resetDraft: () => void;
  submitDraft: () => void;
};

export const useIncomeStore = create<IncomeState>()(
  persist(
    (set, get) => ({
      incomes: [],
      isFormOpen: false,
      editingId: null,
      draft: createInitialDraft(),
      errors: {},
      setFormOpen: (isFormOpen) =>
        set(
          isFormOpen
            ? { isFormOpen }
            : {
                isFormOpen,
                editingId: null,
                draft: createInitialDraft(),
                errors: {},
              },
        ),
      startEditing: (id) => {
        const income = get().incomes.find((item) => item.id === id);
        if (!income) return;
        set({
          isFormOpen: true,
          editingId: id,
          draft: {
            ...income,
            amount: String(income.amount),
          },
          errors: {},
        });
      },
      deleteIncome: (id) =>
        set((state) => ({
          incomes: state.incomes.filter((income) => income.id !== id),
        })),
      updateDraft: (field, value) =>
        set((state) => ({
          draft: { ...state.draft, [field]: value },
          errors: { ...state.errors, [field]: undefined },
        })),
      resetDraft: () =>
        set({
          isFormOpen: false,
          editingId: null,
          draft: createInitialDraft(),
          errors: {},
        }),
      submitDraft: () => {
        const { draft, editingId } = get();
        const result = incomeSchema.safeParse(draft);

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
          id: editingId ?? crypto.randomUUID(),
        };

        set((state) => ({
          incomes: sortIncomeByDate(
            editingId
              ? state.incomes.map((item) =>
                  item.id === editingId ? income : item,
                )
              : [income, ...state.incomes],
          ),
          isFormOpen: false,
          editingId: null,
          draft: createInitialDraft(),
          errors: {},
        }));
      },
    }),
    {
      name: "expense-tracker-incomes",
      partialize: (state) => ({ incomes: state.incomes }),
    },
  ),
);
