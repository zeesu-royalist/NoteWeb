const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const notesContainer = document.querySelector(".notes-container");
const createBtn = document.querySelector(".btn"); 

// Toggle Navbar
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('show');
});

// Load Notes from storage
function showNotes() {
  try {
    notesContainer.innerHTML = localStorage.getItem("notes") || "";
  } catch {
    notesContainer.innerHTML = "";
  }
}
showNotes();

// Update localStorage
function updateStorage() {
  localStorage.setItem("notes", notesContainer.innerHTML);
}

// Create Note
createBtn.addEventListener("click", () => {
  let inputBox = document.createElement("div");
  inputBox.className = "input-box";
  inputBox.contentEditable = "true";

  let img = document.createElement("img");
  img.src = "delete.png";
  img.alt = "Delete";

  inputBox.appendChild(img);
  notesContainer.appendChild(inputBox);
  updateStorage();
});

// Handle note actions
notesContainer.addEventListener("click", e => {
  if (e.target.tagName === "IMG") {
    e.target.parentElement.classList.add("fade-out");
    setTimeout(() => {
      e.target.parentElement.remove();
      updateStorage();
    }, 200);
  }
});

// Auto save on typing
notesContainer.addEventListener("input", updateStorage);

// Enter = new line (fix deprecated execCommand)
notesContainer.addEventListener("keydown", e => {
  if (e.key === "Enter") {
    document.execCommand("insertHTML", false, "<br><br>");
    e.preventDefault();
  }
});

// Footer year auto update
document.getElementById("year").textContent = new Date().getFullYear();
