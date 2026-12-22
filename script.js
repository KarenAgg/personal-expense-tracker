"use strict";

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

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
