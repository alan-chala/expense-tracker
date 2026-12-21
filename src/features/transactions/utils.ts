import type { Expense } from "@/features/expenses/types";
import type { Income } from "@/features/income/types";
import type { Transaction, TransactionTypeFilter } from "./types";

export const getTransactions = (
  expenses: Expense[],
  incomes: Income[],
): Transaction[] =>
  [
    ...expenses.map((expense) => ({ ...expense, type: "expense" as const })),
    ...incomes.map((income) => ({ ...income, type: "income" as const })),
  ].sort((a, b) => b.date.localeCompare(a.date));

export const filterTransactions = (
  transactions: Transaction[],
  search: string,
  month: string,
  type: TransactionTypeFilter,
) => {
  const query = search.trim().toLocaleLowerCase();
  return transactions.filter((transaction) => {
    const description =
      transaction.type === "income"
        ? transaction.source
        : transaction.description;
    return (
      (!query ||
        description.toLocaleLowerCase().includes(query) ||
        transaction.notes.toLocaleLowerCase().includes(query)) &&
      (!month || transaction.date.startsWith(month)) &&
      (type === "all" || transaction.type === type)
    );
  });
};

export const getCurrentMonth = () => {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
};
