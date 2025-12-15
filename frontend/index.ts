interface Task {
  id: number;
  name: string;
  dueDate: string;
  completed: boolean;
}

let tasks: Task[] = JSON.parse(localStorage.getItem("tasks") || "[]");

const nameInput = document.getElementById("taskName") as HTMLInputElement;
const dateInput = document.getElementById("taskDate") as HTMLInputElement;
const addBtn = document.getElementById("addBtn") as HTMLButtonElement;
const list = document.getElementById("taskList") as HTMLUListElement;

addBtn.addEventListener("click", (): void => {
  if (!nameInput.value || !dateInput.value) return;

  const newTask: Task = {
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

function saveAndRender(): void {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  render();
}

function render(): void {
  list.innerHTML = "";

  tasks.forEach((task: Task): void => {
    const li: HTMLLIElement = document.createElement("li");

    const checkbox: HTMLInputElement = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.addEventListener("change", (): void => {
      task.completed = checkbox.checked;
      saveAndRender();
    });

    const span: HTMLSpanElement = document.createElement("span");
    span.textContent = `${task.name} (Due: ${task.dueDate})`;
    if (task.completed) span.classList.add("completed");

    const deleteBtn: HTMLButtonElement = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", (): void => {
      tasks = tasks.filter((t: Task) => t.id !== task.id);
      saveAndRender();
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);
    list.appendChild(li);
  });
}

render();
