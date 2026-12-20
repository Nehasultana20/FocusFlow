
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const message = document.getElementById("message");

let tasks = JSON.parse(localStorage.getItem("myTasks")) || [];

function saveTasks() {
    localStorage.setItem("myTasks", JSON.stringify(tasks));
}

function displayTasks() {

    taskList.innerHTML = "";

    document.getElementById("totalTasks").textContent = tasks.length;

    document.getElementById("completedTasks").textContent =
        tasks.filter(task => task.completed).length;

    document.getElementById("pendingTasks").textContent =
        tasks.filter(task => !task.completed).length;

    if (tasks.length === 0) {
        taskList.innerHTML =
            '<li class="empty-state">No tasks yet. Add your first task!</li>';
        return;
    }

    tasks.forEach(function (task, index) {

        const li = document.createElement("li");
        li.className = "task-item";

        const taskName = document.createElement("span");
        taskName.className = "task-name";
        taskName.textContent = task.name;

        if (task.completed) {
            taskName.classList.add("done");
        }

        const actions = document.createElement("div");
        actions.className = "task-actions";

        const completeBtn = document.createElement("button");

        completeBtn.className = "complete-btn";
        completeBtn.textContent = task.completed ? "Undo" : "Complete";

        completeBtn.addEventListener("click", function () {

            tasks[index].completed = !tasks[index].completed;

            saveTasks();
            displayTasks();

        });

        const deleteBtn = document.createElement("button");

        deleteBtn.className = "delete-btn";
        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", function () {

            tasks.splice(index, 1);

            saveTasks();
            displayTasks();

        });

        actions.appendChild(completeBtn);
        actions.appendChild(deleteBtn);

        li.appendChild(taskName);
        li.appendChild(actions);

        taskList.appendChild(li);

    });

}

function addTask() {

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        message.textContent = "Please enter a task!";
        return;
    }

    const alreadyExists = tasks.some(function (task) {
        return task.name.toLowerCase() === taskText.toLowerCase();
    });

    if (alreadyExists) {
        message.textContent = "This task already exists!";
        return;
    }

    tasks.push({
        name: taskText,
        completed: false
    });

    saveTasks();
    displayTasks();

    taskInput.value = "";
    message.textContent = "";
    taskInput.focus();

}

addTaskBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        addTask();
    }

});

displayTasks();
