// ---------- State ----------
let tasks = [];            // array of { id, text, category, due, completed }
let currentFilter = "all"; // "all" | "active" | "completed"
let searchTerm = "";
let dragId = null;

const STORAGE_KEY = "task-manager-tasks";

// ---------- DOM elements ----------
const form = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const categorySelect = document.getElementById("category-select");
const dueInput = document.getElementById("due-input");
const searchInput = document.getElementById("search-input");
const taskList = document.getElementById("task-list");
const emptyMessage = document.getElementById("empty-message");
const counter = document.getElementById("counter");
const filterButtons = document.querySelectorAll(".filter-btn");

// ---------- localStorage helpers ----------
function saveToLocalStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function loadFromLocalStorage() {
  try {
    tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch (error) {
    tasks = [];
  }
}

// ---------- CRUD functions ----------
function addTask(text, category, due) {
  tasks.push({
    id: Date.now().toString(),
    text: text.trim(),
    category,
    due,
    completed: false,
  });
  saveToLocalStorage();
  render();
}

function toggleTask(id) {
  const task = tasks.find((t) => t.id === id);
  if (task) task.completed = !task.completed;
  saveToLocalStorage();
  render();
}

function editTask(id) {
  const task = tasks.find((t) => t.id === id);
  if (!task) return;
  const newText = prompt("Edit task:", task.text);
  if (newText && newText.trim()) {
    task.text = newText.trim();
    saveToLocalStorage();
    render();
  }
}

function deleteTask(id, element) {
  // play the removal animation first, then delete
  element.classList.add("removing");
  setTimeout(() => {
    tasks = tasks.filter((t) => t.id !== id);
    saveToLocalStorage();
    render();
  }, 300);
}

// ---------- Filtering ----------
function getVisibleTasks() {
  return tasks.filter((task) => {
    const matchesFilter =
      currentFilter === "all" ||
      (currentFilter === "active" && !task.completed) ||
      (currentFilter === "completed" && task.completed);
    const matchesSearch = task.text.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });
}

// ---------- Rendering ----------
function isOverdue(task) {
  if (!task.due || task.completed) return false;
  const today = new Date().toISOString().split("T")[0];
  return task.due < today;
}

function render() {
  const visible = getVisibleTasks();
  taskList.innerHTML = "";

  visible.forEach((task) => {
    const li = document.createElement("li");
    li.className = "task-item" + (task.completed ? " completed" : "");
    li.draggable = true;
    li.dataset.id = task.id;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.addEventListener("change", () => toggleTask(task.id));

    const info = document.createElement("div");
    info.className = "task-info";

    const title = document.createElement("div");
    title.className = "task-title";
    title.textContent = task.text; // textContent prevents HTML injection

    const meta = document.createElement("div");
    meta.className = "task-meta" + (isOverdue(task) ? " overdue" : "");
    const badge = document.createElement("span");
    badge.className = "badge " + task.category;
    badge.textContent = task.category;
    meta.appendChild(badge);
    if (task.due) {
      meta.appendChild(
        document.createTextNode("Due: " + task.due + (isOverdue(task) ? " (overdue)" : ""))
      );
    }

    info.append(title, meta);

    const editBtn = document.createElement("button");
    editBtn.className = "edit-btn";
    editBtn.textContent = "Edit";
    editBtn.addEventListener("click", () => editTask(task.id));

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => deleteTask(task.id, li));

    // drag and drop reordering
    li.addEventListener("dragstart", () => {
      dragId = task.id;
      li.classList.add("dragging");
    });
    li.addEventListener("dragend", () => li.classList.remove("dragging"));
    li.addEventListener("dragover", (e) => e.preventDefault());
    li.addEventListener("drop", () => reorder(dragId, task.id));

    li.append(checkbox, info, editBtn, deleteBtn);
    taskList.appendChild(li);
  });

  emptyMessage.classList.toggle("hidden", visible.length > 0);
  const remaining = tasks.filter((t) => !t.completed).length;
  counter.textContent = remaining + " task(s) left";
}

function reorder(fromId, toId) {
  if (!fromId || fromId === toId) return;
  const fromIndex = tasks.findIndex((t) => t.id === fromId);
  const toIndex = tasks.findIndex((t) => t.id === toId);
  const [moved] = tasks.splice(fromIndex, 1);
  tasks.splice(toIndex, 0, moved);
  saveToLocalStorage();
  render();
}

// ---------- Event listeners ----------
form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!taskInput.value.trim()) return;
  addTask(taskInput.value, categorySelect.value, dueInput.value);
  form.reset();
  taskInput.focus();
});

searchInput.addEventListener("input", (e) => {
  searchTerm = e.target.value;
  render();
});

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    currentFilter = btn.dataset.filter;
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    render();
  });
});

// ---------- Start ----------
loadFromLocalStorage();
render();
