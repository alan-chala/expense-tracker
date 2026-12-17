import { useShallow } from "zustand/react/shallow";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ExpenseFilters } from "@/features/expenses/components/ExpenseFilters";
import { ExpenseForm } from "@/features/expenses/components/ExpenseForm";
import { ExpenseTable } from "@/features/expenses/components/ExpenseTable";
import {
  selectExpenseCount,
  selectExpenseTotal,
  selectPageCount,
  selectPageRange,
  selectVisibleExpenses,
  useExpenseStore,
} from "@/features/expenses/store";
import { Plus } from "lucide-react";

export const ExpensesPage = () => {
  const expenses = useExpenseStore(useShallow(selectVisibleExpenses));
  const resultCount = useExpenseStore(selectExpenseCount);
  const totalAmount = useExpenseStore(selectExpenseTotal);
  const pageCount = useExpenseStore(selectPageCount);
  const pageRange = useExpenseStore(useShallow(selectPageRange));
  const search = useExpenseStore((state) => state.search);
  const category = useExpenseStore((state) => state.category);
  const month = useExpenseStore((state) => state.month);
  const currentPage = useExpenseStore((state) => state.currentPage);
  const isFormOpen = useExpenseStore((state) => state.isFormOpen);
  const draft = useExpenseStore((state) => state.draft);
  const errors = useExpenseStore((state) => state.errors);
  const setSearch = useExpenseStore((state) => state.setSearch);
  const setCategory = useExpenseStore((state) => state.setCategory);
  const setMonth = useExpenseStore((state) => state.setMonth);
  const setPage = useExpenseStore((state) => state.setPage);
  const setFormOpen = useExpenseStore((state) => state.setFormOpen);
  const updateDraft = useExpenseStore((state) => state.updateDraft);
  const resetDraft = useExpenseStore((state) => state.resetDraft);
  const submitDraft = useExpenseStore((state) => state.submitDraft);

  return (
    <section className="space-y-5 font-sans">
      <header className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Expenses</h2>
          <p className="text-sm text-muted-foreground">
            Every expense, searchable and filterable
          </p>
        </div>
        <Sheet open={isFormOpen} onOpenChange={setFormOpen}>
          <SheetTrigger
            render={
              <Button className="h-10 shrink-0 gap-2 rounded-lg px-4">
                <Plus aria-hidden="true" />
                Add expense
              </Button>
            }
          />
          <SheetContent className="w-full sm:max-w-sm">
            <SheetHeader>
              <SheetTitle className="text-base">New expense</SheetTitle>
              <SheetDescription>
                Add a new expense to your list
              </SheetDescription>
            </SheetHeader>
            <ExpenseForm
              draft={draft}
              errors={errors}
              onChange={updateDraft}
              onSubmit={submitDraft}
              onCancel={resetDraft}
            />
          </SheetContent>
        </Sheet>
      </header>

      <div className="min-w-0 space-y-3 rounded-xl border bg-card p-4">
        <ExpenseFilters
          search={search}
          category={category}
          month={month}
          onSearchChange={setSearch}
          onCategoryChange={setCategory}
          onMonthChange={setMonth}
        />
        <ExpenseTable
          expenses={expenses}
          resultCount={resultCount}
          totalAmount={totalAmount}
          currentPage={currentPage}
          pageCount={pageCount}
          showingStart={pageRange.showingStart}
          showingEnd={pageRange.showingEnd}
          onPageChange={setPage}
        />
      </div>
    </section>
  );
};
