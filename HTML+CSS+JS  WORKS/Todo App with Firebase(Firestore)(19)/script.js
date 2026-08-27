// Import Firebase SDK modules (v10 modular syntax)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.9.0/firebase-app.js";
import { 
  getFirestore, 
  collection, 
  addDoc, 
  onSnapshot, 
  doc, 
  updateDoc, 
  deleteDoc, 
  query, 
  orderBy, 
  serverTimestamp 
} from "https://www.gstatic.com/firebasejs/10.9.0/firebase-firestore.js";

// 1. Firebase Configuration (Apne Firebase project console se keys update karein)
const firebaseConfig = {
  apiKey: "AIzaSyYOUR_API_KEY_HERE",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "1234567890",
  appId: "1:1234567890:web:abcdef123456"
};

// Initialize Firebase & Firestore instance
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const todosCollection = collection(db, "todos");

// State Variables & Elements
let todos = [];
let currentFilter = "all";

const todoForm = document.getElementById("todoForm");
const todoInput = document.getElementById("todoInput");
const todoList = document.getElementById("todoList");
const loader = document.getElementById("loader");
const taskStats = document.getElementById("taskStats");
const pendingCount = document.getElementById("pendingCount");
const filterPills = document.querySelectorAll(".filter-pill");
const clearCompletedBtn = document.getElementById("clearCompletedBtn");

// Modal Elements
const editModalOverlay = document.getElementById("editModalOverlay");
const editForm = document.getElementById("editForm");
const editTaskId = document.getElementById("editTaskId");
const editTaskInput = document.getElementById("editTaskInput");
const closeEditModal = document.getElementById("closeEditModal");
const cancelEditBtn = document.getElementById("cancelEditBtn");

// ==========================================
// 2. CREATE: Add New Todo Item
// ==========================================
todoForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const title = todoInput.value.trim();

  if (!title) return;

  try {
    await addDoc(todosCollection, {
      title: title,
      completed: false,
      createdAt: serverTimestamp()
    });
    todoForm.reset();
  } catch (error) {
    console.error("Error adding document:", error);
    alert("Could not save task. Check Firebase config.");
  }
});

// ==========================================
// 3. READ: Real-time Listener (onSnapshot)
// ==========================================
const q = query(todosCollection, orderBy("createdAt", "desc"));

onSnapshot(q, (snapshot) => {
  todos = snapshot.docs.map((docSnap) => ({
    id: docSnap.id,
    ...docSnap.data()
  }));

  loader.style.display = "none";
  renderTodos();
}, (error) => {
  console.error("Firestore sync error:", error);
  loader.innerHTML = `<span style="color:#ef4444;">Connection failed. Verify API credentials.</span>`;
});

// Render List based on Active Filter
function renderTodos() {
  const filtered = todos.filter((item) => {
    if (currentFilter === "active") return !item.completed;
    if (currentFilter === "completed") return item.completed;
    return true;
  });

  const total = todos.length;
  const completed = todos.filter((t) => t.completed).length;
  const pending = total - completed;

  taskStats.textContent = `${completed} / ${total} Completed`;
  pendingCount.textContent = `${pending} items pending`;

  if (filtered.length === 0) {
    todoList.innerHTML = `
      <div class="empty-state">
        <i class="fa-regular fa-clipboard" style="font-size: 28px; margin-bottom: 8px; display:block;"></i>
        No tasks found in this view.
      </div>
    `;
    return;
  }

  todoList.innerHTML = filtered.map((item) => `
    <li class="todo-item ${item.completed ? 'completed' : ''}">
      <div class="todo-content" onclick="toggleTaskStatus('${item.id}', ${item.completed})">
        <div class="custom-checkbox">
          <i class="fa-solid fa-check"></i>
        </div>
        <span class="todo-title">${escapeHtml(item.title)}</span>
      </div>
      <div class="actions-group">
        <button class="action-btn edit-btn" title="Edit" onclick="openEditModal('${item.id}', '${escapeHtml(item.title)}')">
          <i class="fa-solid fa-pen-to-square"></i>
        </button>
        <button class="action-btn delete-btn" title="Delete" onclick="deleteTask('${item.id}')">
          <i class="fa-solid fa-trash-can"></i>
        </button>
      </div>
    </li>
  `).join("");
}

// ==========================================
// 4. UPDATE: Toggle Status & Edit Content
// ==========================================
window.toggleTaskStatus = async (id, currentStatus) => {
  try {
    const taskRef = doc(db, "todos", id);
    await updateDoc(taskRef, {
      completed: !currentStatus
    });
  } catch (err) {
    console.error("Error updating status:", err);
  }
};

window.openEditModal = (id, currentTitle) => {
  editTaskId.value = id;
  editTaskInput.value = currentTitle;
  editModalOverlay.classList.add("active");
  editTaskInput.focus();
};

editForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const id = editTaskId.value;
  const newTitle = editTaskInput.value.trim();

  if (!newTitle) return;

  try {
    const taskRef = doc(db, "todos", id);
    await updateDoc(taskRef, {
      title: newTitle
    });
    closeModal();
  } catch (err) {
    console.error("Error editing task:", err);
  }
});

// Close Modal Helpers
function closeModal() {
  editModalOverlay.classList.remove("active");
  editForm.reset();
}

closeEditModal.addEventListener("click", closeModal);
cancelEditBtn.addEventListener("click", closeModal);
editModalOverlay.addEventListener("click", (e) => {
  if (e.target === editModalOverlay) closeModal();
});

// ==========================================
// 5. DELETE: Remove Document
// ==========================================
window.deleteTask = async (id) => {
  if (confirm("Delete this task permanently?")) {
    try {
      await deleteDoc(doc(db, "todos", id));
    } catch (err) {
      console.error("Error deleting document:", err);
    }
  }
};

// Batch Clear Completed Tasks
clearCompletedBtn.addEventListener("click", async () => {
  const completedTasks = todos.filter((t) => t.completed);
  if (completedTasks.length === 0) return alert("No completed tasks to clear.");

  if (confirm(`Remove all ${completedTasks.length} completed task(s)?`)) {
    const deletePromises = completedTasks.map((t) => deleteDoc(doc(db, "todos", t.id)));
    await Promise.all(deletePromises);
  }
});

// ==========================================
// 6. Filter Controls & Sanitization
// ==========================================
filterPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    filterPills.forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    currentFilter = pill.getAttribute("data-filter");
    renderTodos();
  });
});

function escapeHtml(str) {
  if (!str) return "";
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}