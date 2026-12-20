import type { Income } from "./types";

export const sortIncomeByDate = (incomes: Income[]) =>
  [...incomes].sort((a, b) => b.date.localeCompare(a.date));
