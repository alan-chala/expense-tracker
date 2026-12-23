# Expense Tracker

## Description

Expense Tracker is a browser-based app for keeping track of personal income and expenses. It includes a monthly dashboard with spending and cash-flow summaries, plus a transaction list for adding, editing, searching, filtering, and deleting entries. The app starts with sample expenses so the dashboard has data to display.

## Technologies

- React 19 and TypeScript
- Vite for local development and production builds
- Zustand for state management and browser storage
- Zod for income and expense form validation
- React Router for page navigation
- Recharts for dashboard charts
- Tailwind CSS and reusable UI components for styling

## Installation

You need Node.js and npm installed.

```bash
git clone https://github.com/alan-chala/expense-tracker.git
cd expense-tracker
npm install
npm run dev
```

Open the local URL printed by Vite in your terminal. To create and preview a production build, run `npm run build` and then `npm run preview`.

No environment variables are required. Transactions are stored in the browser's local storage; there is no backend service.

## Project structure

```text
public/                 Static assets, including the app icon and preview image
src/
  components/           Shared layout, navigation, and UI components
  features/
    dashboard/          Monthly dashboard state, calculations, and charts
    expenses/           Expense types, validation, state, and form
    income/             Income types, validation, state, and form
    transactions/       Combined transaction types, filters, and table
  pages/                Dashboard and transactions pages
  App.tsx               App shell rendered inside the router
  main.tsx              React entry point and router setup
  index.css             Global styles and Tailwind setup
index.html              HTML entry point and page metadata
package.json            Dependencies and npm scripts
vite.config.ts          Vite, React, Tailwind, and source alias configuration
```

## How it works

`main.tsx` mounts the app inside React Router. `Layout` provides the shared header and maps `/` to the dashboard and `/transactions` to the transaction manager.

On the transactions page, a user submits the income or expense form. The relevant Zustand store validates the draft with Zod, adds or updates the transaction, and persists the data in local storage. The page subscribes to store changes, so the list updates immediately. Search, month, and transaction-type filters are applied to a combined income-and-expense list before pagination.

The dashboard reads both stores through `useDashboardData`. It calculates the selected month's totals, daily and category summaries, recent expenses, and six-month cash flow; the page then displays these results as cards, lists, and charts. The selected dashboard month is kept in a separate Zustand store.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run build` | Run the TypeScript project build, then create the production bundle. |
| `npm run lint` | Check the code with Oxlint. |
| `npm run preview` | Serve the production build locally for review. |

## Screenshots

![alt text](public/preview-image-1.png)

![alt text](public/preview-image-2.png)
