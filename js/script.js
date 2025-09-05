const todoInput = document.getElementById("todo-input");
const dateInput = document.getElementById("date-input");
const addBtn = document.getElementById("add-btn");
const todoList = document.getElementById("todo-list");
const deleteAllBtn = document.getElementById("delete-all-btn");
const filterSelect = document.getElementById("filter");

let todos = [];

function renderTodos() {
  todoList.innerHTML = "";

  if (todos.length === 0) {
    todoList.innerHTML = `<tr class="no-task-row"><td colspan="4">No task found</td></tr>`;
    return;
  }

  todos.forEach((todo, index) => {
    const row = document.createElement("tr");
    if (todo.completed) row.classList.add("completed");

    row.innerHTML = `
      <td>${todo.text}</td>
      <td>${todo.date || "-"}</td>
      <td>${todo.completed ? "Done" : "Pending"}</td>
      <td>
        <button onclick="toggleStatus(${index})">✔</button>
        <button onclick="deleteTodo(${index})">🗑</button>
      </td>
    `;
    todoList.appendChild(row);
  });
}

function addTodo() {
  const text = todoInput.value.trim();
  const date = dateInput.value;

  if (text === "") {
    alert("Please enter a task!");
    return;
  }

  todos.push({ text, date, completed: false });
  todoInput.value = "";
  dateInput.value = "";
  renderTodos();
}

function deleteTodo(index) {
  todos.splice(index, 1);
  renderTodos();
}

function toggleStatus(index) {
  todos[index].completed = !todos[index].completed;
  renderTodos();
}

function deleteAll() {
  todos = [];
  renderTodos();
}

function filterTodos() {
  const filter = filterSelect.value;
  let filtered = [];

  if (filter === "all") filtered = todos;
  if (filter === "active") filtered = todos.filter(t => !t.completed);
  if (filter === "completed") filtered = todos.filter(t => t.completed);

  todoList.innerHTML = "";

  if (filtered.length === 0) {
    todoList.innerHTML = `<tr class="no-task-row"><td colspan="4">No task found</td></tr>`;
    return;
  }

  filtered.forEach((todo, index) => {
    const row = document.createElement("tr");
    if (todo.completed) row.classList.add("completed");

    row.innerHTML = `
      <td>${todo.text}</td>
      <td>${todo.date || "-"}</td>
      <td>${todo.completed ? "Done" : "Pending"}</td>
      <td>
        <button onclick="toggleStatus(${index})">✔</button>
        <button onclick="deleteTodo(${index})">🗑</button>
      </td>
    `;
    todoList.appendChild(row);
  });
}

addBtn.addEventListener("click", addTodo);
deleteAllBtn.addEventListener("click", deleteAll);
filterSelect.addEventListener("change", filterTodos);

renderTodos();
