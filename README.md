# Finance Dashboard UI

This project is a simple finance dashboard built to demonstrate how I approach UI design, component structuring, and state management on the frontend.

---

## Overview

This project simulates a basic finance dashboard where users can:

* View overall balance, income, and expenses
* Explore transactions with filtering and sorting
* Understand spending patterns using charts
* Switch between roles (Viewer / Admin) to see different UI behavior
* View simple insights based on transaction data

The main focus was to keep the UI clean and easy to use, without adding unnecessary complexity.

---

## Tech Stack

* React (Vite)
* Tailwind CSS
* Recharts (for charts)
* Context API (state management)
* LocalStorage (data persistence)

---

## Project Structure

The project is organized into:

* `components/` → reusable UI components (cards, charts, tables)
* `pages/` → main screens (Dashboard, Transactions, Insights)
* `context/` → global state (transactions, filters, role, dark mode)
* `data/` → mock transaction data
* `utils/` → helper functions (formatting, grouping)

---

## Features

### Dashboard

* Summary cards (Balance, Income, Expenses, Savings Rate)
* Balance trend chart (time-based)
* Spending breakdown by category

### Transactions

* Transaction list with date, amount, category, and type
* Search, filter, and sorting
* Admin can add new transactions

### Role-Based UI

* Viewer → read-only access
* Admin → can add transactions
* Role switching via UI toggle

### Insights

* Highest spending category
* Best saving month
* Month-over-month comparison
* Monthly income vs expenses chart

### State Management

Handled using Context API:

* Transactions
* Filters
* Role
* Dark mode

---

## Design Decisions

* Kept UI minimal and readable using Tailwind
* Used simple layouts and spacing for clarity
* Charts are kept focused and not overloaded
* Used mock data and localStorage instead of backend

---

## Setup Instructions

```bash
git clone https://github.com/zahidkhancodes/Finance_Dashboard_UI.git
cd Finance_Dashboard_UI
npm install
npm run dev
```

---

## Deployment

Live Demo: https://finance-dash-board-ui.netlify.app/

Repository: https://github.com/zahidkhancodes/Finance_Dashboard_UI.git

---

## Notes

* Uses mock data for simplicity
* Focus was on UI and frontend logic
* Not intended to be production-ready

---

## Future Improvements

* Edit/Delete transactions
* Backend integration
* Authentication
* More advanced analytics
* Export data (CSV/JSON)

---