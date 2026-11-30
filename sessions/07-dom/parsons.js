// Session 07 — the line-ordering puzzle.

console.log("parsons.js running");

//  <h1>My Tasks</h1>
//   <ul id="task-list"></ul>

const list = document.getElementById("task-list");

const tasks = [
  { title: "Buy milk", isDone: false },
  { title: "Call bank", isDone: true },
];

// // Create one <li> for a task
function createTaskElement({ title, isDone }) {
  const item = document.createElement("li");

  item.textContent = isDone ? `✓ ${title}` : title;

  return item;
}

// A   function render() {
// B   list.textContent = "";
// C   tasks.forEach((task) => {
// D   list.append(createTaskElement(task));
// E   });
// F   }
// X   list.append(createTaskElement);

function render() { // A
    list.textContent = ""; // B
    tasks.forEach((task) => { // C
        list.append(createTaskElement(task)); // D
    }); // E
} // F

render();



//parsons problem 2 - The goal is to create a function that takes a task object, creates an HTML <li> element, adds a CSS class if the task is completed, and returns the element.

// HTML CODE:
//   <h1>My Tasks</h1>
//   <ul id="task-list"></ul>

// CSS CODE:
// .done {
//   text-decoration: line-through;
//   color: gray;
// }

const tasks2 = [
  { title: "Buy milk", isDone: true },
  { title: "Call bank", isDone: false },
  { title: "Study JavaScript", isDone: true },
];

const list2 = document.querySelector("#task-list");

// A   function createTaskElement({ title, isDone }) {
// B   const item = document.createElement("li");
// C   item.textContent = title;
// D   if (isDone) { item.classList.add("done"); }
// E   return item;
// F   }
// X   item.textContent = task.title;

function createTaskElement({ title, isDone }) { // A
  const item = document.createElement("li"); // B
  item.textContent = title; // C
  if (isDone) { item.classList.add("done"); } // D
  return item; // E
} // F
item.textContent = task.title; // X