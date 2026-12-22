// Expense Tracker — your app for the whole course.
//
// Part 1 (session 6): data + functions, console only.
// Part 2 (session 9): a screen, and add / mark paid / delete.
// Part 3 (session 11): survives a refresh, and fetches live data.
//
// Start here, after session 4:
//
// Design check — answer these in a comment before writing any code.
//   1. What shape is an expense? Write one example.
//   2. What do you want to find out about your expenses?

/*
    Design check answers:
        1. An expense is an object with various properties, and all tasks are stored within an array of objects.
            ex; task = { name: "foo", amount: 100, recurring: false, paid: false, category: "entertainment" }
        2. 
*/

// Example of the shape, from the brief:
//   { label: "Internet", amount: 45, category: "home", isPaid: false }

// M1 Stage 1 — start now, after Session 4
    // - [X] **Design check** at the top of your file, as a comment: what shape is an expense, in plain English — and one example expense
    // - [X] An array of **at least 5 expenses**. Each needs at least:
    //   - a label (text)
    //   - an amount (a **number** — not `"45"`)
    //   - a category (text)
    //   - whether it's paid (a boolean)
    // - [X] Mix it up: some paid, some unpaid, at least 2 categories, at least one over $100
    // - [X] `describeExpense(expense)` — **returns** a sentence about one expense, like `Internet — $45 (home, unpaid)`
    // - [X] `getPriority(expense)` — **returns** a label using `if` / `else if`: `"Paid"` for paid expenses, `"Pay first"` for unpaid ones over $100, `"Unpaid"` for the rest. **Add a comment explaining why your checks are in that order**
    // - [X] Output: log `describeExpense` and `getPriority` for a few expenses, by index — `expenses[0]`, `expenses[1]`…

// ### M1 Stage 2 — after Session 5 (loops)
    // - [X] Replace the by-index lines with a **loop** that describes every expense
    // - [X] `getTotal(expenses)` — **returns** the total of all amounts
    // - [X] `getUnpaidTotal(expenses)` — **returns** the total still to pay
    // - [X] Use **destructuring** at least once

/*
    Feedback after M1 Stage 1:

    • M1 Stage 1 (design check): the comment at the top still has the starter questions. Add your own answer: the shape of an expense in plain English, plus one example.
    I added an answer to this question in the comment starting line 13.
    [DONE]

    • M1 Stage 1 (getPriority): it returns the right labels, but the brief asks for a comment explaining why your checks are in that order.
    I added a comment to explain the order I chose on line 81.
    [DONE]

    • M1 Stage 2 (loops): all three loops use for(expense of expenses) with nothing in front of expense. What keyword belongs there?
    [DONE]
    This was similar to the issue I had with Session 5 Loops and Destructuring. I am missing the "const" keyboard that comes before X in for(X of Y). This is needed to properly scope the variable X that you're using as the individual items in the collection Y. This has been updated in the code below.

    • M1 Stage 2 (output): getTotal and getUnpaidTotal are written but never used in the output section, so the totals never show.
    I added output lines on lines 141 and 142 to show the total and unpaid total after the individual task description output.
    [DONE]
*/

// ### M1 Stage 3 — after Session 6 (array methods), due before Session 7
    // - [X] `getUnpaid(expenses)` — **returns** a new array of only the unpaid expenses, using `filter`
    // - [X] `getLabels(expenses)` — **returns** an array of just the labels, using `map`
    // - [X] `findExpense(expenses, label)` — **returns** the expense with that label, using `find`
    // - [X] Your output handles `findExpense` finding **nothing** — search for something that isn't there, and show a sensible message instead of crashing
    // - [X] Rewrite at least one of your Stage 2 loops with an array method, if one fits. Keep a `for...of` for any sum — that's fine

// ### M2 Stage 1
    // - [X] Three files: `index.html`, `style.css`, `app.js`, with `<script src="app.js" defer></script>`
    // - [X] Your M1 expenses array, with **an `id` added to every expense** (just number them 1, 2, 3 for now)
    // - [X] `createExpenseElement(expense)` — **destructure in the parameters**, return **one** `<li>`. It does not touch the page
    // - [X] `render()` — clears the list, loops the data, appends one element per expense
    // - [X] **One CSS class** that changes how paid expenses look — faded, a different edge, whatever you like. JavaScript adds the class; CSS decides the look (the empty `.paid` rule in the starter file is where it goes)
    // - [X] A **summary line** on the page: how much is still unpaid, and how many expenses there are. Reuse your M1 functions
    // - [X] An **empty state**: with no expenses, the list is empty and the summary says something sensible
    // - [X] `render()` called once at the bottom

