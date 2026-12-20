import {
  expenseCategories,
  type Expense,
  type ExpenseCategory,
} from "@/features/expenses/types";
import {
  formatCurrency,
  sortExpensesByDate,
  sumExpenses,
} from "@/features/expenses/utils";
import type { Income } from "@/features/income/types";

export type CategorySummary = {
  category: ExpenseCategory;
  amount: number;
  percentage: number;
};

export type DailySpending = {
  day: number;
  amount: number;
  dateLabel: string;
  isToday: boolean;
};

export type CashFlowDay = {
  day: number;
  income: number;
  expenses: number;
  dateLabel: string;
};

export type DashboardSummary = {
  monthLabel: string;
  previousMonthLabel: string;
  spent: number;
  incomeTotal: number;
  netCashFlow: number;
  budget: number;
  budgetRemaining: number;
  budgetPercentage: number;
  dailyAverage: number;
  projectedTotal: number;
  daysRemaining: number;
  elapsedDays: number;
  topCategory: CategorySummary | null;
  categories: CategorySummary[];
  dailySpending: DailySpending[];
  cashFlowDaily: CashFlowDay[];
  recentExpenses: Expense[];
  recentIncomes: Income[];
  spendingChange: number | null;
  isCurrentMonth: boolean;
};

const formatMonth = (month: string) =>
  new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${month}-01T00:00:00Z`));

const shiftMonth = (month: string, offset: number) => {
  const date = new Date(`${month}-01T00:00:00Z`);
  date.setUTCMonth(date.getUTCMonth() + offset);
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}`;
};

const daysInMonth = (month: string) => {
  const [year, monthNumber] = month.split("-").map(Number);
  return new Date(Date.UTC(year, monthNumber, 0)).getUTCDate();
};

export const shiftSelectedMonth = (month: string, offset: number) =>
  shiftMonth(month, offset);

export const getCurrentMonth = () => {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
};

export const getDashboardSummary = (
  expenses: Expense[],
  incomes: Income[],
  selectedMonth: string,
  budget: number,
  today = new Date(),
): DashboardSummary => {
  const monthExpenses = expenses.filter((expense) =>
    expense.date.startsWith(selectedMonth),
  );
  const monthIncomes = incomes.filter((income) =>
    income.date.startsWith(selectedMonth),
  );
  const previousMonth = shiftMonth(selectedMonth, -1);
  const previousMonthExpenses = expenses.filter((expense) =>
    expense.date.startsWith(previousMonth),
  );
  const spent = sumExpenses(monthExpenses);
  const daysInSelectedMonth = daysInMonth(selectedMonth);
  const currentMonth = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}`;
  const isCurrentMonth = selectedMonth === currentMonth;
  const isFutureMonth = selectedMonth > currentMonth;
  const latestExpenseDay = monthExpenses.reduce(
    (latest, expense) => Math.max(latest, Number(expense.date.slice(-2))),
    0,
  );
  const latestIncomeDay = monthIncomes.reduce(
    (latest, income) => Math.max(latest, Number(income.date.slice(-2))),
    0,
  );
  const latestEntryDay = Math.max(latestExpenseDay, latestIncomeDay);
  const elapsedDays = isFutureMonth
    ? 0
    : isCurrentMonth
      ? Math.min(today.getDate(), latestEntryDay || today.getDate())
      : daysInSelectedMonth;
  const dailyAverage = elapsedDays > 0 ? Math.round(spent / elapsedDays) : 0;
  const categories = expenseCategories
    .map((category) => {
      const amount = sumExpenses(
        monthExpenses.filter((expense) => expense.category === category),
      );
      return {
        category,
        amount,
        percentage: spent > 0 ? (amount / spent) * 100 : 0,
      };
    })
    .filter((category) => category.amount > 0)
    .sort((a, b) => b.amount - a.amount);
  const topCategory = categories[0] ?? null;
  const maxDailyDay = isCurrentMonth
    ? elapsedDays
    : isFutureMonth
      ? 0
      : daysInSelectedMonth;
  const dailySpending = Array.from({ length: maxDailyDay }, (_, index) => {
    const day = index + 1;
    const date = `${selectedMonth}-${String(day).padStart(2, "0")}`;
    return {
      day,
      amount: sumExpenses(
        monthExpenses.filter((expense) => expense.date === date),
      ),
      isToday: isCurrentMonth && day === maxDailyDay,
      dateLabel: new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "numeric",
        timeZone: "UTC",
      }).format(new Date(`${date}T00:00:00Z`)),
    };
  });
  const cashFlowDaily = dailySpending.map(({ day, dateLabel }) => {
    const date = `${selectedMonth}-${String(day).padStart(2, "0")}`;
    return {
      day,
      dateLabel,
      income: monthIncomes
        .filter((income) => income.date === date)
        .reduce((total, income) => total + income.amount, 0),
      expenses: monthExpenses
        .filter((expense) => expense.date === date)
        .reduce((total, expense) => total + expense.amount, 0),
    };
  });
  const incomeTotal = monthIncomes.reduce(
    (total, income) => total + income.amount,
    0,
  );
  const previousSpent = sumExpenses(previousMonthExpenses);
  const spendingChange =
    previousSpent > 0 ? ((spent - previousSpent) / previousSpent) * 100 : null;
  const budgetRemaining = budget - spent;

  return {
    monthLabel: formatMonth(selectedMonth),
    previousMonthLabel: formatMonth(previousMonth),
    spent,
    incomeTotal,
    netCashFlow: incomeTotal - spent,
    budget,
    budgetRemaining,
    budgetPercentage: budget > 0 ? Math.min((spent / budget) * 100, 100) : 0,
    dailyAverage,
    projectedTotal:
      dailyAverage > 0
        ? Math.round((dailyAverage * daysInSelectedMonth) / 1000) * 1000
        : 0,
    daysRemaining: Math.max(daysInSelectedMonth - elapsedDays, 0),
    elapsedDays,
    topCategory,
    categories,
    dailySpending,
    cashFlowDaily,
    recentExpenses: sortExpensesByDate(monthExpenses).slice(0, 4),
    recentIncomes: [...monthIncomes]
      .sort((a, b) => b.date.localeCompare(a.date))
      .slice(0, 4),
    spendingChange,
    isCurrentMonth,
  };
};

export const formatDashboardCurrency = formatCurrency;

export const formatDashboardDate = (date: string) =>
  new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "2-digit",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));

export const categoryBarColors: Record<ExpenseCategory, string> = {
  Food: "#f97316",
  Housing: "#8b5cf6",
  Transport: "#3b82f6",
  Leisure: "#ec4899",
  Health: "#10b981",
};
