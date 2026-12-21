import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  categoryBarColors,
  formatDashboardCurrency,
  type CategorySummary,
} from "../utils";

type CategoryBreakdownProps = {
  categories: CategorySummary[];
};

export const CategoryBreakdown = ({ categories }: CategoryBreakdownProps) => {
  const maxAmount = Math.max(
    ...categories.map((category) => category.amount),
    1,
  );

  return (
    <Card className="rounded-xl py-4">
      <CardHeader className="px-4 pb-1">
        <CardTitle className="font-sans text-sm font-semibold">
          By category
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 px-4 font-sans">
        {categories.length > 0 ? (
          categories.map(({ category, amount }) => (
            <div key={category} className="space-y-1">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span>{category}</span>
                <span className="font-mono tabular-nums">
                  {formatDashboardCurrency(amount)}
                </span>
              </div>
              <div
                className="h-1.5 overflow-hidden rounded-full bg-muted"
                role="meter"
                aria-label={`${category} share of spending`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round((amount / maxAmount) * 100)}
              >
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${(amount / maxAmount) * 100}%`,
                    backgroundColor: categoryBarColors[category],
                  }}
                />
              </div>
            </div>
          ))
        ) : (
          <p className="py-8 text-center text-xs text-muted-foreground">
            No expenses for this month.
          </p>
        )}
      </CardContent>
    </Card>
  );
};
