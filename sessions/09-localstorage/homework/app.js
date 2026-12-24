// ============================================================
// 🏠  localStorage — HOMEWORK
// ============================================================
// Mini Project: Persistent Task Board
//
// The Task Board from Event Listeners — now with persistence.
// Every change is saved to localStorage automatically.
// Refreshing the page restores exactly where the user left off.
//
// STORAGE KEY: "taskBoardData"
// Store the full tasks array under this key.
// ============================================================

// ============================================================
// DEFAULT TASKS — used only when nothing is saved yet
// ============================================================
const defaultTasks = [
  {
    id: 1,
    title: "Design landing page",
    assignee: "Alex",
    priority: "high",
    status: "todo",
  },
  {
    id: 2,
    title: "Set up project repo",
    assignee: "Sofia",
    priority: "high",
    status: "done",
  },
  {
    id: 3,
    title: "Write API docs",
    assignee: "Liam",
    priority: "medium",
    status: "inprogress",
  },
  {
    id: 4,
    title: "Fix login bug",
    assignee: "Alex",
    priority: "high",
    status: "inprogress",
  },
  {
    id: 5,
    title: "Add dark mode",
    assignee: "Maya",
    priority: "low",
    status: "todo",
  },
];

// This is your working tasks array — start it empty.
// loadTasks() will fill it from localStorage (or from defaultTasks).
let tasks = [];

// Stretch Goals
let priotiyFilter = null;

// ----------------------------------------------------------
// TASK 1 — saveTasks
// ----------------------------------------------------------
// Declare a function called saveTasks.
// No parameters.
//
// Inside:
//   1. Save tasks to localStorage:
//      localStorage.setItem("taskBoardData", JSON.stringify(tasks))
//
//   2. Flash the save indicator:
//      Select #save-indicator
//      Add class "visible"
//      After 1500ms, remove class "visible":
//        setTimeout(function() {
//          saveIndicator.classList.remove("visible");
//        }, 1500);
//
// This function will be called after EVERY change.

function saveTasks() {
  localStorage.setItem("taskBoardData", JSON.stringify(tasks));

  const saveIndicator = document.getElementById("save-indicator");
  saveIndicator.classList.add("visible");

  setTimeout(function() {
    saveIndicator.classList.remove("visible");
  }, 1500);
}

// ----------------------------------------------------------
// TASK 2 — loadTasks
// ----------------------------------------------------------
// Declare a function called loadTasks.
// No parameters. Returns nothing — populates the tasks array.
//
// Inside:
//   1. const raw = localStorage.getItem("taskBoardData")
//
//   2. IF raw is null (nothing saved yet):
//      Set tasks = [...defaultTasks]  (copy the defaults)
//      Call saveTasks() to save them immediately
//      Return early
//
//   3. ELSE:
//      Set tasks = JSON.parse(raw)
//
// ⚠️  Always check for null before parsing.

function loadTasks() {
  const raw = localStorage.getItem("taskBoardData");

  if(raw === null) {
    tasks = [...defaultTasks];
    return false;
  } else {
    tasks = JSON.parse(raw);
    return true;
  }
}

// ----------------------------------------------------------
// TASK 3 — createTaskCard (returns a DOM element)
// ----------------------------------------------------------
// Carried from Event Listeners — same structure, restated here
// so you don't have to flip back to that file.
// Parameter: task (object)
//
// Build and return a <li> with:
//   1. class "task-card"
//      dataset.id = task.id
//      dataset.priority = task.priority
//   2. A title <p class="task-title"> — textContent: task.title
//   3. A meta <div class="task-meta"> with two spans:
//      a) priority span — textContent: task.priority.toUpperCase()
//         add class: "priority-" + task.priority
//         (e.g. class="priority-high" for high priority)
//      b) assignee span — textContent: "👤 " + task.assignee
//   4. An actions <div class="card-actions"> with two buttons:
//      a) <button class="complete-btn"> textContent: "✅ Complete"
//      b) <button class="remove-btn">   textContent: "🗑️ Remove"
//   5. If task.status === "done" → add class "completed" to the <li>
//   6. Append title, meta, and actions to the <li>
//
// Return the <li> — do NOT append it here.

