import type { Expense } from "@/features/expenses/types";
import type { Income } from "@/features/income/types";

export type Transaction =
  | (Expense & { type: "expense" })
  | (Income & { type: "income" });

export type TransactionTypeFilter = "all" | Transaction["type"];
