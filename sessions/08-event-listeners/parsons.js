// Session 08 — the line-ordering puzzle.

console.log("parsons.js running");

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

const tasks = [];
const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const prioritySelect = document.getElementById("priority-select");
const taskList = document.getElementById("task-list");

function getPriority(priority) {
    priorityText = "To Do";

    if(priority === 1) {
        priorityText = "Urgent";
    } else if (priority === 2) {
        priorityText = "Medium";
    } else if (priority === 3) {
        priorityText = "Low";
    }

    return priorityText;
}

function createTaskElement(task) {
    let taskElem = document.createElement("li");
    taskElem.textContent = `${task.title} - ${getPriority(task.priority)}`;
    return taskElem;
}

function addTask(title, priority) {
    tasks.push({title, priority});
}

function render() {
    taskList.textContent = "";
    tasks.forEach((task) => taskList.append(createTaskElement(task)));
}

form.addEventListener("submit", (event) => { // A
    event.preventDefault(); // B
    const title = input.value.trim(); // C

    if (!title) return; // D
    addTask(title, Number(prioritySelect.value)); // E
    input.value = ""; // F
    render();
}); // G