import { create } from "zustand";
import {
  expenseCategories,
  expenseSchema,
  paymentMethods,
  type Expense,
  type ExpenseCategory,
  type ExpenseDraft,
  type ExpenseFieldErrors,
} from "./types";
import {
  filterExpenses,
  paginateExpenses,
  sortExpensesByDate,
  sumExpenses,
} from "./utils";

const pageSize = 8;

const createInitialDraft = (): ExpenseDraft => ({
  amount: "",
  date: getToday(),
  category: expenseCategories[0],
  description: "",
  paymentMethod: paymentMethods[0],
  notes: "",
  recurringMonthly: false,
});

const sampleExpenses: Expense[] = [
  {
    id: "expense-1",
    amount: 86400,
    date: "2026-12-16",
    description: "Mercado Éxito",
    category: "Food",
    paymentMethod: "debit",
    notes: "",
    recurringMonthly: false,
  },
  {
    id: "expense-2",
    amount: 18500,
    date: "2026-12-15",
    description: "Uber",
    category: "Transport",
    paymentMethod: "credit",
    notes: "",
    recurringMonthly: false,
  },
  {
    id: "expense-3",
    amount: 44900,
    date: "2026-12-14",
    description: "Netflix",
    category: "Leisure",
    paymentMethod: "credit",
    notes: "",
    recurringMonthly: true,
  },
  {
    id: "expense-4",
    amount: 32000,
    date: "2026-12-13",
    description: "Farmacia Cruz Verde",
    category: "Health",
    paymentMethod: "cash",
    notes: "",
    recurringMonthly: false,
  },
  {
    id: "expense-5",
    amount: 450000,
    date: "2026-12-12",
    description: "Arriendo",
    category: "Housing",
    paymentMethod: "transfer",
    notes: "",
    recurringMonthly: true,
  },
  {
    id: "expense-6",
    amount: 42000,
    date: "2026-12-11",
    description: "Almuerzo con equipo",
    category: "Food",
    paymentMethod: "cash",
    notes: "",
    recurringMonthly: false,
  },
  {
    id: "expense-7",
    amount: 95000,
    date: "2026-12-10",
    description: "Gasolina",
    category: "Transport",
    paymentMethod: "debit",
    notes: "",
    recurringMonthly: false,
  },
  {
    id: "expense-8",
    amount: 52000,
    date: "2026-12-09",
    description: "Cine",
    category: "Leisure",
    paymentMethod: "credit",
    notes: "",
    recurringMonthly: false,
  },
];

const additionalExpensesByCategory = [
  ...Array.from({ length: 14 }, (_, index) => ({
    category: "Food" as const,
    amount: index === 13 ? 27600 : 28000,
  })),
  ...Array.from({ length: 6 }, (_, index) => ({
    category: "Transport" as const,
    amount: index === 5 ? 16085 : 16083,
  })),
  ...Array.from({ length: 6 }, (_, index) => ({
    category: "Leisure" as const,
    amount: index === 5 ? 15520 : 15516,
  })),
  ...Array.from({ length: 8 }, () => ({
    category: "Health" as const,
    amount: 11000,
  })),
];

const categoryDescriptions = {
  Food: ["Coffee", "Lunch", "Groceries", "Bakery"],
  Transport: ["Taxi", "Parking", "Bus fare"],
  Leisure: ["Streaming", "Books", "Cinema"],
  Health: ["Pharmacy", "Medical supplies", "Check-up"],
  Housing: ["Utilities"],
};

const additionalExpenses: Expense[] = additionalExpensesByCategory.map(
  (expense, index) => {
    const descriptions = categoryDescriptions[expense.category];
    return {
      id: `expense-${index + 9}`,
      amount: expense.amount,
      date: `2026-12-${String(8 - (index % 8)).padStart(2, "0")}`,
      description: descriptions[index % descriptions.length],
      category: expense.category,
      paymentMethod: paymentMethods[index % paymentMethods.length],
      notes: "",
      recurringMonthly: false,
    };
  },
);

const initialExpenses = sortExpensesByDate([
  ...sampleExpenses,
  ...additionalExpenses,
]);

const getToday = () => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

export type ExpenseState = {
  expenses: Expense[];
  search: string;
  category: ExpenseCategory | "";
  month: string;
  currentPage: number;
  isFormOpen: boolean;
  draft: ExpenseDraft;
  errors: ExpenseFieldErrors;
  setSearch: (search: string) => void;
  setCategory: (category: ExpenseCategory | "") => void;
  setMonth: (month: string) => void;
  setPage: (page: number) => void;
  setFormOpen: (open: boolean) => void;
  updateDraft: <K extends keyof ExpenseDraft>(
    field: K,
    value: ExpenseDraft[K],
  ) => void;
  resetDraft: () => void;
  submitDraft: () => void;
};

export const useExpenseStore = create<ExpenseState>((set, get) => ({
  expenses: initialExpenses,
  search: "",
  category: "",
  month: getToday().slice(0, 7),
  currentPage: 0,
  isFormOpen: false,
  draft: createInitialDraft(),
  errors: {},
  setSearch: (search) => set({ search, currentPage: 0 }),
  setCategory: (category) => set({ category, currentPage: 0 }),
  setMonth: (month) => set({ month, currentPage: 0 }),
  setPage: (page) => set({ currentPage: Math.max(0, page) }),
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
    const result = expenseSchema.safeParse(get().draft);

    if (!result.success) {
      const errors: ExpenseFieldErrors = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0];
        if (
          (field === "amount" ||
            field === "date" ||
            field === "category" ||
            field === "description" ||
            field === "paymentMethod" ||
            field === "notes" ||
            field === "recurringMonthly") &&
          !errors[field]
        ) {
          errors[field] = issue.message;
        }
      }
      set({ errors });
      return;
    }

    const expense: Expense = {
      ...result.data,
      id: crypto.randomUUID(),
    };

    set((state) => ({
      expenses: sortExpensesByDate([expense, ...state.expenses]),
      isFormOpen: false,
      draft: createInitialDraft(),
      errors: {},
    }));
  },
}));

const selectFilteredExpenses = (state: ExpenseState) =>
  filterExpenses(state.expenses, {
    search: state.search,
    category: state.category,
    month: state.month,
  });

export const selectVisibleExpenses = (state: ExpenseState) =>
  paginateExpenses(selectFilteredExpenses(state), state.currentPage, pageSize);

export const selectExpenseCount = (state: ExpenseState) =>
  selectFilteredExpenses(state).length;

export const selectExpenseTotal = (state: ExpenseState) =>
  sumExpenses(selectFilteredExpenses(state));

export const selectPageCount = (state: ExpenseState) =>
  Math.max(1, Math.ceil(selectFilteredExpenses(state).length / pageSize));

export const selectPageRange = (state: ExpenseState) => {
  const resultCount = selectFilteredExpenses(state).length;
  return {
    showingStart: resultCount === 0 ? 0 : state.currentPage * pageSize + 1,
    showingEnd: Math.min((state.currentPage + 1) * pageSize, resultCount),
  };
};
