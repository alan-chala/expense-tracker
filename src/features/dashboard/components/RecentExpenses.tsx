import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Expense } from "@/features/expenses/types";
import { formatDashboardDate, formatDashboardCurrency } from "../utils";

type RecentExpensesProps = {
  expenses: Expense[];
};

const categoryPillClasses: Record<Expense["category"], string> = {
  Food: "bg-orange-100 text-orange-700",
  Transport: "bg-blue-100 text-blue-700",
  Leisure: "bg-pink-100 text-pink-700",
  Health: "bg-emerald-100 text-emerald-700",
  Housing: "bg-violet-100 text-violet-700",
};

export const RecentExpenses = ({ expenses }: RecentExpensesProps) => (
  <Card className="rounded-xl py-4">
    <CardHeader className="flex-row items-center justify-between px-4 pb-1">
      <CardTitle className="font-sans text-sm font-semibold">
        Recent expenses
      </CardTitle>
      <Link
        to="/transactions"
        className="text-xs text-blue-600 hover:underline"
      >
        View all →
      </Link>
    </CardHeader>
    <CardContent className="px-4 font-sans">
      {expenses.length > 0 ? (
        <div>
          {expenses.map((expense) => (
            <div
              key={expense.id}
              className="grid min-h-11 grid-cols-[3.5rem_minmax(0,1fr)_auto_5.5rem] items-center gap-2 border-b last:border-0"
            >
              <span className="text-xs text-muted-foreground">
                {formatDashboardDate(expense.date)}
              </span>
              <span className="truncate text-xs font-medium">
                {expense.description || "—"}
              </span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[10px] font-medium ${categoryPillClasses[expense.category]}`}
              >
                {expense.category}
              </span>
              <span className="text-right font-mono text-xs tabular-nums">
                -{formatDashboardCurrency(expense.amount)}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <p className="py-8 text-center text-xs text-muted-foreground">
          No recent expenses for this month.
        </p>
      )}
    </CardContent>
  </Card>
);
