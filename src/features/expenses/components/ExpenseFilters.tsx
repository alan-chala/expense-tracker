import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  expenseCategories,
  type ExpenseCategory,
} from "../types";

type ExpenseFiltersProps = {
  search: string;
  category: ExpenseCategory | "";
  month: string;
  onSearchChange: (search: string) => void;
  onCategoryChange: (category: ExpenseCategory | "") => void;
  onMonthChange: (month: string) => void;
};

export const ExpenseFilters = ({
  search,
  category,
  month,
  onSearchChange,
  onCategoryChange,
  onMonthChange,
}: ExpenseFiltersProps) => (
  <div className="grid gap-2 sm:grid-cols-[minmax(12rem,1fr)_minmax(9rem,0.65fr)_minmax(9rem,0.65fr)]">
    <div className="relative">
      <Search
        aria-hidden="true"
        className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
      />
      <Input
        aria-label="Search description or notes"
        placeholder="Search description or notes..."
        value={search}
        onChange={(event) => onSearchChange(event.currentTarget.value)}
        className="h-10 rounded-lg pl-9 text-sm"
      />
    </div>

    <select
      aria-label="Filter by category"
      value={category}
      onChange={(event) =>
        onCategoryChange(event.currentTarget.value as ExpenseCategory | "")
      }
      className="h-10 min-w-0 rounded-lg border border-input bg-background px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring/50"
    >
      <option value="">All categories</option>
      {expenseCategories.map((expenseCategory) => (
        <option key={expenseCategory} value={expenseCategory}>
          {expenseCategory}
        </option>
      ))}
    </select>

    <Input
      aria-label="Filter by month"
      type="month"
      value={month}
      onChange={(event) => onMonthChange(event.currentTarget.value)}
      className="h-10 rounded-lg text-sm"
    />
  </div>
);
