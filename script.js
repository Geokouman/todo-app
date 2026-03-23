// Επιλογή στοιχείων
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

// Φόρτωση tasks από localStorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Συνάρτηση για εμφάνιση tasks
function renderTasks() {
  taskList.innerHTML = ""; // Καθαρίζει τη λίστα
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.textContent = task;
    
    // Κουμπί διαγραφής
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Διαγραφή";
    deleteBtn.onclick = () => {
      tasks.splice(index, 1);
      saveTasks();
      renderTasks();
    };

    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });
}

// Αποθήκευση στο localStorage
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Προσθήκη task
addTaskBtn.addEventListener("click", () => {
  const task = taskInput.value.trim();
  if (task) {
    tasks.push(task);
    taskInput.value = "";
    saveTasks();
    renderTasks();
  }
});

// Enter key για προσθήκη
taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTaskBtn.click();
});

// Initial render
renderTasks();