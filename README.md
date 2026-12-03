# WorkPulse

### Plan. Focus. Flow.

WorkPulse is a responsive task management web application that helps
users organize daily tasks, track progress, and stay focused. It is
built with **HTML, CSS, and vanilla JavaScript**, using ES Modules to
keep the code organized.

## Features

-   **Add tasks** --- create tasks with a simple input form.
-   **Edit tasks** --- update an existing task.
-   **Delete tasks** --- remove tasks with a confirmation prompt.
-   **Mark tasks complete or pending** --- track task progress.
-   **Filter tasks** --- view all, completed, or pending tasks.
-   **Task statistics** --- see total, completed, and pending task
    counts.
-   **Daily inspiration** --- fetch a random quote from the DummyJSON
    Quotes API.
-   **Persistent tasks** --- save tasks in the browser using Local
    Storage.
-   **Responsive interface** --- use the app on desktop, tablet, and
    mobile screens.

## Built With

-   HTML5
-   CSS3
-   JavaScript (ES6+)
-   JavaScript ES Modules
-   Fetch API
-   Local Storage
-   [DummyJSON Quotes API](https://dummyjson.com/quotes/random)

## Project Structure

``` text
WorkPulse/
├── index.html
├── assets/
│   └── taskflow-logo.webp
├── css/
│   └── style.css
└── js/
    ├── main.js
    ├── taskService.js
    ├── ui.js
    └── quoteService.js
```

## Run Locally

Because WorkPulse uses JavaScript ES Modules, run it through a local web
server rather than opening `index.html` directly.

1.  Clone this repository:

    ``` bash
    git clone https://github.com/YOUR-USERNAME/WorkPulse.git
    ```

2.  Open the project folder in Visual Studio Code.

3.  Start a local server using the **Live Server** extension.

4.  Open the local URL provided by Live Server in your browser.

Replace `YOUR-USERNAME` with your GitHub username after creating the
repository.

## How It Works

-   `main.js` connects the application logic to the page, handles user
    interactions, applies filters, and refreshes the task display.
-   `taskService.js` manages task data and stores it in Local Storage.
-   `ui.js` creates task elements and updates the task statistics.
-   `quoteService.js` requests a random inspirational quote from the
    DummyJSON API.

## Learning Concepts

-   Variables, functions, conditions, arrays, and objects
-   Array methods: `map()`, `filter()`, `reduce()`, and `forEach()`
-   Destructuring and the spread operator
-   DOM manipulation and event listeners
-   ES Modules (`import` and `export`)
-   Fetch API, JSON, and `async` / `await`
-   Error handling with `try...catch`
-   Browser Local Storage

## API

WorkPulse uses the DummyJSON random quote endpoint:

`https://dummyjson.com/quotes/random`

An internet connection is required to load or refresh the quote. If the
request fails, the application displays a fallback message.

## Future Improvements

-   Add task due dates and priority levels.
-   Add search functionality.
-   Add task categories.
-   Add dark and light themes.

## Author

**Meghith Sunil T.**

------------------------------------------------------------------------

*WorkPulse --- Plan. Focus. Flow.*
