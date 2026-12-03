// ----- State -----
let tasks = loadTasks();
let currentFilter = "all";

// ----- DOM references -----
const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const count = document.getElementById("task-count");
const clearDoneBtn = document.getElementById("clear-done");
const filterButtons = document.querySelectorAll(".filter");
const themeToggle = document.getElementById("theme-toggle");

// ----- Dark mode (remembers your choice after a refresh) -----
function applyTheme(isDark) {
  document.documentElement.classList.toggle("dark", isDark);
  themeToggle.innerHTML = isDark
    ? '<span aria-hidden="true">☀️</span> Light mode'
    : '<span aria-hidden="true">🌙</span> Dark mode';
}

function loadTheme() {
  const saved = localStorage.getItem("theme");
  if (saved) return saved === "dark";
  // No saved choice yet: follow the computer's own light/dark setting.
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

// ----- Storage (keeps tasks after a page refresh) -----
function loadTasks() {
  try {
    return JSON.parse(localStorage.getItem("tasks")) || [];
  } catch {
    return [];
  }
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// ----- Rendering -----
function render() {
  list.innerHTML = "";

  const visible = tasks.filter((task) => {
    if (currentFilter === "active") return !task.done;
    if (currentFilter === "done") return task.done;
    return true;
  });

  visible.forEach((task) => {
    const li = document.createElement("li");
    if (task.done) li.classList.add("done");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.addEventListener("change", () => toggleTask(task.id));

    const text = document.createElement("span");
    text.textContent = task.text;
    text.title = "Double-click to edit";
    text.addEventListener("dblclick", () => startEdit(task, text));

    const edit = document.createElement("button");
    edit.className = "edit-btn";
    edit.textContent = "✎";
    edit.setAttribute("aria-label", "Edit task");
    edit.addEventListener("click", () => startEdit(task, text));

    const del = document.createElement("button");
    del.className = "delete-btn";
    del.textContent = "✕";
    del.setAttribute("aria-label", "Delete task");
    del.addEventListener("click", () => deleteTask(task.id));

    li.append(checkbox, text, edit, del);
    list.appendChild(li);
  });

  const left = tasks.filter((t) => !t.done).length;
  count.textContent = `${left} task${left === 1 ? "" : "s"} left`;
}

// ----- Actions -----
function addTask(text) {
  tasks.push({ id: Date.now(), text, done: false });
  saveTasks();
  render();
}

function toggleTask(id) {
  tasks = tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
  saveTasks();
  render();
}

function editTask(id, newText) {
  tasks = tasks.map((t) => (t.id === id ? { ...t, text: newText } : t));
  saveTasks();
  render();
}

// Swap the task's text for a text box. Enter or clicking away saves, Escape cancels.
function startEdit(task, span) {
  const field = document.createElement("input");
  field.type = "text";
  field.className = "edit-input";
  field.value = task.text;
  field.setAttribute("aria-label", "Edit task");
  span.replaceWith(field);
  field.focus();
  field.select();

  let finished = false; // stops it saving twice (Enter, then the blur that follows)
  function finish(save) {
    if (finished) return;
    finished = true;
    const newText = field.value.trim();
    if (save && newText) editTask(task.id, newText);
    else render(); // cancelled or left empty: put the old text back
  }

  field.addEventListener("keydown", (e) => {
    if (e.key === "Enter") finish(true);
    if (e.key === "Escape") finish(false);
  });
  field.addEventListener("blur", () => finish(true));
}

function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  saveTasks();
  render();
}

// ----- Event listeners -----
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  addTask(text);
  input.value = "";
});

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    render();
  });
});

clearDoneBtn.addEventListener("click", () => {
  tasks = tasks.filter((t) => !t.done);
  saveTasks();
  render();
});

themeToggle.addEventListener("click", () => {
  const isDark = !document.documentElement.classList.contains("dark");
  applyTheme(isDark);
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

applyTheme(loadTheme());
render();