/*
    Feedback after M2 Stage 1:

    • M1 Stage 3 (output): getUnpaid, getLabels and findExpense are written but never called in the output section, so nothing shows a search for an expense that isn't there. Also, findExpense returns a text message when nothing matches, so any code using the result can't easily tell a real expense from "not found". What does find give back when there's no match, and where could an if check for that before you log?
    I added test outputs for getUnpaid, getLabels, and findExpenses. Find expenses searches for something that I know is not one of the expense labels. It now returns what the find array method returns, which returns "undefined" when it cannot find a match that meets the given criteria. You could then check if findExpenses is "undefined" or not in a function like render to see if a result should be displayed or if you need to display a status message notifying the user that there is no result found.
    [DONE]

    • M1 Stage 3 (getUnpaidTotal): map is being used to add up a total. map is for building a new array, and the one it builds here gets thrown away because the callback doesn't return anything. The brief says to keep a for...of for sums. Which of your Stage 2 loops goes through the list to do something with each expense instead of adding numbers?
    getUnpaidTotal, I reverted the function to remove map, and then edited it to use a filter first to get all of the unpaid expenses, and then it uses the for...of loop to total unpaid expenses instead.
    [DONE]

    • M2 Stage 1 (summary): the summary shows the total and the unpaid amount, but not how many expenses there are. Which property of an array tells you how many items it holds?
    The ".length" property of an array tells you how many items it hold. I added a total number of expenses count to the summary that preceeds the expense costs.
    [DONE]
*/

// ### M2 Stage 2
// - [X] A **form** on the page: what the expense was, how much, and a category
// - [X] Adding an expense:
//   - [X] Listen for the form's **`submit`**, not the button's click
//   - [X] `event.preventDefault()`
//   - [X] The amount must end up as a **number**, not a string
//   - [X] **Ignore empty input** — no blank expenses
//   - [X] New expenses get a **unique id**
//   - [X] Clear the inputs afterwards
// - [X] **Mark paid / unpaid** — a button on each expense that flips it
// - [X] **Delete** — a button on each expense that removes just that one
// - [X] Every one of those changes the data, then calls `render()`. **Nothing pokes at the page directly**
// - [X] Your file keeps the four sections: **data**, **data changes**, **drawing**, **listening**

// ## M3 Stage 1 — after Session 9, due Session 10
// - [X] Every change is saved: adding, marking paid, deleting
// - [X] On load, expenses come from storage, not a hard-coded array
// - [X] **A brand new visitor doesn't get a crash.** Test it: delete your key in DevTools → Application, then reload
// - [X] Amounts come back as **numbers**. Add one, refresh, check the total still adds up
// - [X] Order inside every data-change function: **change → save → render**

// ## M3 Stage 2 — after Session 10, due Session 11
// - [X] **One API call.** Suggested: convert your unpaid total into another currency with Frankfurter — free, no key, no sign-up:
//       `https://api.frankfurter.dev/v1/latest?base=USD&symbols=EUR`
//       **Open that URL in your browser first** and look at the shape before writing any code
// - [X] Triggered by something the user does — a button, usually
// - [X] A **loading message** while it's waiting
// - [X] An **error message** if it fails, and the app still works afterwards
// - [X] The loading and error messages are **part of your data**, shown by `render()` — not poked into the page
// - [X] If the data you get back isn't in your app's shape, **translate it** before using it

// ---------- data ----------

// M1 Stage 1
// M2 Stage 2, const to let for adding and removing.
// M3 Stage 1, commenting this out and using either empty for new or expenses loaded from localStorage
// let expenses = [
//     { /* M2 Stage 1 */ id: 0, label: "Cell Phone", amount: 15, category: "utility", paid: true },
//     { /* M2 Stage 1 */ id: 1, label: "Internet", amount: 80, category: "utility", paid: false },
//     { /* M2 Stage 1 */ id: 2, label: "Car Repairs", amount: 150, category: "emergency", paid: true },
//     { /* M2 Stage 1 */ id: 3, label: "Laptop Charger", amount: 50, category: "personal", paid: true },
//     { /* M2 Stage 1 */ id: 4, label: "Video Game Console", amount: 400, category: "personal", paid: false },
// ];

// M3 Stage 1
let expenses = [];
let currency = "USD";

