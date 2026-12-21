import { Navigate, Route, Routes } from "react-router-dom";
import { DashboardPage } from "@/pages/DashboardPage";
import { TransactionsPage } from "@/pages/TransactionsPage";
import { Header } from "@/components/Header";

export const Layout = () => (
  <>
    <Header />
    <main className="mx-auto w-full max-w-6xl px-6 py-8 md:px-8">
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/transactions" element={<TransactionsPage />} />
        <Route
          path="/expenses"
          element={<Navigate to="/transactions" replace />}
        />
      </Routes>
    </main>
  </>
);
