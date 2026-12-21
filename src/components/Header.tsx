import { NavLink, Link } from "react-router-dom";

const navigation = [
  { label: "Dashboard", to: "/" },
  { label: "Transactions", to: "/transactions" },
];

export const Header = () => {
  return (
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
  );
};
