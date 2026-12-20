import { Link } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
  Pencil,
  Plus,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { BudgetForm } from "@/features/dashboard/components/BudgetForm";
import { CategoryBreakdown } from "@/features/dashboard/components/CategoryBreakdown";
import { DailyChart } from "@/features/dashboard/components/DailyChart";
import { IncomeExpenseChart } from "@/features/dashboard/components/IncomeExpenseChart";
import { RecentIncome } from "@/features/dashboard/components/RecentIncome";
import { RecentExpenses } from "@/features/dashboard/components/RecentExpenses";
import { StatCard } from "@/features/dashboard/components/StatCard";
import { useDashboardStore } from "@/features/dashboard/store";
import { useDashboardData } from "@/features/dashboard/useDashboardData";
import { formatDashboardCurrency } from "@/features/dashboard/utils";
import { IncomeForm } from "@/features/income/components/IncomeForm";
import { useIncomeStore } from "@/features/income/store";

export const DashboardPage = () => {
  const {
    monthLabel,
    previousMonthLabel,
    spent,
    incomeTotal,
    netCashFlow,
    budget,
    budgetRemaining,
    budgetPercentage,
    dailyAverage,
    projectedTotal,
    daysRemaining,
    topCategory,
    categories,
    dailySpending,
    cashFlowDaily,
    recentExpenses,
    recentIncomes,
    spendingChange,
    isCurrentMonth,
    canGoForward,
    goToPreviousMonth,
    goToNextMonth,
  } = useDashboardData();
  const isIncomeFormOpen = useIncomeStore((state) => state.isFormOpen);
  const incomeDraft = useIncomeStore((state) => state.draft);
  const incomeErrors = useIncomeStore((state) => state.errors);
  const setIncomeFormOpen = useIncomeStore((state) => state.setFormOpen);
  const updateIncomeDraft = useIncomeStore((state) => state.updateDraft);
  const resetIncomeDraft = useIncomeStore((state) => state.resetDraft);
  const submitIncomeDraft = useIncomeStore((state) => state.submitDraft);
  const isBudgetFormOpen = useDashboardStore(
    (state) => state.isBudgetFormOpen,
  );
  const budgetDraft = useDashboardStore((state) => state.budgetDraft);
  const budgetError = useDashboardStore((state) => state.budgetError);
  const setBudgetFormOpen = useDashboardStore(
    (state) => state.setBudgetFormOpen,
  );
  const updateBudgetDraft = useDashboardStore(
    (state) => state.updateBudgetDraft,
  );
  const submitBudget = useDashboardStore((state) => state.submitBudget);
  const cancelBudgetEdit = () => setBudgetFormOpen(false);

  const previousMonthName = previousMonthLabel.split(" ")[0];
  const spendingDetail =
    spendingChange === null
      ? `No spending recorded in ${previousMonthName}`
      : `${spendingChange >= 0 ? "↑" : "↓"} ${Math.abs(Math.round(spendingChange))}% vs ${previousMonthName}`;
  const budgetDetail =
    budgetRemaining >= 0
      ? `${formatDashboardCurrency(budgetRemaining)} left · ${daysRemaining} days to go`
      : `${formatDashboardCurrency(Math.abs(budgetRemaining))} over budget`;
  const netCashFlowValue = `${netCashFlow < 0 ? "-" : "+"}${formatDashboardCurrency(Math.abs(netCashFlow))}`;
  const netCashFlowDetail =
    netCashFlow >= 0 ? "Income minus expenses" : "Expenses exceed income";
  const topCategoryDetail = topCategory
    ? `${formatDashboardCurrency(topCategory.amount)} · ${Math.round(topCategory.percentage)}% of spending`
    : "No spending this month";

  return (
    <section className="space-y-5 font-sans">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">{monthLabel}</h2>
          <p className="text-xs text-muted-foreground">
            Your spending at a glance
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Previous month"
            className="size-9 rounded-lg"
            onClick={goToPreviousMonth}
          >
            <ChevronLeft aria-hidden="true" />
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Next month"
            className="size-9 rounded-lg"
            disabled={!canGoForward}
            onClick={goToNextMonth}
          >
            <ChevronRight aria-hidden="true" />
          </Button>
          <Button
            render={
              <Link to="/expenses" />
            }
            nativeButton={false}
            className="h-9 gap-1.5 rounded-lg px-3"
          >
            <Plus aria-hidden="true" />
            Add expense
          </Button>
          <Button
            type="button"
            variant="outline"
            className="h-9 gap-1.5 rounded-lg px-3"
            onClick={() => setIncomeFormOpen(true)}
          >
            <Plus aria-hidden="true" />
            Add income
          </Button>
        </div>
      </header>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard
          label="Spent this month"
          value={formatDashboardCurrency(spent)}
          detail={spendingDetail}
        />
        <StatCard
          label="Income this month"
          value={formatDashboardCurrency(incomeTotal)}
          detail="Received this month"
        />
        <StatCard
          label="Monthly budget"
          value={formatDashboardCurrency(budget)}
          detail={budgetDetail}
          progress={budgetPercentage}
          action={
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="h-7 gap-1 px-2 text-[11px]"
              onClick={() => setBudgetFormOpen(true)}
            >
              <Pencil aria-hidden="true" />
              Edit
            </Button>
          }
        />
        <StatCard
          label="Net cash flow"
          value={netCashFlowValue}
          detail={netCashFlowDetail}
          action={
            netCashFlow >= 0 ? (
              <TrendingUp aria-hidden="true" className="size-4 text-green-600" />
            ) : (
              <TrendingDown aria-hidden="true" className="size-4 text-destructive" />
            )
          }
        />
        <StatCard
          label="Daily average"
          value={formatDashboardCurrency(dailyAverage)}
          detail={`On track for ~${formatDashboardCurrency(projectedTotal)}`}
        />
        <StatCard
          label="Top category"
          value={topCategory?.category ?? "—"}
          detail={topCategoryDetail}
        />
      </div>

      <div className="grid gap-3 lg:grid-cols-[minmax(0,1.7fr)_minmax(17rem,0.95fr)]">
        <DailyChart data={dailySpending} isCurrentMonth={isCurrentMonth} />
        <CategoryBreakdown categories={categories} />
      </div>

      <IncomeExpenseChart data={cashFlowDaily} />
      <RecentExpenses expenses={recentExpenses} />
      <RecentIncome incomes={recentIncomes} />

      <Sheet open={isIncomeFormOpen} onOpenChange={setIncomeFormOpen}>
        <SheetContent className="w-full sm:max-w-sm">
          <SheetHeader>
            <SheetTitle className="text-base">New income</SheetTitle>
            <SheetDescription>
              Record money received and how it came in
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

      <Sheet open={isBudgetFormOpen} onOpenChange={setBudgetFormOpen}>
        <SheetContent className="w-full sm:max-w-sm">
          <SheetHeader>
            <SheetTitle className="text-base">Monthly budget</SheetTitle>
            <SheetDescription>
              Set the spending limit for your monthly plan
            </SheetDescription>
          </SheetHeader>
          <BudgetForm
            value={budgetDraft}
            error={budgetError}
            onChange={updateBudgetDraft}
            onSubmit={submitBudget}
            onCancel={cancelBudgetEdit}
          />
        </SheetContent>
      </Sheet>
    </section>
  );
};