function createTaskCard(task) {
  // Create list item
  const taskCard = document.createElement("li");
  taskCard.classList.add("task-card");
  taskCard.dataset.id = task.id;
  taskCard.dataset.priority = task.priority;

  // Set status
  if(task.status === "done") {
    taskCard.classList.add("completed");
  }

  // Create the title element
  const taskTitle = document.createElement("p");
  taskTitle.classList.add("task-title");
  taskTitle.textContent = task.title;

  // Create the meta info element
  const taskMeta = document.createElement("div");
  taskMeta.classList.add("card-meta");

  // Create the priority span
  const taskPriority = document.createElement("span");
  taskPriority.classList.add(`priority-${task.priority}`);
  taskPriority.textContent = task.priority.toUpperCase();

  // Create the assignee span
  const taskAssignee = document.createElement("span");
  taskAssignee.textContent = `👤 ${task.assignee}`;

  // Add spans to the meta container
  taskMeta.append(taskPriority, taskAssignee);

  // Create the actions element
  const taskActions = document.createElement("div");
  taskActions.classList.add("card-actions");

  // Create complete button
  const completeButton = document.createElement("button");
  completeButton.classList.add("complete-btn");
  completeButton.textContent = "✅ Complete";
  
  // Create remove button
  const removeButton = document.createElement("button");
  removeButton.classList.add("remove-btn");
  removeButton.textContent = "🗑️ Remove";

  // Add the actions to the actions container
  taskActions.append(completeButton, removeButton);

  // Add the sub-elements to the card
  taskCard.append(taskTitle, taskMeta, taskActions);

  // Return built element
  return taskCard;
}

// ----------------------------------------------------------
// TASK 4 — renderBoard + updateCounts
// ----------------------------------------------------------
// Declare a function called renderBoard.
// No parameters — uses the global tasks array.
//
// Clear all three lists (innerHTML = "").
// Loop through tasks, call createTaskCard, append to correct list.
// Call updateCounts() after.
//
// ---
// Declare a function called updateCounts.
// No parameters.
//
// Use filter to get four groups from the tasks array:
//   done        → status === "done"
//   pending     → status !== "done"
//   todo        → status === "todo"
//   inprogress  → status === "inprogress"
//
// Set textContent on six elements:
//   #task-count       → tasks.length + " tasks"
//   #completed-count  → "✅ " + done.length + " done"
//   #pending-count    → "⏳ " + pending.length + " pending"
//   #count-todo       → todo.length          (just the number — no label)
//   #count-inprogress → inprogress.length    (just the number — no label)
//   #count-done       → done.length          (just the number — no label)

function updateCounts() {
  // Get the numbers
  const doneTasks = tasks.filter(({status}) => status === "done" ).length;
  const pendingTasks = tasks.filter(({status}) => status !== "done" ).length;
  const todoTasks = tasks.filter(({status}) => status === "todo" ).length;
  const inprogressTasks = tasks.filter(({status}) => status === "inprogress" ).length;

  // Get the elements
  const taskCountElem = document.getElementById("task-count");
  const taskCompletedElem = document.getElementById("completed-count");
  const taskPendingElem = document.getElementById("pending-count");
  const taskTodoElem = document.getElementById("count-todo");
  const taskInprogressElem = document.getElementById("count-inprogress");
  const taskDoneElem = document.getElementById("count-done");

  // Set the values
  taskCountElem.textContent = `${tasks.length} tasks`;
  taskCompletedElem.textContent = `✅ ${doneTasks} done`;
  taskPendingElem.textContent = `⏳ ${pendingTasks} pending`;
  taskTodoElem.textContent = `${todoTasks}`;
  taskInprogressElem.textContent = `${inprogressTasks}`;
  taskDoneElem.textContent = `${doneTasks}`;
}

