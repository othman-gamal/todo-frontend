const BACKEND_URL = "https://todo-backend-5l0j.onrender.com";

let todos = [];
let editId = null;

// ----------------- REGISTER -----------------
if (document.getElementById("registerBtn")) {
  document.getElementById("registerBtn").addEventListener("click", async () => {
    const name = document.getElementById("registerName").value;
    const password = document.getElementById("registerPassword").value;

    const res = await fetch(`${BACKEND_URL}/api/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, password }),
      credentials: "include"
    });

    const data = await res.json();
    alert(data.message || "Registered successfully!");
    if(res.ok) location.href = "login.html";
  });
}

// ----------------- LOGIN -----------------
if (document.getElementById("loginBtn")) {
  document.getElementById("loginBtn").addEventListener("click", async () => {
    const name = document.getElementById("loginName").value;
    const password = document.getElementById("loginPassword").value;

    const res = await fetch(`${BACKEND_URL}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, password }),
      credentials: "include"
    });

    const data = await res.json();
    alert(data.message || "Logged in successfully!");
    if(res.ok) location.href = "todos.html";
  });
}

// ----------------- TODOS -----------------
async function fetchTodos() {
  const res = await fetch(`${BACKEND_URL}/api/todos`, {
    method: "GET",
    credentials: "include"
  });
  todos = await res.json();
  const table = document.getElementById("todoTable");
  if (!table) return;
  table.innerHTML = `<tr><th>Title</th><th>Actions</th></tr>`;
  todos.forEach(t => {
    const row = table.insertRow();
    row.insertCell(0).innerText = t.title;
    const actions = row.insertCell(1);
    actions.innerHTML = `
      <button onclick="openModal('${t._id}', '${t.title.replace(/'/g,"\\'")}')">Edit</button>
      <button onclick="deleteTodo('${t._id}')">Delete</button>
    `;
  });
}

// Add Todo
if (document.getElementById("addBtn")) {
  document.getElementById("addBtn").addEventListener("click", async () => {
    const title = document.getElementById("newTodo").value;
    if(!title) return alert("Enter a title!");
    await fetch(`${BACKEND_URL}/api/todos/add`, {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify({ title }),
      credentials: "include"
    });
    document.getElementById("newTodo").value = "";
    fetchTodos();
  });
}

// Delete Todo
async function deleteTodo(id) {
  await fetch(`${BACKEND_URL}/api/todos/delete/${id}`, {
    method: "DELETE",
    credentials: "include"
  });
  fetchTodos();
}

// Delete All Todos
if (document.getElementById("deleteAllBtn")) {
  document.getElementById("deleteAllBtn").addEventListener("click", async () => {
    if(confirm("Are you sure you want to delete all todos?")) {
      await fetch(`${BACKEND_URL}/api/todos/deleteAll`, {
        method: "DELETE",
        credentials: "include"
      });
      fetchTodos();
    }
  });
}

// Logout
if (document.getElementById("logoutBtn")) {
  document.getElementById("logoutBtn").addEventListener("click", async () => {
    await fetch(`${BACKEND_URL}/api/auth/logout`, {
      method: "POST",
      credentials: "include"
    });
    location.href = "login.html";
  });
}

// ----------------- MODAL -----------------
const modal = document.getElementById("modal");
const modalInput = document.getElementById("modalInput");

if (document.getElementById("closeBtn")) {
  document.getElementById("closeBtn").addEventListener("click", () => modal.style.display = "none");
}

if (document.getElementById("saveBtn")) {
  document.getElementById("saveBtn").addEventListener("click", async () => {
    if(!editId) return;
    await fetch(`${BACKEND_URL}/api/todos/edit/${editId}`, {
      method: "PUT",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify({ title: modalInput.value }),
      credentials: "include"
    });
    modal.style.display = "none";
    fetchTodos();
  });
}

function openModal(id, title) {
  editId = id;
  modalInput.value = title;
  modal.style.display = "block";
}

// ----------------- INITIAL FETCH -----------------
fetchTodos();
