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

function render() {
  const shown = filterTasks(tasks, currentFilter);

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

function update(nextTasks) {
  tasks = nextTasks;
  saveTasks();
  render();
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
  update(addTask(tasks, text, crypto.randomUUID()));
  input.value = "";
  input.focus();
});

input.addEventListener("input", () => {
  if (input.value.trim()) formError.hidden = true;
});

list.addEventListener("change", (event) => {
  if (event.target.matches('input[type="checkbox"]')) {
    update(toggleTask(tasks, event.target.closest("li").dataset.id));
  }
});

list.addEventListener("click", (event) => {
  if (event.target.matches(".delete-btn")) {
    update(deleteTask(tasks, event.target.closest("li").dataset.id));
  }
});

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    currentFilter = btn.dataset.filter;
    render();
  });
});

clearDoneBtn.addEventListener("click", () => {
  update(clearDone(tasks));
});

render();