function renderBoard() {
  // Set variables for the 3 list elements to clear and append to
  const todoList = document.getElementById("list-todo");
  const inprogressList = document.getElementById("list-inprogress");
  const doneList = document.getElementById("list-done");

  // Clear all of the list elements
  todoList.innerHTML = "";
  inprogressList.innerHTML = "";
  doneList.innerHTML = "";

  // Filter tasks in order to loop over them
  // Stretch Goals, let's use lets so we can redelcare by priority later
  let todoTasks = tasks.filter(({status}) => status === "todo");
  let inprogressTasks = tasks.filter(({status}) => status === "inprogress");
  let doneTasks = tasks.filter(({status}) => status === "done");

  // Stretch Goals
  // Check for priority filter
  if(priotiyFilter !== "all") {
    todoTasks = todoTasks.filter(({priority}) => priority === priotiyFilter);
    inprogressTasks = inprogressTasks.filter(({priority}) => priority === priotiyFilter);
    doneTasks = doneTasks.filter(({priority}) => priority === priotiyFilter);
  }

  // Add the tasks to the board
  todoTasks.forEach((task) => todoList.append(createTaskCard(task)));
  inprogressTasks.forEach((task) => inprogressList.append(createTaskCard(task)));
  doneTasks.forEach((task) => doneList.append(createTaskCard(task)));

  // Update counts
  updateCounts();
}

// ----------------------------------------------------------
// TASK 5 — handleAddTask
// ----------------------------------------------------------
// Declare a function called handleAddTask.
//
// Inside:
//   1. Read the four input values:
//      - #task-title-input    (.value.trim())
//      - #task-assignee-input (.value.trim())
//      - #task-priority-input (.value)
//      - #task-status-input   (.value)
//   2. If title is empty → return early
//   3. Create a new task object:
//      { id: Date.now(), title,
//        assignee: assignee || "Unassigned",
//        priority, status }
//      ⚠️ The assignee fallback matters — an empty assignee field
//         would otherwise render as "👤 " with nothing after it.
//   4. Push to tasks array
//   5. Call saveTasks()     ← persist immediately
//   6. Call renderBoard()   ← update the view
//   7. Clear title and assignee inputs
//  console.log(clickedCard);
// Wire it up:
//   document.getElementById("add-task-btn")
//     .addEventListener("click", handleAddTask)

function handleAddTask() {
  const taskTitleInput = document.getElementById("task-title-input").value.trim();
  const taskAssigneeInput = document.getElementById("task-assignee-input").value.trim();
  const taskPriorityInput = document.getElementById("task-priority-input").value;
  const taskStatusInput = document.getElementById("task-status-input").value;

  if(taskTitleInput === "") {
    // Returns false if no task was added, for debugging
    return false;
  } else {
    // Create new object
    const newTask = {
      id: Date.now(),
      title: taskTitleInput,
      assignee: taskAssigneeInput === "" ? "Unassigned" : taskAssigneeInput,
      priority: taskPriorityInput,
      status: taskStatusInput
    };

    // Add new object to the task list
    tasks.push(newTask);

    // Save and render after each change
    saveTasks();
    renderBoard();

    // Returns true if a task was added, for debugging
    return true;
  }
}

document
  .getElementById("add-task-btn")
  .addEventListener("click", handleAddTask);

// ----------------------------------------------------------
// TASK 6 — handleBoardClick (delegation for complete + remove)
// ----------------------------------------------------------
// Declare a function called handleBoardClick.
// Parameter: event
//
// Use event.target.closest(".task-card") to get the card.
// Guard: if no card → return.
//
// Get taskId: parseInt(card.dataset.id)
// Find the task in tasks using find.
//
// IF complete button clicked:
//   - Update task.status = "done" in the array
//   - Call saveTasks()
//   - Call renderBoard()
//
// IF remove button clicked:
//   - Remove from tasks: tasks.splice(tasks.findIndex(...), 1)
//   - Call saveTasks()
//   - Call renderBoard()
//
// Wire it up to document.querySelector(".board")

