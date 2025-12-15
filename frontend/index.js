"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
const nameInput = document.getElementById("taskName");
const dateInput = document.getElementById("taskDate");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("taskList");
addBtn.addEventListener("click", () => {
    if (!nameInput.value || !dateInput.value)
        return;
    const newTask = {
        id: Date.now(),
        name: nameInput.value,
        dueDate: dateInput.value,
        completed: false
    };
    tasks.push(newTask);
    nameInput.value = "";
    dateInput.value = "";
    saveAndRender();
});
function saveAndRender() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    render();
}
function render() {
    list.innerHTML = "";
    tasks.forEach((task) => {
        const li = document.createElement("li");
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.addEventListener("change", () => {
            task.completed = checkbox.checked;
            saveAndRender();
        });
        const span = document.createElement("span");
        span.textContent = `${task.name} (Due: ${task.dueDate})`;
        if (task.completed)
            span.classList.add("completed");
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.addEventListener("click", () => {
            tasks = tasks.filter((t) => t.id !== task.id);
            saveAndRender();
        });
        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteBtn);
        list.appendChild(li);
    });
}
render();
//# sourceMappingURL=index.js.map