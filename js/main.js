// ==========================================
// 1. IMPORT MODULES
// ==========================================

import {
    addTask,
    getTasks,
    deleteTask,
    toggleTask,
    editTask
} from "./taskService.js";

import {
    displayTasks,
    displayStatistics
} from "./ui.js";
import { 
    getRandomQuote } from "./quoteService.js";

// ==========================================
// 2. GET HTML ELEMENTS
// ==========================================

const taskForm = document.getElementById("taskForm");

const taskInput = document.getElementById("taskInput");

const taskList = document.getElementById("taskList");

const filterButtons = document.querySelectorAll(".filter-btn");


// ==========================================
// 3. APPLICATION STATE
// ==========================================

let currentFilter = "all";


// ==========================================
// 4. RENDER TASKS
// ==========================================

function renderTasks() {

    // Get all tasks
    const tasks = getTasks();

    let filteredTasks = tasks;


    // Apply selected filter
    if (currentFilter === "completed") {

        filteredTasks = tasks.filter(task => task.completed);

    }

    else if (currentFilter === "pending") {

        filteredTasks = tasks.filter(task => !task.completed);

    }


    // Display tasks
    displayTasks(filteredTasks);


    // Update statistics
    displayStatistics(tasks);

}


// ==========================================
// 5. ADD TASK
// ==========================================

taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = taskInput.value.trim();


    // Validate input
    if (title === "") {

        alert("Please enter a task!");

        return;

    }


    // Add new task
    addTask(title);


    // Clear input field
    taskInput.value = "";


    // Refresh task display
    renderTasks();

});


// ==========================================
// 6. HANDLE TASK ACTIONS
// ==========================================

taskList.addEventListener("click", function(event) {

    const id = Number(event.target.dataset.id);


    // Check whether a valid task button was clicked
    if (!id) return;


    // DELETE TASK
    if (event.target.classList.contains("delete-btn")) {

        const confirmDelete = confirm("Are you sure you want to delete this task?");

        if (confirmDelete) {

            deleteTask(id);

            renderTasks();

        }

    }


    // COMPLETE / UNDO TASK
    else if (event.target.classList.contains("complete-btn")) {

        toggleTask(id);

        renderTasks();

    }


    // EDIT TASK
    else if (event.target.classList.contains("edit-btn")) {

        const tasks = getTasks();

        const selectedTask = tasks.find(task => task.id === id);


        if (selectedTask) {

            const newTitle = prompt(
                "Edit your task:",
                selectedTask.title
            );


            // Check user input
            if (newTitle !== null && newTitle.trim() !== "") {

                editTask(id, newTitle.trim());

                renderTasks();

            }

            else if (newTitle !== null) {

                alert("Task name cannot be empty!");

            }

        }

    }

});


// ==========================================
// 7. TASK FILTERING
// ==========================================

filterButtons.forEach(button => {

    button.addEventListener("click", function() {

        // Get selected filter
        currentFilter = button.dataset.filter;


        // Remove active class from all buttons
        filterButtons.forEach(btn => {

            btn.classList.remove("active");

        });


        // Highlight selected button
        button.classList.add("active");


        // Display filtered tasks
        renderTasks();

    });

});


// ==========================================
// 8. INITIALIZE APPLICATION
// ==========================================

renderTasks();
// ==========================================
// DAILY QUOTE
// ==========================================

async function loadQuote() {

    const quoteText = document.getElementById("quoteText");

    const quoteAuthor = document.getElementById("quoteAuthor");


    try {

        // Display loading message
        quoteText.textContent = "Loading inspiration...";

        quoteAuthor.textContent = "";


        // Fetch random quote
        const quoteData = await getRandomQuote();


        // Display quote
        quoteText.textContent = `"${quoteData.quote}"`;

        quoteAuthor.textContent = `— ${quoteData.author}`;


    }

    catch (error) {

        quoteText.textContent = "Unable to load quote. Please try again.";

        quoteAuthor.textContent = "";

    }

}


// Load quote when application starts
loadQuote();


// Refresh quote button
const refreshQuote = document.getElementById("refreshQuote");

refreshQuote.addEventListener("click", loadQuote);

// ==========================================
// DISPLAY CURRENT DATE
// ==========================================

function displayCurrentDate() {

    const dateElement = document.getElementById("currentDate");

    const today = new Date();

    const options = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    };

    dateElement.textContent = today.toLocaleDateString("en-IN", options);

}

displayCurrentDate();