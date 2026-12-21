import {
  ChevronLeft,
  ChevronRight,
  Pencil,
  Repeat2,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  formatCurrency,
  formatExpenseDate,
  formatPaymentMethod,
} from "@/features/expenses/utils";
import type { Transaction } from "../types";

type TransactionsTableProps = {
  transactions: Transaction[];
  resultCount: number;
  incomeTotal: number;
  expenseTotal: number;
  currentPage: number;
  pageCount: number;
  showingStart: number;
  showingEnd: number;
  onPageChange: (page: number) => void;
  onEdit: (transaction: Transaction) => void;
  onDelete: (transaction: Transaction) => void;
};

export const TransactionsTable = ({
  transactions,
  resultCount,
  incomeTotal,
  expenseTotal,
  currentPage,
  pageCount,
  showingStart,
  showingEnd,
  onPageChange,
  onEdit,
  onDelete,
}: TransactionsTableProps) => (
  <div className="overflow-hidden">
    <div className="overflow-x-auto px-4">
      <table className="w-full min-w-190 border-collapse text-sm">
        <thead>
          <tr className="h-12 border-b text-left text-xs font-medium text-muted-foreground">
            <th className="w-[12%] px-2">Date</th>
            <th className="w-[13%] px-2">Type</th>
            <th className="w-[25%] px-2">Description</th>
            <th className="w-[17%] px-2">Category / source</th>
            <th className="w-[16%] px-2">Method</th>
            <th className="w-[12%] px-2 text-right">Amount</th>
            <th className="w-[5%] px-2 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {transactions.length > 0 ? (
            transactions.map((transaction) => {
              const isIncome = transaction.type === "income";
              const description = isIncome
                ? transaction.notes || "—"
                : transaction.description || "—";
              const actionLabel = isIncome ? transaction.source : description;
              const category = isIncome
                ? transaction.source
                : transaction.category;

              return (
                <tr
                  key={`${transaction.type}-${transaction.id}`}
                  className="h-12.5 border-b border-border/70 last:border-0"
                >
                  <td className="px-2 text-muted-foreground">
                    {formatExpenseDate(transaction.date)}
                  </td>
                  <td className="px-2">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                        isIncome
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-orange-100 text-orange-700"
                      }`}
                    >
                      {isIncome ? "Income" : "Expense"}
                    </span>
                  </td>
                  <td className="px-2">
                    <span className="inline-flex items-center gap-1.5">
                      {description}
                      {!isIncome && transaction.recurringMonthly && (
                        <Repeat2
                          aria-label="Recurring monthly"
                          className="size-3.5 text-muted-foreground"
                        />
                      )}
                    </span>
                  </td>
                  <td className="px-2 text-muted-foreground">{category}</td>
                  <td className="px-2 text-muted-foreground">
                    {formatPaymentMethod(transaction.paymentMethod)}
                  </td>
                  <td
                    className={`px-2 text-right font-medium tabular-nums ${
                      isIncome ? "text-emerald-700" : "text-foreground"
                    }`}
                  >
                    {isIncome ? "+" : "-"}
                    {formatCurrency(transaction.amount)}
                  </td>
                  <td className="px-2">
                    <div className="flex justify-end gap-1">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        aria-label={`Edit ${isIncome ? "income" : "expense"}: ${actionLabel}`}
                        className="size-8 cursor-pointer"
                        onClick={() => onEdit(transaction)}
                      >
                        <Pencil aria-hidden="true" className="size-4" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        aria-label={`Delete ${isIncome ? "income" : "expense"}: ${actionLabel}`}
                        className="size-8 text-destructive hover:text-destructive cursor-pointer"
                        onClick={() => onDelete(transaction)}
                      >
                        <Trash2 aria-hidden="true" className="size-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td
                colSpan={7}
                className="h-40 px-4 text-center text-sm text-muted-foreground"
              >
                No transactions found.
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
        Income{" "}
        <span className="font-medium text-emerald-700">
          {formatCurrency(incomeTotal)}
        </span>
        <span className="px-1.5">·</span>
        Expenses{" "}
        <span className="font-medium text-foreground">
          {formatCurrency(expenseTotal)}
        </span>
      </p>
      <div className="flex items-center gap-2 sm:justify-end">
        <Button
          type="button"
          variant="outline"
          className="h-9 rounded-lg px-3 cursor-pointer"
          disabled={currentPage === 0}
          onClick={() => onPageChange(currentPage - 1)}
        >
          <ChevronLeft aria-hidden="true" />
          Previous
        </Button>
        <Button
          type="button"
          variant="outline"
          className="h-9 rounded-lg px-3 cursor-pointer"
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
