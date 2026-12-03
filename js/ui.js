// Get the task list container
const taskList = document.getElementById("taskList");


// DISPLAY TASKS
export function displayTasks(tasks) {

    // Clear existing tasks
    taskList.innerHTML = "";

    // Check whether there are tasks
    if (tasks.length === 0) {

        const message = document.createElement("p");

        message.textContent = "No tasks available. Add your first task!";
        message.className = "empty-message";
        taskList.appendChild(message);

        return;
    }


    // Loop through every task
    tasks.forEach(task => {

        const taskCard = document.createElement("div");

        taskCard.className = "task-card";
        
      // Apply completed styling
        if (task.completed) {

            taskCard.classList.add("completed");

        }
     
        // Task title
        const title = document.createElement("span");

        title.textContent = task.title;


        // Complete button
        const completeBtn = document.createElement("button");

        completeBtn.textContent = task.completed ? "Undo" : "Complete";

        completeBtn.className = "complete-btn";

        completeBtn.dataset.id = task.id;


        // Edit button
        const editBtn = document.createElement("button");

        editBtn.textContent = "Edit";

        editBtn.className = "edit-btn";

        editBtn.dataset.id = task.id;


        // Delete button
        const deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";

        deleteBtn.className = "delete-btn";

        deleteBtn.dataset.id = task.id;


        // Add elements to task card
        taskCard.appendChild(title);

        taskCard.appendChild(completeBtn);

        taskCard.appendChild(editBtn);

        taskCard.appendChild(deleteBtn);


        // Add task card to task list
        taskList.appendChild(taskCard);

    });

}
// DISPLAY TASK STATISTICS

export function displayStatistics(tasks) {

    const totalTasks = document.getElementById("totalTasks");

    const completedTasks = document.getElementById("completedTasks");

    const pendingTasks = document.getElementById("pendingTasks");


    // Calculate total tasks
    const total = tasks.length;


    // Calculate completed tasks using reduce()
    const completed = tasks.reduce((count, task) => {

        return count + (task.completed ? 1 : 0);

    }, 0);


    // Calculate pending tasks
    const pending = total - completed;


    // Update HTML
    totalTasks.textContent = total;

    completedTasks.textContent = completed;

    pendingTasks.textContent = pending;

}