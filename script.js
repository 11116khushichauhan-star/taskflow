const STORAGE_KEY = "taskflow.tasks.v1";
const form = document.querySelector("#taskForm");
const input = document.querySelector("#taskInput");
const list = document.querySelector("#taskList");
const emptyState = document.querySelector("#emptyState");
const filters = document.querySelectorAll(".filter");

let tasks = loadTasks();
let activeFilter = "all";

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function render() {
  const completed = tasks.filter(task => task.completed).length;
  document.querySelector("#totalCount").textContent = tasks.length;
  document.querySelector("#completedCount").textContent = completed;
  document.querySelector("#pendingCount").textContent = tasks.length - completed;
  document.querySelector("#taskTotalLabel").textContent = `${tasks.length} ${tasks.length === 1 ? "task" : "tasks"}`;

  const visibleTasks = tasks.filter(task => {
    if (activeFilter === "pending") return !task.completed;
    if (activeFilter === "completed") return task.completed;
    return true;
  });

  list.replaceChildren();
  visibleTasks.forEach(task => {
    const item = document.createElement("li");
    item.className = `task-item${task.completed ? " is-done" : ""}`;

    const check = document.createElement("button");
    check.className = `check${task.completed ? " done" : ""}`;
    check.type = "button";
    check.textContent = task.completed ? "✓" : "";
    check.setAttribute("aria-label", task.completed ? "Mark as pending" : "Mark as completed");
    check.addEventListener("click", () => toggleTask(task.id));

    const text = document.createElement("span");
    text.className = "task-text";
    text.textContent = task.text;

    const remove = document.createElement("button");
    remove.className = "delete";
    remove.type = "button";
    remove.textContent = "×";
    remove.setAttribute("aria-label", `Delete ${task.text}`);
    remove.addEventListener("click", () => deleteTask(task.id));

    item.append(check, text, remove);
    list.append(item);
  });

  emptyState.hidden = visibleTasks.length !== 0;
}

function addTask(text) {
  tasks.unshift({ id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()), text, completed: false });
  saveTasks();
  render();
}

function toggleTask(id) {
  tasks = tasks.map(task => task.id === id ? { ...task, completed: !task.completed } : task);
  saveTasks();
  render();
}

function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  saveTasks();
  render();
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const value = input.value.trim();
  if (!value) return;
  addTask(value);
  input.value = "";
  input.focus();
});

filters.forEach(button => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filters.forEach(filter => filter.classList.toggle("active", filter === button));
    render();
  });
});

document.querySelector("#today").textContent = new Intl.DateTimeFormat("en-IN", {
  weekday: "short", day: "numeric", month: "short"
}).format(new Date());
document.querySelector("#year").textContent = new Date().getFullYear();

render();
