const test = require("node:test");
const assert = require("node:assert/strict");
const { addTask, toggleTask, deleteTask, clearDone, filterTasks } = require("../tasks.js");

test("addTask adds a trimmed, not-done task", () => {
  const result = addTask([], "  לקנות חלב  ", "1");
  assert.deepEqual(result, [{ id: "1", text: "לקנות חלב", done: false }]);
});

test("addTask ignores empty or whitespace-only text", () => {
  const tasks = [{ id: "1", text: "a", done: false }];
  assert.equal(addTask(tasks, "", "2"), tasks);
  assert.equal(addTask(tasks, "   ", "2"), tasks);
});

test("addTask does not mutate the input array", () => {
  const tasks = [];
  addTask(tasks, "x", "1");
  assert.equal(tasks.length, 0);
});

test("toggleTask flips done for the matching task only", () => {
  const tasks = [
    { id: "1", text: "a", done: false },
    { id: "2", text: "b", done: false },
  ];
  const result = toggleTask(tasks, "1");
  assert.equal(result[0].done, true);
  assert.equal(result[1].done, false);
  assert.equal(toggleTask(result, "1")[0].done, false);
});

test("deleteTask removes only the matching task", () => {
  const tasks = [
    { id: "1", text: "a", done: false },
    { id: "2", text: "b", done: true },
  ];
  assert.deepEqual(deleteTask(tasks, "1"), [{ id: "2", text: "b", done: true }]);
  assert.equal(deleteTask(tasks, "missing").length, 2);
});

test("clearDone keeps only active tasks", () => {
  const tasks = [
    { id: "1", text: "a", done: true },
    { id: "2", text: "b", done: false },
  ];
  assert.deepEqual(clearDone(tasks), [{ id: "2", text: "b", done: false }]);
});

test("filterTasks handles all, active and done", () => {
  const tasks = [
    { id: "1", text: "a", done: true },
    { id: "2", text: "b", done: false },
  ];
  assert.equal(filterTasks(tasks, "all").length, 2);
  assert.deepEqual(filterTasks(tasks, "active").map((t) => t.id), ["2"]);
  assert.deepEqual(filterTasks(tasks, "done").map((t) => t.id), ["1"]);
});
