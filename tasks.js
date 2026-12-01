// Pure task logic: no DOM access, so it can be tested with node.
// Loaded in the browser as a plain script (functions become globals).

function addTask(tasks, text, id) {
  const trimmed = (text || "").trim();
  if (!trimmed) return tasks;
  return [...tasks, { id, text: trimmed, done: false }];
}

function toggleTask(tasks, id) {
  return tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
}

function deleteTask(tasks, id) {
  return tasks.filter((t) => t.id !== id);
}

function clearDone(tasks) {
  return tasks.filter((t) => !t.done);
}

function filterTasks(tasks, filter) {
  if (filter === "active") return tasks.filter((t) => !t.done);
  if (filter === "done") return tasks.filter((t) => t.done);
  return tasks;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { addTask, toggleTask, deleteTask, clearDone, filterTasks };
}