// M2 Stage 1
const summaryElem = document.getElementById("summary");
// M3 Stage 2
const totalNumLabel = document.getElementById("total-number");
const totalAmountLabel = document.getElementById("total-amount");
const unpaidLabel = document.getElementById("unpaid-amount");

const listContainer = document.getElementById("expense-list");

// M2 Stage 2
const addExpenseForm = document.getElementById("add-expense");
const addExpenseName = document.getElementById("name");
const addExpenseAmount= document.getElementById("amount");
const addExpenseCat = document.getElementById("category");

// M3 Stage 2
const currencyButton = document.getElementById("currency-btn");
const currencyStatus = document.getElementById("currency-status");

// ---------- functions ----------

// M3 Stage 1
function loadExpenses() {
    const expensesData = localStorage.getItem("expensesData");
    const currencyData = localStorage.getItem("currency");

    if(null === expensesData) {
        // Do nothing
    } else {
        expenses = JSON.parse(localStorage.getItem("expensesData"));
    }

    if(null === currencyData) {
        // Do nothing
    } else {
        currency = currencyData;
        if(currency === "EUR") currencyButton.textContent = "Show in Dollars";
    }
}

// M3 Stage 1
function saveExpenses() {
    localStorage.setItem("expensesData", JSON.stringify(expenses));
    localStorage.setItem("currency", currency);
}

// M3 Stage 2
function formatNumber(number) {
    return `$${number.toFixed(2)}`; 
}

// M3 Stage 2
async function convertUnpaidCurrency() {
    // If this is displaying Euros, do the conversion
    const eurosFetch = async () => {
        currencyStatus.textContent = "Loading...";
        const url = `https://api.frankfurter.dev/v1/latest?base=USD&symbols=EUR&amount=${Number(getUnpaidTotal(expenses))}`;

        try {
            const response = await fetch(url);

            if (!response.ok) {
                setTimeout(() => {
                    currencyStatus.textContent = `❌ Error: ${response.status}`;
                }, 500);
                throw new Error(`Response status: ${response.status}`);
            }

            setTimeout(() => {
                currencyStatus.textContent = `✓ Success!`;
            }, 500);

            return response.json();
        } catch (error) {
            setTimeout(() => {
                currencyStatus.textContent = `❌ Error: ${error.message}`;
            }, 500);

            console.error(error.message);
        }
    }

    const eurosData = await eurosFetch();
    const euros = Number(eurosData.rates.EUR).toFixed(2);
    unpaidLabel.textContent = `Unpaid Amount: €${euros}`;
}

function toggleCurrency() {
    if(currency === "USD") {
        currencyButton.textContent = "Show unpaid total in Dollars";
        currency = "EUR";
        convertUnpaidCurrency();
    } else {
        currencyButton.textContent = "Show in Euros";
        currencyStatus.textContent = "USD ($)";
        currency = "USD";
    }

    saveExpenses();
    render();
}

// M3 Stage 2
currencyButton.addEventListener("click", toggleCurrency);

// M1 Stage 1
function describeExpense(expense) {
    return `${expense.label} — ${expense.amount} (${expense.category}, ${getPriority(expense)})`;
}

// M1 Stage 1
function getPriority(expense) {
    // Why this order: You want to order high priority items first. If you looked for just unpaid items first, you wouldn't be able to check the amount, which is the other condition that determines high priority. Then, after high priority was checked for, there is only paid and unpaid. I checked for paid because I like checking for truthy values instead of using ! operators whenever possible. And then the last item is just an else because if it's not high priority but isn't paid, then it's a normal unpaid item.
    if(expense.amount > 100 && !expense.paid) {
        return "Pay first";
    } else if(expense.paid) {
        return "Paid";
    } else {
        return "Unpaid";
    }
}

// M1 Stage 2
function getTotal(expenses) {
    let total = 0;

    for(const expense of expenses) {
        const { amount } = expense;
        total += amount;
    }

    return total;
}

// M1 Stage 2
function getUnpaidTotal(expenses) {
    let unpaidTotal = 0;
    const unpaidExpenses = expenses.filter((expense) => expense.paid === false);

    for(const expense of unpaidExpenses) {
        const { amount } = expense;
        unpaidTotal += amount;
    }

    return unpaidTotal;
}

// M1 Stage 3
function getUnpaid(expenses) {
    return expenses.filter((expense) => expense.paid === false);
}

