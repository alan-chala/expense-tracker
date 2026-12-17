import { ChevronLeft, ChevronRight, Repeat2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  formatCurrency,
  formatExpenseAmount,
  formatExpenseDate,
  formatPaymentMethod,
} from "../utils";
import type { Expense } from "../types";

const categoryColorClasses = {
  Food: "bg-orange-100 text-orange-700",
  Transport: "bg-blue-100 text-blue-700",
  Leisure: "bg-pink-100 text-pink-700",
  Health: "bg-emerald-100 text-emerald-700",
  Housing: "bg-violet-100 text-violet-700",
};

type ExpenseTableProps = {
  expenses: Expense[];
  resultCount: number;
  totalAmount: number;
  currentPage: number;
  pageCount: number;
  showingStart: number;
  showingEnd: number;
  onPageChange: (page: number) => void;
};

export const ExpenseTable = ({
  expenses,
  resultCount,
  totalAmount,
  currentPage,
  pageCount,
  showingStart,
  showingEnd,
  onPageChange,
}: ExpenseTableProps) => (
  <div className="overflow-hidden">
    <div className="overflow-x-auto px-4">
      <table className="w-full min-w-140 border-collapse text-sm">
        <thead>
          <tr className="h-12 border-b text-left text-xs font-medium text-muted-foreground">
            <th className="w-[13%] px-2">Date</th>
            <th className="w-[29%] px-2">Description</th>
            <th className="w-[18%] px-2">Category</th>
            <th className="w-[20%] px-2">Method</th>
            <th className="w-[20%] px-2 text-right">Amount</th>
          </tr>
        </thead>
        <tbody>
          {expenses.length > 0 ? (
            expenses.map((expense) => (
              <tr
                key={expense.id}
                className="h-12.5 border-b border-border/70 last:border-0"
              >
                <td className="px-2 text-muted-foreground">
                  {formatExpenseDate(expense.date)}
                </td>
                <td className="px-2">
                  <span className="inline-flex items-center gap-1.5">
                    {expense.description || "—"}
                    {expense.recurringMonthly && (
                      <Repeat2
                        aria-label="Recurring monthly"
                        className="size-3.5 text-muted-foreground"
                      />
                    )}
                  </span>
                </td>
                <td className="px-2">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-medium ${categoryColorClasses[expense.category]}`}
                  >
                    {expense.category}
                  </span>
                </td>
                <td className="px-2 text-muted-foreground">
                  {formatPaymentMethod(expense.paymentMethod)}
                </td>
                <td className="px-2 text-right font-medium tabular-nums">
                  {formatExpenseAmount(expense.amount)}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={5}
                className="h-40 px-4 text-center text-sm text-muted-foreground"
              >
                No expenses found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>

    <footer className="flex flex-col gap-3 border-t px-4 py-3 text-xs sm:flex-row sm:items-center sm:justify-between">
      <p className="text-muted-foreground">
        Showing {showingStart}–{showingEnd} of {resultCount}
        <span className="px-1.5">·</span>
        Total{" "}
        <span className="font-medium text-foreground">
          {formatCurrency(totalAmount)}
        </span>
      </p>
      <div className="flex items-center gap-2 sm:justify-end">
        <Button
          type="button"
          variant="outline"
          className="h-9 rounded-lg px-3"
          disabled={currentPage === 0}
          onClick={() => onPageChange(currentPage - 1)}
        >
          <ChevronLeft aria-hidden="true" />
          Previous
        </Button>
        <Button
          type="button"
          variant="outline"
          className="h-9 rounded-lg px-3"
          disabled={currentPage + 1 >= pageCount}
          onClick={() => onPageChange(currentPage + 1)}
        >
          Next
          <ChevronRight aria-hidden="true" />
        </Button>
      </div>
    </footer>
  </div>
);
