import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  expenseCategories,
  paymentMethods,
  paymentMethodLabels,
  type ExpenseDraft,
  type ExpenseFieldErrors,
} from "../types";

type ExpenseFormProps = {
  draft: ExpenseDraft;
  errors: ExpenseFieldErrors;
  onChange: <K extends keyof ExpenseDraft>(
    field: K,
    value: ExpenseDraft[K],
  ) => void;
  onSubmit: () => void;
  onCancel: () => void;
};

export const ExpenseForm = ({
  draft,
  errors,
  onChange,
  onSubmit,
  onCancel,
}: ExpenseFormProps) => {
  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit();
  };

  const errorFor = (field: keyof ExpenseDraft) => errors[field];

  return (
    <form
      id="expense-form"
      noValidate
      onSubmit={handleSubmit}
      className="flex min-h-0 flex-1 flex-col"
    >
      <div className="flex flex-1 flex-col gap-4 overflow-y-auto p-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="expense-amount" className="text-xs font-medium">
            Amount <span aria-hidden="true">*</span>
          </label>
          <div className="relative">
            <span className="absolute top-1/2 left-3 -translate-y-1/2 text-sm">
              $
            </span>
            <Input
              id="expense-amount"
              name="amount"
              type="number"
              min="0.01"
              step="0.01"
              inputMode="decimal"
              placeholder="0"
              value={draft.amount}
              onChange={(event) =>
                onChange("amount", event.currentTarget.value)
              }
              aria-invalid={Boolean(errorFor("amount"))}
              aria-describedby={
                errorFor("amount") ? "expense-amount-error" : undefined
              }
              className="h-10 rounded-lg pl-7 text-sm"
            />
          </div>
          {errorFor("amount") && (
            <p
              id="expense-amount-error"
              role="alert"
              className="text-xs text-destructive"
            >
              {errorFor("amount")}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="expense-description" className="text-xs font-medium">
            Description
          </label>
          <Input
            id="expense-description"
            name="description"
            placeholder="e.g. Groceries"
            value={draft.description}
            onChange={(event) =>
              onChange("description", event.currentTarget.value)
            }
            className="h-10 rounded-lg text-sm"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="expense-category" className="text-xs font-medium">
            Category <span aria-hidden="true">*</span>
          </label>
          <select
            id="expense-category"
            name="category"
            value={draft.category}
            onChange={(event) =>
              onChange(
                "category",
                event.currentTarget.value as ExpenseDraft["category"],
              )
            }
            aria-invalid={Boolean(errorFor("category"))}
            aria-describedby={
              errorFor("category") ? "expense-category-error" : undefined
            }
            className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring/50"
          >
            {expenseCategories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          {errorFor("category") && (
            <p
              id="expense-category-error"
              role="alert"
              className="text-xs text-destructive"
            >
              {errorFor("category")}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="expense-date" className="text-xs font-medium">
            Date <span aria-hidden="true">*</span>
          </label>
          <Input
            id="expense-date"
            name="date"
            type="date"
            value={draft.date}
            onChange={(event) => onChange("date", event.currentTarget.value)}
            aria-invalid={Boolean(errorFor("date"))}
            aria-describedby={
              errorFor("date") ? "expense-date-error" : undefined
            }
            className="h-10 rounded-lg text-sm"
          />
          {errorFor("date") && (
            <p
              id="expense-date-error"
              role="alert"
              className="text-xs text-destructive"
            >
              {errorFor("date")}
            </p>
          )}
        </div>

        <fieldset className="flex flex-col gap-2">
          <legend className="text-xs font-medium">Payment method</legend>
          <div className="flex flex-wrap gap-1.5">
            {paymentMethods.map((method) => (
              <label
                key={method}
                className="cursor-pointer rounded-lg border border-input px-3 py-2 text-xs transition-colors has-checked:border-primary has-checked:bg-primary has-checked:text-primary-foreground"
              >
                <input
                  className="sr-only"
                  type="radio"
                  name="paymentMethod"
                  value={method}
                  checked={draft.paymentMethod === method}
                  onChange={() => onChange("paymentMethod", method)}
                />
                {paymentMethodLabels[method]}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="expense-notes" className="text-xs font-medium">
            Notes (optional)
          </label>
          <Input
            id="expense-notes"
            name="notes"
            placeholder="Anything to remember"
            value={draft.notes}
            onChange={(event) => onChange("notes", event.currentTarget.value)}
            className="h-10 rounded-lg text-sm"
          />
        </div>

        <label className="flex w-fit cursor-pointer items-center gap-2 text-xs">
          <input
            type="checkbox"
            name="recurringMonthly"
            checked={draft.recurringMonthly}
            onChange={(event) =>
              onChange("recurringMonthly", event.currentTarget.checked)
            }
            className="size-4 accent-primary"
          />
          Repeat monthly
        </label>
      </div>

      <div className="flex gap-2 border-t p-4">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          className="h-10 flex-1 rounded-lg cursor-pointer"
        >
          Cancel
        </Button>
        <Button type="submit" className="h-10 flex-1 rounded-lg cursor-pointer">
          Save expense
        </Button>
      </div>
    </form>
  );
};
