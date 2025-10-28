const taskList = document.getElementById("taskList");
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");

async function fetchTasks() {
  const res = await fetch("/api/tasks");
  const data = await res.json();
  renderTasks(data);
}

async function addTask() {
  const text = taskInput.value.trim();
  if (!text) return;
  await fetch("/api/tasks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });
  taskInput.value = "";
  fetchTasks();
}

async function toggleTask(id) {
  await fetch(`/api/tasks/${id}`, { method: "PUT" });
  fetchTasks();
}

async function deleteTask(id) {
  await fetch(`/api/tasks/${id}`, { method: "DELETE" });
  fetchTasks();
}

function renderTasks(tasks) {
  taskList.innerHTML = "";
  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.className =
      "flex justify-between items-center bg-white/70 rounded-lg px-4 py-2 shadow-md transition hover:scale-[1.02]";

    const span = document.createElement("span");
    span.textContent = task.text;
    span.className = "font-medium text-gray-800";
    if (task.completed) span.classList.add("line-through", "text-gray-500");

    const actions = document.createElement("div");

    const doneBtn = document.createElement("button");
    doneBtn.textContent = task.completed ? "Undo" : "Done";
    doneBtn.className =
      `px-3 py-1 text-sm rounded-lg text-white transition ` +
      (task.completed
        ? "bg-yellow-500 hover:bg-yellow-600"
        : "bg-green-500 hover:bg-green-600");
    doneBtn.onclick = () => toggleTask(task.id);

    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.className =
      "px-3 py-1 text-sm rounded-lg bg-red-500 hover:bg-red-600 text-white transition";
    delBtn.onclick = () => deleteTask(task.id);

    actions.appendChild(doneBtn);
    actions.appendChild(delBtn);
    li.appendChild(span);
    li.appendChild(actions);
    taskList.appendChild(li);
  });
}

addBtn.addEventListener("click", addTask);
fetchTasks();
