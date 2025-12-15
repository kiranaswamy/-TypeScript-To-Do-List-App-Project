var tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
var input = document.getElementById("taskInput");
var btn = document.getElementById("addBtn");
var list = document.getElementById("taskList");
btn.onclick = function () {
    if (!input.value)
        return;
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
    tasks.forEach(function (t, i) {
        var li = document.createElement("li");
        var checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = t.done;
        checkbox.onchange = function () {
            t.done = checkbox.checked;
            save();
        };
        var span = document.createElement("span");
        span.textContent = t.text;
        if (t.done)
            span.style.textDecoration = "line-through";
        var del = document.createElement("button");
        del.textContent = "Delete";
        del.onclick = function () {
            tasks.splice(i, 1);
            save();
        };
        li.append(checkbox, span, del);
        list.appendChild(li);
    });
}
render();
