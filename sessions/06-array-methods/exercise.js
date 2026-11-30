/*
    ### 1. M1 Stage 3

    Due **before S7** now, not S6 — Stage 3 needs today's session. `filter`, `map`, `find` with a not-found check. See the M1 brief.
        // Done, please see the app.js and associated files in the milestones/expense-tracker-starter folder for this work.

    ### 2. Parsons

    Goal output: `[ 'Pen', 'Bag' ]` — names of in-stock products.

    A   const available = products.filter((product) => product.inStock);
    B   const names = available.map((product) => product.name);
    C   console.log(names);
    X   const names = products.map((product) => product.inStock);
    Y   const available = products.filter((product) => product.name);

    **Submit in `#lvl-2-homework-or-exercise-subm` before the next session.**

    Stuck? _"I got stuck at \_\_\_ and here's what I tried"_ is a great question — post it.

        // Answer: ABC.
*/

products = [
    { name: "Paper", inStock: false },
    { name: "Pen", inStock: true },
    { name: "Book", inStock: false },
    { name: "Bag", inStock: true },
    { name: "Pencil", inStock: false },
];

const available = products.filter((product) => product.inStock); // A
const names = available.map((product) => product.name); // B
console.log(names); // C