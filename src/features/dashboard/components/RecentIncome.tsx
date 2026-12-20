import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatPaymentMethod } from "@/features/expenses/utils";
import type { Income } from "@/features/income/types";
import { formatDashboardCurrency, formatDashboardDate } from "../utils";

type RecentIncomeProps = {
  incomes: Income[];
};

export const RecentIncome = ({ incomes }: RecentIncomeProps) => {
  if (incomes.length === 0) {
    return null;
  }

  return (
    <Card className="rounded-xl py-4">
      <CardHeader className="px-4 pb-1">
        <CardTitle className="font-sans text-sm font-semibold">
          Recent income
        </CardTitle>
      </CardHeader>
      <CardContent className="px-4 font-sans">
        {incomes.map((income) => (
          <div
            key={income.id}
            className="grid min-h-11 grid-cols-[3.5rem_minmax(0,1fr)_auto_5.5rem] items-center gap-2 border-b last:border-0"
          >
            <span className="text-xs text-muted-foreground">
              {formatDashboardDate(income.date)}
            </span>
            <span className="truncate text-xs font-medium">
              {income.source}
            </span>
            <span className="text-xs text-muted-foreground">
              {formatPaymentMethod(income.paymentMethod)}
            </span>
            <span className="text-right font-mono text-xs tabular-nums text-green-700">
              +{formatDashboardCurrency(income.amount)}
            </span>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};
