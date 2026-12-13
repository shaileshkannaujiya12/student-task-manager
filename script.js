
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
    let input = document.getElementById("taskInput");
    let taskText = input.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        text: taskText,
        completed: false
    });

    input.value = "";

    saveTasks();
    displayTasks();
}

function displayTasks() {
    let taskList = document.getElementById("taskList");
    let taskCount = document.getElementById("taskCount");
    let completedCount = document.getElementById("completedCount");

    taskList.innerHTML = "";

    tasks.forEach(function(task, index) {
        let li = document.createElement("li");

        let taskName = document.createElement("span");
        taskName.innerText = task.text;

        if (task.completed) {
            taskName.style.textDecoration = "line-through";
            taskName.style.color = "green";
        }

        let completeButton = document.createElement("button");
        completeButton.innerText = "Complete";
        completeButton.disabled = task.completed;

        completeButton.onclick = function() {
            completeTask(index);
        };

        let deleteButton = document.createElement("button");
        deleteButton.innerText = "Delete";

        deleteButton.onclick = function() {
            deleteTask(index);
        };

        li.appendChild(taskName);
        li.appendChild(completeButton);
        li.appendChild(deleteButton);

        taskList.appendChild(li);
    });

    taskCount.innerText = tasks.length;

    completedCount.innerText =
        tasks.filter(task => task.completed).length;
}

function completeTask(index) {
    tasks[index].completed = true;

    saveTasks();
    displayTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);

    saveTasks();
    displayTasks();
}

document.getElementById("taskInput").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});

displayTasks();
