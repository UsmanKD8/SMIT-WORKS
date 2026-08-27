// DOM Elements
const loginPage = document.getElementById("loginPage");
const homePage = document.getElementById("homePage");
const loginForm = document.getElementById("loginForm");
const userEmailInput = document.getElementById("userEmail");
const displayUserEmail = document.getElementById("displayUserEmail");
const logoutBtn = document.getElementById("logoutBtn");

const noteForm = document.getElementById("noteForm");
const noteTitle = document.getElementById("noteTitle");
const noteDescription = document.getElementById("noteDescription");
const notesContainer = document.getElementById("notesContainer");
const notesCount = document.getElementById("notesCount");

// 3. Check User Login Function
function checkUserLogin() {
  const savedEmail = localStorage.getItem("user_email");

  if (savedEmail) {
    // Show Home Page
    loginPage.classList.add("hidden");
    homePage.classList.remove("hidden");
    displayUserEmail.textContent = savedEmail;
    displayNotes();
  } else {
    // Show Login Page
    loginPage.classList.remove("hidden");
    homePage.classList.add("hidden");
  }
}

// 2. Login Event: Save Email to LocalStorage
loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = userEmailInput.value.trim();

  if (email) {
    localStorage.setItem("user_email", email);
    loginForm.reset();
    checkUserLogin();
  }
});

// 7. Logout Function
logoutBtn.addEventListener("click", () => {
  localStorage.removeItem("user_email");
  checkUserLogin();
});

// 5. Submit Note: Save to LocalStorage
noteForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const title = noteTitle.value.trim();
  const desc = noteDescription.value.trim();

  if (!title || !desc) return;

  const newNote = {
    id: Date.now(),
    title: title,
    description: desc,
    createdOn: new Date().toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    })
  };

  // Fetch current user notes array
  const existingNotes = JSON.parse(localStorage.getItem("user_notes")) || [];
  existingNotes.unshift(newNote);

  // Update in LocalStorage
  localStorage.setItem("user_notes", JSON.stringify(existingNotes));

  noteForm.reset();
  displayNotes();
});

// 6. Display Notes from LocalStorage
function displayNotes() {
  const notes = JSON.parse(localStorage.getItem("user_notes")) || [];
  notesCount.textContent = notes.length;

  if (notes.length === 0) {
    notesContainer.innerHTML = `
      <div class="empty-state">
        <i class="fa-regular fa-clipboard" style="font-size: 32px; margin-bottom: 8px; display: block;"></i>
        No notes found. Create your first note above!
      </div>
    `;
    return;
  }

  notesContainer.innerHTML = notes
    .map(
      (note) => `
      <article class="note-item">
        <div>
          <h4>${escapeHtml(note.title)}</h4>
          <p>${escapeHtml(note.description)}</p>
        </div>
        <div class="note-footer">
          <span class="note-time"><i class="fa-regular fa-clock"></i> ${note.createdOn}</span>
          <button class="btn-delete" title="Delete Note" onclick="deleteNote(${note.id})">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </div>
      </article>
    `
    )
    .join("");
}

// Delete Note Helper
window.deleteNote = function (noteId) {
  let notes = JSON.parse(localStorage.getItem("user_notes")) || [];
  notes = notes.filter((n) => n.id !== noteId);
  localStorage.setItem("user_notes", JSON.stringify(notes));
  displayNotes();
};

// XSS Protection Helper
function escapeHtml(str) {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// Initial state execution on page load
checkUserLogin();