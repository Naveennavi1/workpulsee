// ==========================================
// 1. LOAD TASKS FROM LOCAL STORAGE
// ==========================================

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


// ==========================================
// 2. SAVE TASKS TO LOCAL STORAGE
// ==========================================

function saveTasks() {

    localStorage.setItem("tasks", JSON.stringify(tasks));

}


// ==========================================
// 3. ADD TASK
// ==========================================

export function addTask(title) {

    const newTask = {

        id: Date.now(),

        title: title,

        completed: false

    };

    tasks.push(newTask);

    saveTasks();

    return newTask;

}


// ==========================================
// 4. GET ALL TASKS
// ==========================================

export function getTasks() {

    return [...tasks];

}


// ==========================================
// 5. DELETE TASK
// ==========================================

export function deleteTask(id) {

    tasks = tasks.filter(task => task.id !== id);

    saveTasks();

}


// ==========================================
// 6. COMPLETE / UNDO TASK
// ==========================================

export function toggleTask(id) {

    tasks = tasks.map(task => {

        if (task.id === id) {

            return {

                ...task,

                completed: !task.completed

            };

        }

        return task;

    });

    saveTasks();

}


// ==========================================
// 7. EDIT TASK
// ==========================================

export function editTask(id, newTitle) {

    tasks = tasks.map(task => {

        if (task.id === id) {

            return {

                ...task,

                title: newTitle

            };

        }

        return task;

    });

    saveTasks();

}