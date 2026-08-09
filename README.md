# Expense Logger

This expense logger is built using HTML and Vanilla JS. Users can log expenses under pre-defined categories, view them in a running list, filter by category, and see running totals.

## Features

- **Add Expense** - Log expenses with a pre-defined category (living expenses, food, transportation, personal care, health care, entertainment, debt payments, savings & investment, miscellaneous), an amount, and a description
- **Input Validation** - Required fields and a positive numeric amount are enforced before an expense can be added
- **Filter Expenses** - View all logged expenses, or narrow the list to a single category via a dropdown filter
- **Running Total** - Displays the total of all logged expenses, or the total for the currently filtered category
- **Type-Safe DOM Access** - a reusable generic helper (`getElement<T>`) verifies each DOM element exists and is the correct type at runtime, throwing an error immediately if an element is missing

## Tech / Tools

- HTML + TypeScript
- Prettier + ESLint

## Setup

```bash
git clone git@github.com:jagonosalexandra/expense-logger.git
cd expense-logger
npm install
npm run build
```

## Usage
Open `index.html` directly in a browser, or serve it locally (e.g. via the VS Code Live Server extension)
