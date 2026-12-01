const STORAGE_KEY = "todo-tasks";

const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const formError = document.getElementById("form-error");
const list = document.getElementById("task-list");
const emptyMessage = document.getElementById("empty-message");
const counter = document.getElementById("counter");
const clearDoneBtn = document.getElementById("clear-done");
const filterButtons = document.querySelectorAll(".filter");

let tasks = loadTasks();
let currentFilter = "all";

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function addTask(text) {
  tasks.push({ id: crypto.randomUUID(), text, done: false });
  saveTasks();
}

function toggleTask(id) {
  const task = tasks.find((t) => t.id === id);
  if (task) {
    task.done = !task.done;
    saveTasks();
  }
}

function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  saveTasks();
}

function clearDone() {
  tasks = tasks.filter((t) => !t.done);
  saveTasks();
}

function visibleTasks() {
  if (currentFilter === "active") return tasks.filter((t) => !t.done);
  if (currentFilter === "done") return tasks.filter((t) => t.done);
  return tasks;
}

function render() {
  const shown = visibleTasks();

  list.innerHTML = "";
  for (const task of shown) {
    const li = document.createElement("li");
    li.className = task.done ? "done" : "";
    li.dataset.id = task.id;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.setAttribute("aria-label", "סמן כבוצע");

    const text = document.createElement("span");
    text.className = "task-text";
    text.textContent = task.text;

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "×";
    deleteBtn.setAttribute("aria-label", "מחק משימה");

    li.append(checkbox, text, deleteBtn);
    list.appendChild(li);
  }

  emptyMessage.hidden = shown.length > 0;

  const remaining = tasks.filter((t) => !t.done).length;
  counter.textContent = `נותרו ${remaining} משימות מתוך ${tasks.length}`;
  clearDoneBtn.disabled = tasks.every((t) => !t.done);

  filterButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.filter === currentFilter);
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) {
    formError.hidden = false;
    input.focus();
    return;
  }
  formError.hidden = true;
  addTask(text);
  input.value = "";
  render();
  input.focus();
});

input.addEventListener("input", () => {
  if (input.value.trim()) formError.hidden = true;
});

list.addEventListener("change", (event) => {
  if (event.target.matches('input[type="checkbox"]')) {
    toggleTask(event.target.closest("li").dataset.id);
    render();
  }
});

list.addEventListener("click", (event) => {
  if (event.target.matches(".delete-btn")) {
    deleteTask(event.target.closest("li").dataset.id);
    render();
  }
});

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    currentFilter = btn.dataset.filter;
    render();
  });
});

clearDoneBtn.addEventListener("click", () => {
  clearDone();
  render();
});

render();
