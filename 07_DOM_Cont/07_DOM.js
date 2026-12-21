
// ======================================
// 1. textContent vs innerHTML
// ======================================

const nameInput = document.querySelector("#nameInput");
const showTextButton = document.querySelector("#showTextButton");

const safeBox = document.querySelector("#safeBox");
const riskyBox = document.querySelector("#riskyBox");

showTextButton.addEventListener("click", function () {

    const userText = nameInput.value.trim();

    safeBox.textContent = userText;

    riskyBox.innerHTML = userText;

});


// ======================================
// 2. Template Literals
// ======================================

const name = "Sara";
const grade = 90;

// Using +
const text1 = "Name: " + name + ", Grade: " + grade;

// Using template literals
const text2 = `Name: ${name}, Grade: ${grade}`;

console.log(text1);
console.log(text2);

document.querySelector("#templateResult").textContent = text2;


// ======================================
// 3. Student Cards
// ======================================

const students = [
    { name: "Sara", grade: 90 },
    { name: "Omar", grade: 75 },
    { name: "Lina", grade: 82 },
    { name: "Ahmed", grade: 95 }
];

const studentContainer =
    document.querySelector("#studentContainer");

let html = "";

for (let i = 0; i < students.length; i++) {

    html += `
        <div class="card">
            <h3>${students[i].name}</h3>
            <p>Grade: ${students[i].grade}</p>
        </div>
    `;

}

studentContainer.innerHTML = html;


// ======================================
// 4. To-Do List
// ======================================

let todos = ["Study", "Sleep"];

const todoInput = document.querySelector("#todoInput");
const addButton = document.querySelector("#addButton");
const todoList = document.querySelector("#todoList");
const message = document.querySelector("#message");


// Render To-Do List

function renderTodos() {

    let html = "";

    for (let i = 0; i < todos.length; i++) {

        html += `
            <li>
                <span class="todoText"></span>

                <button class="deleteBtn">
                    Delete
                </button>
            </li>
        `;

    }

    todoList.innerHTML = html;

    const texts = document.querySelectorAll(".todoText");

    const deleteButtons =
        document.querySelectorAll(".deleteBtn");


    for (let i = 0; i < todos.length; i++) {

        texts[i].textContent = todos[i];

        deleteButtons[i].addEventListener("click", function () {

            todos.splice(i, 1);

            renderTodos();

        });

    }

}


// Add Task

addButton.addEventListener("click", function () {

    const newTodo = todoInput.value.trim();

    if (newTodo === "") {

        message.textContent = "Please write a task.";

        return;

    }

    todos.push(newTodo);

    todoInput.value = "";

    message.textContent = "";

    renderTodos();

});


// Initial Display

renderTodos();


// ======================================
// 5. Quiz
// ======================================

// Quiz Data

const questions = [

    {
        question: "Which method adds an item to an array?",

        options: ["push()", "splice()", "trim()"],

        correct: 0
    },

    {
        question: "Which property reads an input value?",

        options: [".style", ".value", ".src"],

        correct: 1
    },

    {
        question: "Which property displays plain text?",

        options: ["innerHTML", "textContent", "push()"],

        correct: 1
    }

];


// Quiz Elements

const questionText = document.querySelector("#questionText");

const optionsBox = document.querySelector("#optionsBox");

const quizMessage = document.querySelector("#quizMessage");

const nextButton = document.querySelector("#nextButton");

const restartButton = document.querySelector("#restartButton");


// Quiz State

let currentIndex = 0;

let score = 0;

let answered = false;


// Show Question

function showQuestion() {

    const q = questions[currentIndex];

    answered = false;

    questionText.textContent = q.question;

    quizMessage.textContent = "";

    nextButton.hidden = true;

    restartButton.hidden = true;

    let html = "";

    for (let i = 0; i < q.options.length; i++) {

        html += `
            <button class="optionBtn"></button>
        `;

    }

    optionsBox.innerHTML = html;


    const buttons = document.querySelectorAll(".optionBtn");


    for (let i = 0; i < buttons.length; i++) {

        buttons[i].textContent = q.options[i];

        buttons[i].addEventListener("click", function () {

            checkAnswer(i);

        });

    }

}


// Check Answer

function checkAnswer(choice) {

    if (answered) {

        return;

    }

    answered = true;

    const q = questions[currentIndex];

    if (choice === q.correct) {

        score++;

        quizMessage.textContent = "Correct Answer!";

    } else {

        quizMessage.textContent = "Wrong Answer!";

    }

    nextButton.hidden = false;

}


// Next Question

nextButton.addEventListener("click", function () {

    currentIndex++;

    if (currentIndex < questions.length) {

        showQuestion();

    } else {

        questionText.textContent =
            "Final Score: " + score + " / " + questions.length;

        optionsBox.innerHTML = "";

        quizMessage.textContent = "Quiz Completed!";

        nextButton.hidden = true;

        restartButton.hidden = false;

    }

});


// Restart Quiz

restartButton.addEventListener("click", function () {

    currentIndex = 0;

    score = 0;

    answered = false;

    showQuestion();

});


// Start Quiz

showQuestion();


// ======================================
// 6. Other Selection Methods
// ======================================

const title = document.getElementById("questionText");

const boxes = document.getElementsByClassName("card");

console.log(title);

console.log(boxes.length);
