let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

displayTasks();

function addTask(){

  let taskInput = document.getElementById("taskInput");

  let taskText = taskInput.value;

  if(taskText === ""){
    alert("Please enter a task");
    return;
  }

  let task = {
    text: taskText,
    completed: false
  };

  tasks.push(task);

  localStorage.setItem("tasks", JSON.stringify(tasks));

  taskInput.value = "";

  displayTasks();
}

function displayTasks(){

  let taskList = document.getElementById("task-list");

  taskList.innerHTML = "";

  tasks.forEach((task, index) => {

    taskList.innerHTML += `

      <div class="task-card">

        <p class="${task.completed ? 'completed' : ''}">
          ${task.text}
        </p>

        <div class="task-buttons">

          <button class="complete-btn"
                  onclick="completeTask(${index})">

            Complete

          </button>

          <button class="delete-btn"
                  onclick="deleteTask(${index})">

            Delete

          </button>

        </div>

      </div>

    `;
  });

  document.getElementById("task-count").innerText =
  "Total Tasks: " + tasks.length;
}

function completeTask(index){

  tasks[index].completed =
  !tasks[index].completed;

  localStorage.setItem("tasks", JSON.stringify(tasks));

  displayTasks();
}

function deleteTask(index){

  tasks.splice(index,1);

  localStorage.setItem("tasks", JSON.stringify(tasks));

  displayTasks();
}