import type { FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { paymentMethods, paymentMethodLabels } from "@/features/expenses/types";
import {
  incomeSources,
  type IncomeDraft,
  type IncomeFieldErrors,
} from "../types";

type IncomeFormProps = {
  draft: IncomeDraft;
  errors: IncomeFieldErrors;
  onChange: <K extends keyof IncomeDraft>(
    field: K,
    value: IncomeDraft[K],
  ) => void;
  onSubmit: () => void;
  onCancel: () => void;
};

export const IncomeForm = ({
  draft,
  errors,
  onChange,
  onSubmit,
  onCancel,
}: IncomeFormProps) => {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="flex min-h-0 flex-1 flex-col"
    >
      <div className="flex flex-1 flex-col gap-4 overflow-y-auto p-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="income-amount" className="text-xs font-medium">
            Amount <span aria-hidden="true">*</span>
          </label>
          <div className="relative">
            <span className="absolute top-1/2 left-3 -translate-y-1/2 text-sm">
              $
            </span>
            <Input
              id="income-amount"
              type="number"
              min="0.01"
              step="0.01"
              inputMode="decimal"
              placeholder="0"
              value={draft.amount}
              onChange={(event) =>
                onChange("amount", event.currentTarget.value)
              }
              aria-invalid={Boolean(errors.amount)}
              aria-describedby={
                errors.amount ? "income-amount-error" : undefined
              }
              className="h-10 rounded-lg pl-7 text-sm"
            />
          </div>
          {errors.amount && (
            <p
              id="income-amount-error"
              role="alert"
              className="text-xs text-destructive"
            >
              {errors.amount}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="income-source" className="text-xs font-medium">
            Source <span aria-hidden="true">*</span>
          </label>
          <select
            id="income-source"
            value={draft.source}
            onChange={(event) =>
              onChange(
                "source",
                event.currentTarget.value as IncomeDraft["source"],
              )
            }
            aria-invalid={Boolean(errors.source)}
            aria-describedby={errors.source ? "income-source-error" : undefined}
            className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring/50"
          >
            {incomeSources.map((source) => (
              <option key={source} value={source}>
                {source}
              </option>
            ))}
          </select>
          {errors.source && (
            <p
              id="income-source-error"
              role="alert"
              className="text-xs text-destructive"
            >
              {errors.source}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="income-date" className="text-xs font-medium">
            Date <span aria-hidden="true">*</span>
          </label>
          <Input
            id="income-date"
            type="date"
            value={draft.date}
            onChange={(event) => onChange("date", event.currentTarget.value)}
            aria-invalid={Boolean(errors.date)}
            aria-describedby={errors.date ? "income-date-error" : undefined}
            className="h-10 rounded-lg text-sm"
          />
          {errors.date && (
            <p
              id="income-date-error"
              role="alert"
              className="text-xs text-destructive"
            >
              {errors.date}
            </p>
          )}
        </div>

        <fieldset className="flex flex-col gap-2">
          <legend className="text-xs font-medium">Payment channel</legend>
          <div className="flex flex-wrap gap-1.5">
            {paymentMethods.map((method) => (
              <label
                key={method}
                className="cursor-pointer rounded-lg border border-input px-3 py-2 text-xs transition-colors has-[:checked]:border-primary has-[:checked]:bg-primary has-[:checked]:text-primary-foreground"
              >
                <input
                  className="sr-only"
                  type="radio"
                  name="income-payment-method"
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
          <label htmlFor="income-notes" className="text-xs font-medium">
            Notes (optional)
          </label>
          <Input
            id="income-notes"
            placeholder="Anything to remember"
            value={draft.notes}
            onChange={(event) => onChange("notes", event.currentTarget.value)}
            className="h-10 rounded-lg text-sm"
          />
        </div>
      </div>

      <div className="flex gap-2 border-t p-4">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          className="h-10 flex-1 rounded-lg"
        >
          Cancel
        </Button>
        <Button type="submit" className="h-10 flex-1 rounded-lg">
          Save income
        </Button>
      </div>
    </form>
  );
};
