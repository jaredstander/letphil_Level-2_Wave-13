// ============================================================
// 🐛  localStorage — HOMEWORK  |  DEBUG TASKS
// ============================================================


// ----------------------------------------------------------
// 🟢 DEBUG 1 — Easy
// ----------------------------------------------------------
// This saves a task array to localStorage and reads it back.
// But tasks.length logs 1 instead of 3, and tasks[0] is a string.
// What's wrong?

const tasksToSave = [
  { id: 1, title: "Task A" },
  { id: 2, title: "Task B" },
  { id: 3, title: "Task C" }
];

localStorage.setItem("tasks", JSON.stringify(tasksToSave));

// const tasks = localStorage.getItem("tasks");
const tasks = JSON.parse(localStorage.getItem("tasks"));
console.log(tasks.length);   // logs a large number — wrong
console.log(tasks[0]);       // logs "{" — wrong, expected an object

// What's wrong ↓
/*
  When the item is set, it's stringified.
  But when it's retrieved on line 21, the string is not parsed back into JSON.
  So, the data loaded is just a string, not an object.
*/

// Your fix ↓
/*
  This line is added above on line 22 to replace the commented-out line on 21
  const tasks = JSON.parse(localStorage.getItem("tasks"));
*/

// ----------------------------------------------------------
// 🟡 DEBUG 2 — Medium
// ----------------------------------------------------------
// This function should save the task board state and show
// a save indicator. The save works but the indicator never appears.
// What's wrong?

function saveBoardState(taskList) {
  localStorage.setItem("board", JSON.stringify(taskList));

  const indicator = document.getElementById("save-indicator");
  indicator.classList.add("visible");

  setTimeout(function() {
    indicator.classList.remove("visible");
  }, 1500);
}

// The indicator element has this CSS:
// .save-indicator { opacity: 0; transition: opacity 0.3s; }
// .save-indicator.visible { opacity: 1; }
//
// saveBoardState() is being called from inside another function
// that also does heavy DOM work immediately after.
// Think about what could prevent the class from taking visual effect.

// What's wrong ↓
/*
  I have to be honest, if you run `saveBoardState(tasks)` in the console, the save indicator works fine.
  I don't see an issue with this other than the function not being called.
  (I don't see the function called anywhere in this file, only declared.)
*/

// Your fix — conceptual explanation is enough here ↓
/*
  saveBoardState(taskList) would need to be called somewhere.
  Perhaps it can be added to the loadAndRender function?
*/

// ----------------------------------------------------------
// 🔴 DEBUG 3 — Hard
// ----------------------------------------------------------
// This loads tasks and renders them.
// It crashes on first load AND has a second bug that causes
// duplicate tasks on every subsequent load.
// Find both bugs.

let taskList = [];

function loadAndRender() {
  const raw = localStorage.getItem("boardTasks");
  taskList  = JSON.parse(raw);

  // My fix:
  const todoListElem = document.getElementById("list-todo");
  todoListElem.innerHTML = "";

  taskList.forEach(function(task) {
    const li = document.createElement("li");
    li.textContent = task.title;
    // My fix:
    // document.getElementById("list-todo").appendChild(li);
    todoListElem.appendChild(li);
  });
}

// Saving some tasks so the second bug can be demonstrated:
localStorage.setItem("boardTasks", JSON.stringify([
  { id: 1, title: "Task A", status: "todo" },
  { id: 2, title: "Task B", status: "todo" }
]));

loadAndRender();
loadAndRender(); // called again — what happens?

// Bug 1 (crash on first load) ↓

// Bug 2 (duplicates) ↓
/*
  The loadAndRender() function doesn't clear the todo list element.
  That means every time loadAndRender is called, the tasks are appended to the existing list.
*/

// Your fix ↓
/*
  For Bug 1, I am at a loss. I don't see any crash on first load.
  My best guess is that there is no null check so it might try to load null as tasks.
  However, I don't see that when running the code without the fixes I applied.

  For Bug 2, on line 92 I declared a variable for the todo list.
  On line 93, I set the innerHTML to "" in order to clear it.
  (On line 100, I also replace the getElementId call with the variable name I declared.)
*/