let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");

const input = document.getElementById("taskInput") as HTMLInputElement;
const btn = document.getElementById("addBtn") as HTMLButtonElement;
const list = document.getElementById("taskList") as HTMLUListElement;

btn.onclick = () => {
  if (!input.value) return;

  tasks.push({
    text: input.value,
    done: false
  });

  input.value = "";
  save();
};

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  render();
}

function render() {
  list.innerHTML = "";

  tasks.forEach((t: any, i: number) => {
    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = t.done;
    checkbox.onchange = () => {
      t.done = checkbox.checked;
      save();
    };

    const span = document.createElement("span");
    span.textContent = t.text;
    if (t.done) span.style.textDecoration = "line-through";

    const del = document.createElement("button");
    del.textContent = "Delete";
    del.onclick = () => {
      tasks.splice(i, 1);
      save();
    };

    li.append(checkbox, span, del);
    list.appendChild(li);
  });
}

render();
