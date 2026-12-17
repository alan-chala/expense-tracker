import { z } from "zod";

export const expenseCategories = [
  "Food",
  "Transport",
  "Leisure",
  "Health",
  "Housing",
] as const;

export const paymentMethods = ["cash", "debit", "credit", "transfer"] as const;

export const paymentMethodLabels: Record<PaymentMethod, string> = {
  cash: "Cash",
  debit: "Debit card",
  credit: "Credit card",
  transfer: "Transfer",
};

export const expenseSchema = z.object({
  amount: z
    .string()
    .trim()
    .min(1, "Amount is required.")
    .regex(/^\d+(\.\d{1,2})?$/, "Enter a valid amount.")
    .transform(Number)
    .pipe(z.number().finite().positive("Amount must be greater than zero.")),
  date: z
    .string()
    .min(1, "Date is required.")
    .pipe(z.iso.date({ error: "Enter a valid date." })),
  category: z.enum(expenseCategories, {
    error: "Choose a category.",
  }),
  description: z.string().trim(),
  paymentMethod: z.enum(paymentMethods),
  notes: z.string().trim(),
  recurringMonthly: z.boolean(),
});

export type ExpenseCategory = (typeof expenseCategories)[number];
export type PaymentMethod = (typeof paymentMethods)[number];
export type ExpenseDraft = z.input<typeof expenseSchema>;
export type Expense = z.output<typeof expenseSchema> & { id: string };
export type ExpenseFieldErrors = Partial<Record<keyof ExpenseDraft, string>>;

export type ExpenseFilterValues = {
  search: string;
  category: ExpenseCategory | "";
  month: string;
};