function handleBoardClick(event) {
  clickedCard = event.target.closest(".task-card");

  if(clickedCard === null) {
    // If there is no clicked card, return false, for debugging
    return false;
  } else {
    // Get the task ID
    const clickedTaskId = parseInt(clickedCard.dataset.id);
    const task = tasks.find((task) => task.id === clickedTaskId);

    // Check the class of the button clicked to see if it's complete or remove
    if(event.target.classList.contains("complete-btn")) {
      // Mark as done and then save and re-render
      task.status = "done";
      saveTasks();
      renderBoard();
    } else if(event.target.classList.contains("remove-btn")) {
      // Remove from array and then save and re-render
      tasks.splice(tasks.findIndex((item) => item.id === task.id), 1);
      saveTasks();
      renderBoard();
    }

    // If a card was clicked, return true, for debugging
    return true;
  }
}

document.querySelector(".board").addEventListener("click", handleBoardClick);

// ----------------------------------------------------------
// TASK 7 — handleClearAll
// ----------------------------------------------------------
// Declare a function called handleClearAll.
//
// Inside:
//   1. Confirm the user wants to clear:
//      if (!confirm("Clear all tasks? This cannot be undone.")) return;
//   2. Clear localStorage: localStorage.removeItem("taskBoardData")
//   3. Reset tasks: tasks = [...defaultTasks]
//   4. Call saveTasks() to save the defaults
//   5. Call renderBoard()
//
// Wire it up:
//   document.getElementById("clear-btn")
//     .addEventListener("click", handleClearAll)

function handleClearAll() {
  // Confirm with user
  if (!confirm("Clear all tasks? This cannot be undone.")) return false;

  // Clear saved data and stored data in the current page session in JS
  localStorage.removeItem("taskBoardData");
  tasks = [...defaultTasks];

  // Save and re-render
  saveTasks();
  renderBoard();
}

document.getElementById("clear-btn").addEventListener("click", handleClearAll);

// ----------------------------------------------------------
// TASK 8 — init
// ----------------------------------------------------------
// Declare a function called init.
// Inside:
//   1. Call loadTasks()    ← loads from localStorage or defaults
//   2. Call renderBoard()  ← renders whatever loadTasks set up
//
// Call init() at the bottom.

function init() {
  // Stretch Goals
  priotiyFilter = loadFilter();
  setFilter(priotiyFilter);
  addFilterHandlers();
  // Load tasks--either default of saved--and then render the tasks to the board
  loadTasks();
  renderBoard();
}

// ----------------------------------------------------------
// ⭐ STRETCH GOAL — persist filter preference
// ----------------------------------------------------------
// The board currently loses the active filter on refresh.
// Add persistence for the current filter setting.
//
// Declare a function called saveFilter.
// Parameter: filterValue (string)
// Saves: localStorage.setItem("taskFilter", filterValue)
//
// Declare a function called loadFilter.
// Returns the saved filter or "all" as default:
//   return localStorage.getItem("taskFilter") || "all"
//
// In your filter click handler:
//   - After applying the filter, call saveFilter(filterValue)
//
// In init():
//   - After renderBoard(), call:
//       const savedFilter = loadFilter()
//       Apply the saved filter (update active button + show/hide cards)
//
// Write a comment: what other UI state might be worth persisting?

// Stretch Goals stuff
function addFilterHandlers() {
  const filterList = document.getElementById("task-filters");
  const filterButtons = filterList.querySelectorAll("button");

  filterButtons.forEach((button) => {
    button.addEventListener("click", (event) => {
      setFilter(event.target.dataset.priority);
    });
  });
}

function setFilter(filterValue) {
  const filterList = document.getElementById("task-filters");
  const filterButtons = filterList.querySelectorAll("button");

  filterButtons.forEach((button) => {
    if(button.dataset.priority === filterValue) {
      button.classList.add("selected");
    } else {
      button.classList.remove("selected");
    }
  });

  saveFilter(filterValue);
  priotiyFilter = filterValue;
  renderBoard();
}

function saveFilter(filterValue) {
  localStorage.setItem("taskFilter", filterValue);
}

function loadFilter(filterValue) {
  return localStorage.getItem("taskFilter") || "all";
}



// In your filter click handler:
// This above statement... I don't see any filter in the markup or the rest of this exercise.
// I messaged you about it, I can do it but unclear where and how since I don't really see any trace of it in the files?

// ============================================================
// START
// ============================================================
init();
