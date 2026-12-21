import { Bar, BarChart, Cell, XAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDashboardCurrency, type DailySpending } from "../utils";

type DailyChartProps = {
  data: DailySpending[];
  isCurrentMonth: boolean;
};

const chartConfig = {
  amount: {
    label: "Spending",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig;

export const DailyChart = ({ data, isCurrentMonth }: DailyChartProps) => (
  <Card className="rounded-xl py-4">
    <CardHeader className="px-4 pb-1">
      <CardTitle className="font-sans text-sm font-semibold">
        Daily spending
      </CardTitle>
    </CardHeader>
    <CardContent className="px-4 font-sans">
      {data.length > 0 ? (
        <>
          <ChartContainer
            config={chartConfig}
            className="h-36 w-full aspect-auto"
          >
            <BarChart
              accessibilityLayer
              data={data}
              margin={{ top: 10, right: 0, bottom: 0, left: 0 }}
              barCategoryGap="18%"
            >
              <XAxis dataKey="day" hide />
              <ChartTooltip
                cursor={false}
                content={
                  <ChartTooltipContent
                    hideLabel
                    formatter={(value, _name, item) => (
                      <div className="flex min-w-32 justify-between gap-4">
                        <span>{item.payload.dateLabel}</span>
                        <span className="font-mono font-medium">
                          {formatDashboardCurrency(Number(value))}
                        </span>
                      </div>
                    )}
                  />
                }
              />
              <Bar dataKey="amount" radius={[4, 4, 0, 0]} maxBarSize={30}>
                {data.map((entry) => (
                  <Cell
                    key={entry.day}
                    fill={entry.isToday ? "#2563eb" : "var(--color-amount)"}
                  />
                ))}
              </Bar>
            </BarChart>
          </ChartContainer>
          <div className="flex justify-between text-[11px] text-muted-foreground">
            <span>{data[0].dateLabel}</span>
            <span>
              {isCurrentMonth ? "Today · " : ""}
              {data[data.length - 1].dateLabel}
            </span>
          </div>
        </>
      ) : (
        <div className="flex h-40 items-center justify-center text-xs text-muted-foreground">
          No daily spending to display.
        </div>
      )}
    </CardContent>
  </Card>
);
