# Personal Expense Tracker

A simple app to track daily income and expenses and see your balance at a glance. Built with vanilla JavaScript, with a focus on working with real data.

**[Live demo](https://karenagg.github.io/personal-expense-tracker/)**

![App demo](screenshots/demo.gif)

## Features

- Add income and expense transactions with description, amount, type, category and date
- Form validation with clear error messages
- Summary with total income, total expenses and balance
- Transactions sorted from newest to oldest
- Delete transactions, with a confirmation step
- Data saved in the browser with `localStorage`
- Sample data on the first visit and an empty state when there are no transactions
- Responsive layout for desktop and mobile

## Screenshots

### Desktop

![Desktop view](screenshots/screenshot-desktop.png)

### Mobile

<img src="screenshots/screenshot-mobile.png" alt="Mobile view" width="320" />

## Built with

- HTML5
- CSS3 with the BEM methodology
- JavaScript (ES6+), no frameworks or libraries
- `localStorage`
- `Intl.NumberFormat` and `Intl.DateTimeFormat`

## What I learned

- Using `filter` and `reduce` to turn an array of objects into totals
- Refactoring repeated code into one function with a parameter
- Creating DOM elements with JavaScript and keeping rendering separate from the data
- Handling clicks on dynamic elements with event delegation and `data-` attributes
- Saving and loading data with `JSON.stringify` and `JSON.parse`
- Avoiding time zone bugs when formatting dates

## Future improvements

- Filter by type, category and month
- Spending breakdown by category
- Edit a transaction
- Search by description
- Charts

## Running locally

```bash
git clone https://github.com/KarenAgg/personal-expense-tracker.git
```

Then open the folder with a local server, such as the Live Server extension for VS Code.

## Author

**Karen Agg**
