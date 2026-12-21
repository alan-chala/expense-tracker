import { useMemo, useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useExpenseStore } from "@/features/expenses/store";
import { ExpenseForm } from "@/features/expenses/components/ExpenseForm";
import { IncomeForm } from "@/features/income/components/IncomeForm";
import { useIncomeStore } from "@/features/income/store";
import { TransactionFilters } from "@/features/transactions/components/TransactionFilters";
import { TransactionsTable } from "@/features/transactions/components/TransactionsTable";
import type {
  Transaction,
  TransactionTypeFilter,
} from "@/features/transactions/types";
import {
  filterTransactions,
  getCurrentMonth,
  getTransactions,
} from "@/features/transactions/utils";

const pageSize = 8;

export const TransactionsPage = () => {
  const expenses = useExpenseStore((state) => state.expenses);
  const incomes = useIncomeStore((state) => state.incomes);
  const expenseFormOpen = useExpenseStore((state) => state.isFormOpen);
  const expenseEditingId = useExpenseStore((state) => state.editingId);
  const expenseDraft = useExpenseStore((state) => state.draft);
  const expenseErrors = useExpenseStore((state) => state.errors);
  const setExpenseFormOpen = useExpenseStore((state) => state.setFormOpen);
  const startEditingExpense = useExpenseStore((state) => state.startEditing);
  const deleteExpense = useExpenseStore((state) => state.deleteExpense);
  const updateExpenseDraft = useExpenseStore((state) => state.updateDraft);
  const resetExpenseDraft = useExpenseStore((state) => state.resetDraft);
  const submitExpenseDraft = useExpenseStore((state) => state.submitDraft);
  const incomeFormOpen = useIncomeStore((state) => state.isFormOpen);
  const incomeEditingId = useIncomeStore((state) => state.editingId);
  const incomeDraft = useIncomeStore((state) => state.draft);
  const incomeErrors = useIncomeStore((state) => state.errors);
  const setIncomeFormOpen = useIncomeStore((state) => state.setFormOpen);
  const startEditingIncome = useIncomeStore((state) => state.startEditing);
  const deleteIncome = useIncomeStore((state) => state.deleteIncome);
  const updateIncomeDraft = useIncomeStore((state) => state.updateDraft);
  const resetIncomeDraft = useIncomeStore((state) => state.resetDraft);
  const submitIncomeDraft = useIncomeStore((state) => state.submitDraft);
  const [search, setSearch] = useState("");
  const [month, setMonth] = useState(getCurrentMonth);
  const [type, setType] = useState<TransactionTypeFilter>("all");
  const [currentPage, setCurrentPage] = useState(0);
  const [pendingDeletion, setPendingDeletion] = useState<Transaction | null>(
    null,
  );

  const filteredTransactions = useMemo(
    () =>
      filterTransactions(
        getTransactions(expenses, incomes),
        search,
        month,
        type,
      ),
    [expenses, incomes, search, month, type],
  );
  const pageCount = Math.max(
    1,
    Math.ceil(filteredTransactions.length / pageSize),
  );
  const visibleTransactions = filteredTransactions.slice(
    currentPage * pageSize,
    (currentPage + 1) * pageSize,
  );
  const incomeTotal = filteredTransactions
    .filter((transaction) => transaction.type === "income")
    .reduce((total, transaction) => total + transaction.amount, 0);
  const expenseTotal = filteredTransactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((total, transaction) => total + transaction.amount, 0);
  const showingStart =
    filteredTransactions.length === 0 ? 0 : currentPage * pageSize + 1;
  const showingEnd = Math.min(
    (currentPage + 1) * pageSize,
    filteredTransactions.length,
  );

  const handleEdit = (transaction: Transaction) => {
    if (transaction.type === "income") {
      startEditingIncome(transaction.id);
    } else {
      startEditingExpense(transaction.id);
    }
  };

  const confirmDelete = () => {
    if (!pendingDeletion) return;
    if (pendingDeletion.type === "income") {
      deleteIncome(pendingDeletion.id);
    } else {
      deleteExpense(pendingDeletion.id);
    }
    setCurrentPage(0);
    setPendingDeletion(null);
  };

  return (
    <section className="space-y-5 font-sans">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">
            Transactions
          </h2>
          <p className="text-sm text-muted-foreground">
            Manage all your income and expenses in one place
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            type="button"
            variant="outline"
            className="h-10 shrink-0 gap-2 rounded-lg px-4 cursor-pointer"
            onClick={() => setIncomeFormOpen(true)}
          >
            <Plus aria-hidden="true" />
            Add income
          </Button>
          <Button
            type="button"
            className="h-10 shrink-0 gap-2 rounded-lg px-4 cursor-pointer"
            onClick={() => setExpenseFormOpen(true)}
          >
            <Plus aria-hidden="true" />
            Add expense
          </Button>
        </div>
      </header>

      <div className="min-w-0 space-y-3 rounded-xl border bg-card p-4">
        <TransactionFilters
          search={search}
          month={month}
          type={type}
          onSearchChange={(value) => {
            setSearch(value);
            setCurrentPage(0);
          }}
          onMonthChange={(value) => {
            setMonth(value);
            setCurrentPage(0);
          }}
          onTypeChange={(value) => {
            setType(value);
            setCurrentPage(0);
          }}
        />
        <TransactionsTable
          transactions={visibleTransactions}
          resultCount={filteredTransactions.length}
          incomeTotal={incomeTotal}
          expenseTotal={expenseTotal}
          currentPage={currentPage}
          pageCount={pageCount}
          showingStart={showingStart}
          showingEnd={showingEnd}
          onPageChange={setCurrentPage}
          onEdit={handleEdit}
          onDelete={setPendingDeletion}
        />
      </div>

      <AlertDialog
        open={pendingDeletion !== null}
        onOpenChange={(open) => {
          if (!open) setPendingDeletion(null);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this transaction?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. The transaction will be permanently
              removed.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="cursor-pointer">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              className="cursor-pointer"
              onClick={confirmDelete}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <Sheet open={expenseFormOpen} onOpenChange={setExpenseFormOpen}>
        <SheetContent className="w-full sm:max-w-sm">
          <SheetHeader>
            <SheetTitle className="text-base">
              {expenseEditingId ? "Edit expense" : "New expense"}
            </SheetTitle>
            <SheetDescription>
              {expenseEditingId
                ? "Update the details of this expense"
                : "Add a new expense to your transactions"}
            </SheetDescription>
          </SheetHeader>
          <ExpenseForm
            draft={expenseDraft}
            errors={expenseErrors}
            onChange={updateExpenseDraft}
            onSubmit={submitExpenseDraft}
            onCancel={resetExpenseDraft}
          />
        </SheetContent>
      </Sheet>

      <Sheet open={incomeFormOpen} onOpenChange={setIncomeFormOpen}>
        <SheetContent className="w-full sm:max-w-sm">
          <SheetHeader>
            <SheetTitle className="text-base">
              {incomeEditingId ? "Edit income" : "New income"}
            </SheetTitle>
            <SheetDescription>
              {incomeEditingId
                ? "Update the details of this income"
                : "Record money received and how it came in"}
            </SheetDescription>
          </SheetHeader>
          <IncomeForm
            draft={incomeDraft}
            errors={incomeErrors}
            onChange={updateIncomeDraft}
            onSubmit={submitIncomeDraft}
            onCancel={resetIncomeDraft}
          />
        </SheetContent>
      </Sheet>
    </section>
  );
};
