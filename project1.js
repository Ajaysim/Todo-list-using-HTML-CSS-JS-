// Select elements
const addButton = document.getElementById("addbutton");
const todoInput = document.querySelector(".todo-input");
const todoList = document.getElementById("todoList");
const emptyState = document.getElementById("empty-state");
const searchInput = document.getElementById("Search-Input");

// Function to toggle empty state visibility
function toggleEmptyState() {
  if (todoList.children.length === 0) {
    emptyState.style.display = "block";
  } else {
    emptyState.style.display = "none";
  }
}

// Add new task
addButton.addEventListener("click", () => {
  const taskText = todoInput.value.trim();

  if (taskText === "") return; // prevent empty task

  // Create li
  const li = document.createElement("li");
  li.textContent = taskText;
  li.classList.add("todo-item");

  // Add delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "❌";
  deleteBtn.classList.add("delete-btn");
  deleteBtn.style.marginLeft = "10px";

  deleteBtn.addEventListener("click", () => {
    li.remove();
    toggleEmptyState();
  });

  li.appendChild(deleteBtn);
  todoList.appendChild(li);

  // Clear input
  todoInput.value = "";

  toggleEmptyState();
});

// Search tasks
searchInput.addEventListener("input", () => {
  const searchText = searchInput.value.toLowerCase();
  const tasks = document.querySelectorAll(".todo-item");

  tasks.forEach(task => {
    if (task.textContent.toLowerCase().includes(searchText)) {
      task.style.display = "list-item";
    } else {
      task.style.display = "none";
    }
  });
});

// Initial empty state check
toggleEmptyState();
