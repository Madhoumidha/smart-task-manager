// State
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

// DOM Elements
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const filters = document.querySelector(".filters");

// Save tasks to Local Storage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Create a new task
function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    const newTask = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();
    renderTasks();

    taskInput.value = "";
}

// Display tasks
function renderTasks() {
    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (currentFilter === "active") {
        filteredTasks = tasks.filter(task => !task.completed);
    } 
    else if (currentFilter === "completed") {
        filteredTasks = tasks.filter(task => task.completed);
    }

    filteredTasks.forEach(task => {
        const li = document.createElement("li");

        li.className = "task-item";
        li.dataset.id = task.id;

        li.innerHTML = `
            <input type="checkbox" class="complete-checkbox"
                ${task.completed ? "checked" : ""}>

            <span class="task-text ${task.completed ? "completed" : ""}">
                ${task.text}
            </span>

            <button class="edit-btn">Edit</button>
            <button class="delete-btn">Delete</button>
        `;

        taskList.appendChild(li);
    });

    updateTaskCount();
}

// Update task count
function updateTaskCount() {
    const activeTasks = tasks.filter(task => !task.completed).length;

    taskCount.textContent = `${activeTasks} active task(s)`;
}

// Edit task
function editTask(id) {
    const task = tasks.find(task => task.id === id);

    const newText = prompt("Edit your task:", task.text);

    if (newText !== null && newText.trim() !== "") {
        task.text = newText.trim();

        saveTasks();
        renderTasks();
    }
}

// Delete task
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);

    saveTasks();
    renderTasks();
}

// Toggle task completion
function toggleTask(id) {
    const task = tasks.find(task => task.id === id);

    task.completed = !task.completed;

    saveTasks();
    renderTasks();
}

// Add Task Event
addBtn.addEventListener("click", addTask);

// Add task using Enter key
taskInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});

// Event Delegation
taskList.addEventListener("click", function(event) {
    const taskItem = event.target.closest(".task-item");

    if (!taskItem) return;

    const taskId = Number(taskItem.dataset.id);

    if (event.target.classList.contains("delete-btn")) {
        deleteTask(taskId);
    }

    if (event.target.classList.contains("edit-btn")) {
        editTask(taskId);
    }

    if (event.target.classList.contains("complete-checkbox")) {
        toggleTask(taskId);
    }
});

// Filter Event Delegation
filters.addEventListener("click", function(event) {
    if (!event.target.classList.contains("filter-btn")) {
        return;
    }

    currentFilter = event.target.dataset.filter;

    document.querySelectorAll(".filter-btn").forEach(button => {
        button.classList.remove("active");
    });

    event.target.classList.add("active");

    renderTasks();
});

// Initial Rendering
renderTasks();