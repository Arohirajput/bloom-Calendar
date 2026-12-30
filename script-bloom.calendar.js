const monthYear = document.getElementById("month-Year");
const calendarDays = document.getElementById("calendarDays");

const prevMonth = document.getElementById("prev-Month");
const nextMonth = document.getElementById("next-Month");

const selectedDateText = document.getElementById("selected-Date");
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("task-Input");
const taskList = document.getElementById("task-List");

let currentDate = new Date();
let selectedDate = new Date();

let tasks = JSON.parse(localStorage.getItem("bloomTasks")) || {};

function getDateKey(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function saveTasks() {
    localStorage.setItem("bloomTasks", JSON.stringify(tasks));
}

function renderCalendar() {

    calendarDays.innerHTML = "";

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    monthYear.textContent = currentDate.toLocaleString(
        "en-US",
        { month: "long", year: "numeric" }
    );

    const firstDay = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();

    for (let i = 0; i < firstDay; i++) {
        const empty = document.createElement("div");
        calendarDays.appendChild(empty);
    }

    for (let day = 1; day <= totalDays; day++) {

        const date = new Date(year, month, day);
        const dayElement = document.createElement("div");

        dayElement.className = "day";
        dayElement.textContent = day;

        const key = getDateKey(date);

        if (key === getDateKey(new Date())) {
            dayElement.classList.add("today");
        }

        if (key === getDateKey(selectedDate)) {
            dayElement.classList.add("selected");
        }

        if (tasks[key] && tasks[key].length > 0) {
            dayElement.textContent = day + " •";
        }

        dayElement.addEventListener("click", () => {
            selectedDate = date;
            renderCalendar();
            renderTasks();
        });

        calendarDays.appendChild(dayElement);
    }
}

function renderTasks() {

    const key = getDateKey(selectedDate);

    selectedDateText.textContent =
        selectedDate.toDateString();

    taskList.innerHTML = "";

    const dailyTasks = tasks[key] || [];

    dailyTasks.forEach((task, index) => {

        const li = document.createElement("li");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        const span = document.createElement("span");
        span.className = "task-text";
        span.textContent = task.text;

        if (task.completed) {
            span.classList.add("completed");
        }

        checkbox.addEventListener("change", () => {
            task.completed = checkbox.checked;
            saveTasks();
            renderTasks();
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {
            tasks[key].splice(index, 1);
            saveTasks();
            renderTasks();
            renderCalendar();
        });

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteButton);

        taskList.appendChild(li);
    });
}

taskForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const text = taskInput.value.trim();

    if (text === "") return;

    const key = getDateKey(selectedDate);

    if (!tasks[key]) {
        tasks[key] = [];
    }

    tasks[key].push({
        text: text,
        completed: false
    });

    saveTasks();

    taskInput.value = "";

    renderTasks();
    renderCalendar();
});

prevMonth.addEventListener("click", () => {
    currentDate.setMonth(currentDate.getMonth() - 1);
    renderCalendar();
});

nextMonth.addEventListener("click", () => {
    currentDate.setMonth(currentDate.getMonth() + 1);
    renderCalendar();
});

renderCalendar();
renderTasks();
