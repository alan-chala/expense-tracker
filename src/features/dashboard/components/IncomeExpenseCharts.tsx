import {
  Bar,
  BarChart,
  CartesianGrid,
  Pie,
  PieChart,
  XAxis,
  YAxis,
} from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDashboardCurrency, type CashFlowMonth } from "../utils";

type IncomeExpenseChartsProps = {
  income: number;
  expenses: number;
  monthlyData: CashFlowMonth[];
};

const chartConfig = {
  income: {
    label: "Income",
    color: "#16a34a",
  },
  expenses: {
    label: "Expenses",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig;

export const IncomeExpenseCharts = ({
  income,
  expenses,
  monthlyData,
}: IncomeExpenseChartsProps) => {
  const pieData = [
    { name: "Income", amount: income, fill: "var(--color-income)" },
    { name: "Expenses", amount: expenses, fill: "var(--color-expenses)" },
  ].filter((item) => item.amount > 0);
  const hasMonthlyData = monthlyData.some(
    (month) => month.income > 0 || month.expenses > 0,
  );

  return (
    <div className="grid gap-3 lg:grid-cols-2">
      <Card className="rounded-xl py-4">
        <CardHeader className="px-4 pb-1">
          <CardTitle className="font-sans text-sm font-semibold">
            Income vs. expenses this month
          </CardTitle>
        </CardHeader>
        <CardContent className="px-4 font-sans">
          {pieData.length > 0 ? (
            <ChartContainer
              config={chartConfig}
              className="h-52 w-full aspect-auto"
            >
              <PieChart>
                <ChartTooltip
                  content={
                    <ChartTooltipContent
                      nameKey="name"
                      formatter={(value, name) => (
                        <span className="font-mono font-medium">
                          {name}: {formatDashboardCurrency(Number(value))}
                        </span>
                      )}
                    />
                  }
                />
                <Pie
                  data={pieData}
                  dataKey="amount"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={76}
                  label
                />
              </PieChart>
            </ChartContainer>
          ) : (
            <div className="flex h-52 items-center justify-center text-xs text-muted-foreground">
              No income or expenses for this month.
            </div>
          )}
          <div className="mt-1 flex items-center justify-center gap-5 text-[11px] text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-green-600" />
              Income
            </span>
            <span className="flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-primary" />
              Expenses
            </span>
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-xl py-4">
        <CardHeader className="px-4 pb-1">
          <CardTitle className="font-sans text-sm font-semibold">
            Monthly income and expenses
          </CardTitle>
        </CardHeader>
        <CardContent className="px-4 font-sans">
          {hasMonthlyData ? (
            <ChartContainer
              config={chartConfig}
              className="h-52 w-full aspect-auto"
            >
              <BarChart
                accessibilityLayer
                data={monthlyData}
                margin={{ top: 10, right: 6, bottom: 0, left: 0 }}
                barCategoryGap="22%"
              >
                <CartesianGrid vertical={false} />
                <XAxis dataKey="monthLabel" tickLine={false} axisLine={false} />
                <YAxis hide />
                <ChartTooltip
                  cursor={false}
                  content={
                    <ChartTooltipContent
                      labelFormatter={(_label, payload) =>
                        payload[0]?.payload.monthLabel ?? ""
                      }
                      formatter={(value, name) => (
                        <span className="font-mono font-medium">
                          {name}: {formatDashboardCurrency(Number(value))}
                        </span>
                      )}
                    />
                  }
                />
                <Bar
                  dataKey="income"
                  fill="var(--color-income)"
                  radius={[3, 3, 0, 0]}
                  maxBarSize={24}
                />
                <Bar
                  dataKey="expenses"
                  fill="var(--color-expenses)"
                  radius={[3, 3, 0, 0]}
                  maxBarSize={24}
                />
              </BarChart>
            </ChartContainer>
          ) : (
            <div className="flex h-52 items-center justify-center text-xs text-muted-foreground">
              No income or expenses recorded for these months.
            </div>
          )}
          <div className="mt-1 flex items-center justify-center gap-5 text-[11px] text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-green-600" />
              Income
            </span>
            <span className="flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-primary" />
              Expenses
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
