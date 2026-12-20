import { Bar, BarChart, XAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDashboardCurrency, type CashFlowDay } from "../utils";

type IncomeExpenseChartProps = {
  data: CashFlowDay[];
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

export const IncomeExpenseChart = ({ data }: IncomeExpenseChartProps) => (
  <Card className="rounded-xl py-4">
    <CardHeader className="px-4 pb-1">
      <CardTitle className="font-sans text-sm font-semibold">
        Income vs. expenses
      </CardTitle>
    </CardHeader>
    <CardContent className="px-4 font-sans">
      {data.length > 0 ? (
        <ChartContainer
          config={chartConfig}
          className="h-40 w-full aspect-auto"
        >
          <BarChart
            accessibilityLayer
            data={data}
            margin={{ top: 10, right: 0, bottom: 0, left: 0 }}
            barCategoryGap="22%"
          >
            <XAxis dataKey="day" hide />
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  labelFormatter={(_label, payload) =>
                    payload[0]?.payload.dateLabel ?? ""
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
        <div className="flex h-40 items-center justify-center text-xs text-muted-foreground">
          No income or expenses for this month.
        </div>
      )}
      <div className="mt-2 flex items-center justify-center gap-5 text-[11px] text-muted-foreground">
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
);
