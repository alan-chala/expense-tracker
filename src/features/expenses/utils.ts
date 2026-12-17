import {
  paymentMethodLabels,
  type Expense,
  type ExpenseFilterValues,
  type PaymentMethod,
} from "./types";

export const filterExpenses = (
  expenses: Expense[],
  filters: ExpenseFilterValues,
) => {
  const search = filters.search.trim().toLocaleLowerCase();

  return expenses.filter((expense) => {
    const matchesSearch =
      !search ||
      expense.description.toLocaleLowerCase().includes(search) ||
      expense.notes.toLocaleLowerCase().includes(search);
    const matchesCategory =
      !filters.category || expense.category === filters.category;
    const matchesMonth =
      !filters.month || expense.date.startsWith(filters.month);

    return matchesSearch && matchesCategory && matchesMonth;
  });
};

export const sortExpensesByDate = (expenses: Expense[]) =>
  [...expenses].sort((a, b) => b.date.localeCompare(a.date));

export const paginateExpenses = (
  expenses: Expense[],
  currentPage: number,
  pageSize: number,
) => expenses.slice(currentPage * pageSize, (currentPage + 1) * pageSize);

export const sumExpenses = (expenses: Expense[]) =>
  expenses.reduce((total, expense) => total + expense.amount, 0);

export const formatCurrency = (amount: number) =>
  `$${new Intl.NumberFormat("es-CL", {
    maximumFractionDigits: 0,
  }).format(amount)}`;

export const formatExpenseAmount = (amount: number) =>
  `-${formatCurrency(amount)}`;

export const formatExpenseDate = (date: string) =>
  new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "2-digit",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));

export const formatPaymentMethod = (method: PaymentMethod) =>
  paymentMethodLabels[method];
