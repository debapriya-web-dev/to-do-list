// Load tasks from localStorage
document.addEventListener("DOMContentLoaded", loadTasks);

function addTask() {
  const taskInput = document.getElementById("taskInput");
  const taskDate = document.getElementById("taskDate");

  if (taskInput.value.trim() === "") {
    alert("Please enter a task!");
    return;
  }

  const task = {
    text: taskInput.value,
    date: taskDate.value,
    completed: false
  };

  saveTask(task);
  taskInput.value = "";
  taskDate.value = "";
  loadTasks();
}

function saveTask(task) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  const taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  tasks.forEach((task, index) => {
    let li = document.createElement("li");
    li.className = task.completed ? "completed" : "";

    li.innerHTML = `
      <span>${task.text} - <small>${task.date || "No deadline"}</small></span>
      <div>
        <button onclick="toggleComplete(${index})">✔</button>
        <button onclick="deleteTask(${index})">✖</button>
      </div>
    `;

    taskList.appendChild(li);
  });

  updateProgress();
}

function toggleComplete(index) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks[index].completed = !tasks[index].completed;
  localStorage.setItem("tasks", JSON.stringify(tasks));
  loadTasks();
}

function deleteTask(index) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  loadTasks();
}

function updateProgress() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  let completed = tasks.filter(task => task.completed).length;
  let total = tasks.length;

  let progressPercent = total > 0 ? (completed / total) * 100 : 0;

  document.getElementById("progress").style.width = progressPercent + "%";
  document.getElementById("progressText").innerText =
    Math.round(progressPercent) + "% Completed";
}
