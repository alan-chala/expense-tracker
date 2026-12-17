import { Route, Routes } from "react-router-dom";
import { DashboardPage } from "@/pages/DashboardPage";
import { ExpensesPage } from "@/pages/ExpensesPage";
import { Link, NavLink } from "react-router-dom";

const navigation = [
  { label: "Dashboard", to: "/" },
  { label: "Expenses", to: "/expenses" },
];

export const Layout = () => (
  <>
    <header className="flex h-14 items-center justify-between border-b bg-background px-6 font-sans">
      <Link to="/" className="font-mono text-base font-semibold">
        Expense Tracker
      </Link>
      <nav
        aria-label="Main navigation"
        className="flex items-center gap-5 text-xs"
      >
        {navigation.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              isActive
                ? "font-medium text-blue-600"
                : "text-muted-foreground hover:text-foreground"
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </header>
    <main className="mx-auto w-full max-w-6xl px-6 py-8 md:px-8">
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/expenses" element={<ExpensesPage />} />
      </Routes>
    </main>
  </>
);
