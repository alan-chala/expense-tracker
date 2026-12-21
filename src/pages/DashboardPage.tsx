import { Link } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { CategoryBreakdown } from "@/features/dashboard/components/CategoryBreakdown";
import { DailyChart } from "@/features/dashboard/components/DailyChart";
import { IncomeExpenseCharts } from "@/features/dashboard/components/IncomeExpenseCharts";
import { RecentExpenses } from "@/features/dashboard/components/RecentExpenses";
import { StatCard } from "@/features/dashboard/components/StatCard";
import { useDashboardData } from "@/features/dashboard/useDashboardData";
import { formatDashboardCurrency } from "@/features/dashboard/utils";

export const DashboardPage = () => {
  const {
    monthLabel,
    previousMonthLabel,
    spent,
    incomeTotal,
    netCashFlow,
    dailyAverage,
    projectedTotal,
    topCategory,
    categories,
    dailySpending,
    cashFlowMonthly,
    recentExpenses,
    spendingChange,
    isCurrentMonth,
    canGoForward,
    goToPreviousMonth,
    goToNextMonth,
  } = useDashboardData();

  const previousMonthName = previousMonthLabel.split(" ")[0];
  const spendingDetail =
    spendingChange === null
      ? `No spending recorded in ${previousMonthName}`
      : `${spendingChange >= 0 ? "↑" : "↓"} ${Math.abs(Math.round(spendingChange))}% vs ${previousMonthName}`;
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
          <h2 className="text-2xl font-semibold tracking-tight">
            {monthLabel}
          </h2>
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
            render={<Link to="/transactions" />}
            nativeButton={false}
            className="h-9 gap-1.5 rounded-lg px-3"
          >
            View transactions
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
          label="Net cash flow"
          value={netCashFlowValue}
          detail={netCashFlowDetail}
          action={
            netCashFlow >= 0 ? (
              <TrendingUp
                aria-hidden="true"
                className="size-4 text-green-600"
              />
            ) : (
              <TrendingDown
                aria-hidden="true"
                className="size-4 text-destructive"
              />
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

      <IncomeExpenseCharts
        income={incomeTotal}
        expenses={spent}
        monthlyData={cashFlowMonthly}
      />
      <RecentExpenses expenses={recentExpenses} />
    </section>
  );
};
