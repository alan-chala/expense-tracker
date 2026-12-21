import { create } from "zustand";

const getCurrentMonth = () => {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
};

type DashboardState = {
  selectedMonth: string;
  setSelectedMonth: (month: string) => void;
};

export const useDashboardStore = create<DashboardState>((set) => ({
  selectedMonth: getCurrentMonth(),
  setSelectedMonth: (selectedMonth) => set({ selectedMonth }),
}));
