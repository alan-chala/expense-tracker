import type { FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type BudgetFormProps = {
  value: string;
  error: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  onCancel: () => void;
};

export const BudgetForm = ({
  value,
  error,
  onChange,
  onSubmit,
  onCancel,
}: BudgetFormProps) => {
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
      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <label htmlFor="monthly-budget" className="text-xs font-medium">
          Monthly budget
        </label>
        <div className="relative">
          <span className="absolute top-1/2 left-3 -translate-y-1/2 text-sm">
            $
          </span>
          <Input
            id="monthly-budget"
            type="number"
            min="0.01"
            step="0.01"
            inputMode="decimal"
            placeholder="0"
            value={value}
            onChange={(event) => onChange(event.currentTarget.value)}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "monthly-budget-error" : undefined}
            className="h-10 rounded-lg pl-7 text-sm"
          />
        </div>
        {error && (
          <p
            id="monthly-budget-error"
            role="alert"
            className="text-xs text-destructive"
          >
            {error}
          </p>
        )}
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
          Save budget
        </Button>
      </div>
    </form>
  );
};
