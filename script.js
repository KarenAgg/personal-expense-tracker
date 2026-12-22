"use strict";

const sampleTransactions = [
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

const savedTransactions = localStorage.getItem("transactions");

let transactions =
  savedTransactions === null
    ? [...sampleTransactions]
    : JSON.parse(savedTransactions);

// ===== DOM ELEMENTS =====

const incomeDisplay = document.querySelector("#total-income");
const expenseDisplay = document.querySelector("#total-expenses");
const balanceDisplay = document.querySelector("#balance");
const listTransaction = document.querySelector("#transaction-list");

const formTransaction = document.querySelector("#transaction-form");
const inputDescription = document.querySelector("#description");
const inputAmount = document.querySelector("#amount");
const selectType = document.querySelector("#type");
const selectCategory = document.querySelector("#category");
const inputDate = document.querySelector("#date");
const formError = document.querySelector("#form-error");

// ===== CALCULATIONS =====

/**
 * Calculates the total amount of transactions of a given type.
 * @param {string} type - Transaction type: "income" or "expense"
 * @returns {number} The sum of all matching amounts
 */

function init() {
  setDefaultDate();
  formTransaction.addEventListener("submit", handleSubmit);
  listTransaction.addEventListener("click", handleDelete);
  render();
}

function calculateTotal(type) {
  const totalAmount = transactions
    .filter((transaction) => transaction.type === type)
    .reduce((acc, cur) => acc + cur.amount, 0);

  return totalAmount;
}

function calculateBalance() {
  return calculateTotal("income") - calculateTotal("expense");
}

function renderSummary() {
  incomeDisplay.textContent = formatCurrency(calculateTotal("income"));
  expenseDisplay.textContent = formatCurrency(calculateTotal("expense"));
  balanceDisplay.textContent = formatCurrency(calculateBalance());
}

function createCell(text) {
  const cell = document.createElement("td");
  cell.textContent = text;
  return cell;
}

function renderTransactions() {
  listTransaction.innerHTML = "";

  if (transactions.length === 0) {
    if (transactions.length === 0) {
      const emptyRow = document.createElement("tr");
      const emptyCell = document.createElement("td");

      emptyCell.colSpan = 5;
      emptyCell.textContent = "No transactions yet.";
      emptyCell.classList.add("empty-message");

      emptyRow.appendChild(emptyCell);
      listTransaction.appendChild(emptyRow);
      return;
    }
  }

  const sortedTransactions = [...transactions].sort(
    (a, b) => new Date(b.date) - new Date(a.date),
  );

  sortedTransactions.forEach((transaction) => {
    const row = document.createElement("tr");

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "×";
    deleteButton.classList.add("delete-btn");
    deleteButton.dataset.id = transaction.id;
    deleteButton.setAttribute("aria-label", "Delete transaction");

    const actionCell = document.createElement("td");
    actionCell.append(deleteButton);

    const amountCell = createCell(formatCurrency(transaction.amount));
    amountCell.classList.add(transaction.type);

    row.append(
      createCell(transaction.description),
      createCell(transaction.category),
      createCell(formatDate(transaction.date)),
      amountCell,
      actionCell,
    );
    listTransaction.appendChild(row);
  });
}

function render() {
  renderSummary();
  renderTransactions();
}

function setDefaultDate() {
  inputDate.value = new Date().toLocaleDateString("en-CA");
}

// ===== FORMATTING =====
// Format only for display; keep raw numbers in calculations

function formatCurrency(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);
}

function formatDate(date) {
  return new Intl.DateTimeFormat("en-US", {
    month: "numeric",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));
}

// ===== EVENT HANDLERS =====

function handleSubmit(event) {
  event.preventDefault();

  const description = inputDescription.value.trim();
  const amount = Number(inputAmount.value);
  const type = selectType.value;
  const category = selectCategory.value;
  const date = inputDate.value;

  const errorMessage = validateTransaction(description, amount, date);

  if (errorMessage) {
    formError.textContent = errorMessage;
    return;
  }

  formError.textContent = "";

  const newTransaction = {
    id: Date.now(),
    description,
    amount,
    type,
    category,
    date,
  };

  transactions.push(newTransaction);

  saveTransactions();
  render();
  reset();
}

function handleDelete(event) {
  if (!event.target.classList.contains("delete-btn")) {
    return;
  }

  confirm("Delete this transaction?");

  const id = Number(event.target.dataset.id);
  transactions = transactions.filter((transaction) => transaction.id !== id);

  saveTransactions();
  render();
}

/**
 * Validates the form data before creating a transaction.
 * @param {string} description
 * @param {number} amount
 * @param {string} date
 * @returns {string} An error message, or an empty string if everything is valid
 */
function validateTransaction(description, amount, date) {
  if (description === "") {
    return "Please enter a description.";
  }

  if (Number.isNaN(amount) || amount <= 0) {
    return "Amount must be greater than zero.";
  }

  if (date === "") {
    return "Please select a date.";
  }

  return "";
}

function reset() {
  formTransaction.reset();
  setDefaultDate();
  inputDescription.focus();
}

function saveTransactions() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

init();
