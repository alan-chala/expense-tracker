import { z } from "zod";
import { paymentMethods } from "@/features/expenses/types";

export const incomeSources = [
  "Salary",
  "Freelance",
  "Investment",
  "Other",
] as const;

export const incomeSchema = z.object({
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
  source: z.enum(incomeSources, { error: "Choose an income source." }),
  paymentMethod: z.enum(paymentMethods),
  notes: z.string().trim(),
});

export type IncomeDraft = z.input<typeof incomeSchema>;
export type Income = z.output<typeof incomeSchema> & { id: string };
export type IncomeFieldErrors = Partial<Record<keyof IncomeDraft, string>>;
