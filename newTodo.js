// DOM elements
const inputBox = document.getElementById('inputBox');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');

// Add new task
function addTask() {
    let inputText = inputBox.value.trim();

    if (inputText == "") {
        alert("You must write a task...");
    } else {
        const li = document.createElement('li');

        const chBox = document.createElement('input');
        chBox.type = "checkbox";
        chBox.id = "chBox";

        const p = document.createElement('p');
        p.textContent = inputText;

        const deleteBtn = document.createElement('button');
        deleteBtn.innerText = "x";
        deleteBtn.id = "deleteBtn";

        li.appendChild(chBox);
        li.appendChild(p);
        li.appendChild(deleteBtn);

        todoList.appendChild(li);

        saveLocalTasks(inputText);
        inputBox.value = "";
    }
}

// Delete task
function deleteTodo(e) {
    if (e.target.id === "deleteBtn") {
        e.target.parentElement.remove();
        deleteLocalTask(e.target.parentElement);
    }
}

// Mark task as complete/incomplete
function taskDone(e) {
    if (e.target.type === "checkbox") {
        const ptext = e.target.parentElement.querySelector("p");
        if (e.target.checked) {
            ptext.style.textDecoration = "line-through";
            ptext.style.opacity = "0.5";
        } else {
            ptext.style.textDecoration = "none";
            ptext.style.opacity = "1";
        }
    }
}

// Save task to localStorage
const saveLocalTasks = (task) => {
    let taskArray = localStorage.getItem("addedTask")
        ? JSON.parse(localStorage.getItem("addedTask"))
        : [];

    taskArray.push(task);
    localStorage.setItem("addedTask", JSON.stringify(taskArray));
}

// Load tasks from localStorage
const getLocalTask = () => {
    let taskArray = localStorage.getItem("addedTask")
        ? JSON.parse(localStorage.getItem("addedTask"))
        : [];

    taskArray.forEach(task => {
        const li = document.createElement('li');

        const chBox = document.createElement('input');
        chBox.type = "checkbox";
        chBox.id = "chBox";

        const p = document.createElement('p');
        p.textContent = task;

        const deleteBtn = document.createElement('button');
        deleteBtn.innerText = "X";
        deleteBtn.id = "deleteBtn";

        li.appendChild(chBox);
        li.appendChild(p);
        li.appendChild(deleteBtn);

        todoList.appendChild(li);
    });
}

// Delete task from localStorage
const deleteLocalTask = (task) => {
    let taskArray = localStorage.getItem("addedTask")
        ? JSON.parse(localStorage.getItem("addedTask"))
        : [];

    let taskText = task.children[1].innerText;
    let taskIndex = taskArray.indexOf(taskText);
    taskArray.splice(taskIndex, 1);

    localStorage.setItem("addedTask", JSON.stringify(taskArray));
}

// Event listeners
document.addEventListener('DOMContentLoaded', getLocalTask);
addBtn.addEventListener('click', addTask);
todoList.addEventListener("click", deleteTodo);
todoList.addEventListener("change", taskDone);