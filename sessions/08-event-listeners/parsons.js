// Session 08 — the line-ordering puzzle.

console.log("parsons.js running");

// Parsons 1:

// Goal: Create a submit event listener that collects the user's input, validates it, adds a task, and clears the input field without reloading the page.

// A   form.addEventListener("submit", (event) => {
// B   event.preventDefault();
// C   const title = input.value.trim();
// D   if (!title) return;
// E   addTask(title, Number(prioritySelect.value));
// F   input.value = "";
// G   });
// X   const title = input.value;
// Y   addTask(title, prioritySelect.value);

// const tasks = [];
// const form = document.getElementById("task-form");
// const input = document.getElementById("task-input");
// const prioritySelect = document.getElementById("priority-select");
// const taskList = document.getElementById("task-list");

// function getPriority(priority) {
//     priorityText = "To Do";

//     if(priority === 1) {
//         priorityText = "Urgent";
//     } else if (priority === 2) {
//         priorityText = "Medium";
//     } else if (priority === 3) {
//         priorityText = "Low";
//     }

//     return priorityText;
// }

// function createTaskElement(task) {
//     let taskElem = document.createElement("li");
//     taskElem.textContent = `${task.title} - ${getPriority(task.priority)}`;
//     return taskElem;
// }

// function addTask(title, priority) {
//     tasks.push({title, priority});
// }

// function render() {
//     taskList.textContent = "";
//     tasks.forEach((task) => taskList.append(createTaskElement(task)));
// }

// form.addEventListener("submit", (event) => { // A
//     event.preventDefault(); // B
//     const title = input.value.trim(); // C

//     if (!title) return; // D
//     addTask(title, Number(prioritySelect.value)); // E
//     input.value = ""; // F
//     render();
// }); // G






// Parsons problem #2
// Goal: Create a function that receives a task ID, removes the corresponding task from the array, and updates the webpage to reflect the change.

// A   function deleteTask(id) {
// B   tasks = tasks.filter((task) => task.id !== id);
// C   render();
// D   }
// X   tasks.filter((task) => task.id !== id);
// Y   item.remove();

// let tasks = [
//   { id: 1, title: "Buy milk", isDone: false },
//   { id: 2, title: "Call bank", isDone: false },
//   { id: 3, title: "Pay rent", isDone: false }
// ];

// const list = document.querySelector("#task-list");

// function createTaskElement({ id, title }) {
//   const item = document.createElement("li");
//   item.textContent = title;

//   const button = document.createElement("button");
//   button.textContent = "Delete";

//   button.addEventListener("click", () => {
//     deleteTask(id);
//   });

//   item.append(button);

//   return item;
// }

// function render() {
//   list.textContent = "";

//   tasks.forEach((task) => {
//     list.append(createTaskElement(task));
//   });
// }

// /// function deleteTask
// function deleteTask(id) { // A
//    tasks = tasks.filter((task) => task.id !== id); // B
//    render(); // C
// } // D

// render();



// Parsons 3:

// function createTaskElement(task) {
//   const { id, title } = task;

//   const item = document.createElement("li");
//   item.textContent = title;

//   const deleteButton = document.createElement("button");
//   deleteButton.textContent = "Delete";
//   deleteButton.addEventListener("____", () => ____(id));
//   deleteButton.addEventListener("click", () => deleteTask(id));

//   item.____(deleteButton);
//   item.append(deleteButton);
//   return item;
// }