function getLabels(expenses) {
    return expenses.map((expense) => expense.label);
}

function findExpense(expenses, label) {
    // Updated to just return the result of find, which is undefined when no match is found.
    return expenses.find((expense) => expense.label === label);
}

// M2 Stage 1
function createExpenseElement({id, label, amount, category, paid}, priority) {
    const newExpenseElem = document.createElement("li");
    newExpenseElem.textContent = `${label} — ${formatNumber(amount)} (${category}, ${priority})`;

    // M2 Stage 2
    const paidButton = document.createElement("button");
    paidButton.addEventListener("click", () => { togglePaidStatus(id); });
    newExpenseElem.append(paidButton);

    // M2 Stage 2
    const delButton = document.createElement("button");
    delButton.textContent = "Delete Expense";
    delButton.addEventListener("click", () => { deleteExpense(id); });
    newExpenseElem.append(delButton);

    if(paid) {
        newExpenseElem.classList.add("paid");
        // M2 Stage 2
        paidButton.textContent = "Mark Unpaid";
    } else {
        // M2 Stage 2
        paidButton.textContent = "Mark Paid";
    }

    return newExpenseElem;
}

// M2 Stage 1
function setSummary(expenses) {
    if(expenses.length > 0) {
        totalNumLabel.textContent = `${expenses.length} Expenses`;
        totalAmountLabel.textContent = `Total Amount: ${formatNumber(getTotal(expenses))}`;
        if(currency === "USD") unpaidLabel.textContent = `Unpaid Amount: ${formatNumber(getUnpaidTotal(expenses))}`;
    } else {
        totalLabel.textContent = "No Expenses Yet, Add An Expense To Get Started";
        paidLabel.textContent = "";
        unpaidLabel.textContent = "";
    }
}

function render() {
    // clear the list
    listContainer.textContent = "";
    // summaryElem.textContent = "";

    // Check for empty state
    if(expenses.length > 0) {
        // loop data
        expenses.forEach((expense) => {
            // appends new list elements
            listContainer.append(createExpenseElement(expense, getPriority(expense)));
        });
    } else {
        // empty state
    }

    setSummary(expenses);
    if(currency === "EUR") convertUnpaidCurrency();

    return null;
}

// M2 Stage 2
addExpenseForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if(addExpenseName.value.trim() !== "") {
        expenses.push({
            id: Date.now(),
            label: addExpenseName.value,
            amount: Number(addExpenseAmount.value),
            category: addExpenseCat.value,
            paid: false
        });

        clearAddExpenseFromInputs();
        // M3 Stage 1
        saveExpenses();
        render();
    } else {
        alert("Must Provide a Name for Expenses");
    }
});

// M2 Stage 2
function clearAddExpenseFromInputs() {
    addExpenseName.value = "";
    addExpenseAmount.value = "";
    addExpenseCat.value = "";
}

// M2 Stage 2
function togglePaidStatus(id) {
    const expense = expenses.find((expense) => expense.id === id);
    expense.paid = !expense.paid;

    // M3 Stage 1
    saveExpenses();

    render();
}

// M2 Stage 2
function deleteExpense(id) {
    expenses = expenses.filter((expense) => expense.id !== id);

    // M3 Stage 1
    saveExpenses();

    render();
}

// M3 Stage 1
function init() {
    loadExpenses();
    render();
}

// ---------- output ----------

// M1 Stage 1
// console.log(describeExpense(expenses[0]));
// console.log(getPriority(expenses[0]));
// console.log("-----");
// console.log(describeExpense(expenses[1]));
// console.log(getPriority(expenses[1]));
// console.log("-----");
// console.log(describeExpense(expenses[2]));
// console.log(getPriority(expenses[2]));
// console.log("-----");
// console.log(describeExpense(expenses[3]));
// console.log(getPriority(expenses[3]));
// console.log("-----");
// console.log(describeExpense(expenses[4]));
// console.log(getPriority(expenses[4]));
// console.log("-----");

// M1 Stage 2 Test Output
for(const expense of expenses) {
    console.log(describeExpense(expense));
}
console.log("Total:", getTotal(expenses));
console.log("Unpaid:", getUnpaidTotal(expenses));

// M1 Stage 3 Test Output
console.log("Expense Labels:", getLabels(expenses));
console.log("Unpaid Expenses:", getUnpaid(expenses));
console.log(findExpense(expenses, "Car Insurance"));

// M2 Stage 1
// render();

// M3 Stage 1
init();