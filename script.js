"use strict";

// ===== DATA =====

const transactions = [
  {
    id: 1,
    description: "Salary",
    amount: 3200,
    type: "income",
    category: "Salary",
    date: "2026-12-05",
  },
  {
    id: 2,
    description: "Groceries",
    amount: 150.9,
    type: "expense",
    category: "Food",
    date: "2026-12-16",
  },
  {
    id: 3,
    description: "Rent",
    amount: 1100,
    type: "expense",
    category: "Housing",
    date: "2026-12-10",
  },
  {
    id: 4,
    description: "Uber to downtown",
    amount: 23.5,
    type: "expense",
    category: "Transport",
    date: "2026-12-12",
  },
  {
    id: 5,
    description: "Electricity bill",
    amount: 189.35,
    type: "expense",
    category: "Bills",
    date: "2026-12-08",
  },
  {
    id: 6,
    description: "Freelance website",
    amount: 600,
    type: "income",
    category: "Other",
    date: "2026-12-14",
  },
  {
    id: 7,
    description: "Pharmacy",
    amount: 47.8,
    type: "expense",
    category: "Health",
    date: "2026-12-11",
  },
  {
    id: 8,
    description: "Movie tickets",
    amount: 56,
    type: "expense",
    category: "Entertainment",
    date: "2026-12-13",
  },
  {
    id: 9,
    description: "New sneakers",
    amount: 279.99,
    type: "expense",
    category: "Shopping",
    date: "2026-11-28",
  },
  {
    id: 10,
    description: "Salary",
    amount: 3200,
    type: "income",
    category: "Salary",
    date: "2026-11-05",
  },
  {
    id: 11,
    description: "Bakery",
    amount: 18.4,
    type: "expense",
    category: "Food",
    date: "2026-11-20",
  },
  {
    id: 12,
    description: "Internet bill",
    amount: 99.9,
    type: "expense",
    category: "Bills",
    date: "2026-11-15",
  },
];

// ===== CALCULATIONS =====

function calculateIncome() {
  const incomeTransactions = transactions.filter(function (transaction) {
    return transaction.type === "income";
  });

  const totalIncome = incomeTransactions.reduce(function (acc, cur) {
    return acc + cur.amount;
  }, 0);

  return totalIncome;
}

console.log(calculateIncome());

//CALCULATE EXPENSES

function calculateExpenses() {
  const expenseTransactions = transactions.filter(function (transaction) {
    return transaction.type === "expense";
  });

  const totalExpenses = expenseTransactions.reduce(function (acc, cur) {
    return acc + cur.amount;
  }, 0);

  return totalExpenses;
}

// ===== FORMATTING =====
// Format only for display; keep raw numbers in calculations

function formatCurrency(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);
}

console.log(formatCurrency(calculateExpenses()));
