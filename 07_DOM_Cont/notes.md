# **Session 7: DOM: Display Data & Build Applications**


1. `textContent` vs `innerHTML`
2. Template literals
3. Creating cards from arrays of objects
4. `push()` and `splice()`
5. `querySelectorAll()`
6. Complete To-Do List application
7. Complete Quiz application

## **1. textContent vs innerHTML**

```
const userText = nameInput.value.trim();

// Display as plain text
safeBox.textContent = userText;

// Display as HTML
riskyBox.innerHTML = userText;
```

Example:

```
box.textContent = "<b>Hello</b>";
```

Displays the literal text `<b>Hello</b>`.

```
box.innerHTML = "<b>Hello</b>";
```

Displays **Hello** in bold.

## **2. Template literals**

```
const name = "Sara";
const grade = 90;

// Using +
const text1 = "Name: " + name + ", Grade: " + grade;

// Using template literals
const text2 = `Name: ${name}, Grade: ${grade}`;

console.log(text2);
```

## **3. Create one card**

```
const name = "Sara";
const grade = 90;

const cardHTML = `
    <div class="card">
        <h3>${name}</h3>
        <p>Grade: ${grade}</p>
    </div>
`;

container.innerHTML = cardHTML;
```

## **4. Array of objects**

```
const students = [
    { name: "Sara", grade: 90 },
    { name: "Omar", grade: 75 },
    { name: "Lina", grade: 82 }
];

console.log(students[0].name);
console.log(students.length);
```

## **5. Display multiple student cards**

```
let html = "";

for (let i = 0; i < students.length; i++) {
    html += `
        <div class="card">
            <h3>${students[i].name}</h3>
            <p>Grade: ${students[i].grade}</p>
        </div>
    `;
}

container.innerHTML = html;
```

**Important:** Build the HTML string first, then display it once. Avoid `innerHTML +=` inside a loop.

## **6. push() and splice()**

```
const todos = ["Study", "Sleep"];

// Add an item
todos.push("Exercise");

console.log(todos);

// Remove one item at index 1
todos.splice(1, 1);

console.log(todos);
```

- `push(item)` adds an item to the end.
- `splice(index, 1)` removes one item at a specific index.

## **7. querySelectorAll()**

```
const buttons = document.querySelectorAll(".deleteBtn");

console.log(buttons.length);

for (let i = 0; i < buttons.length; i++) {
    buttons[i].textContent = "Remove";
}
```

Unlike `querySelector()`, which selects the first matching element, `querySelectorAll()` selects all matching elements.

## **8. Complete To-Do List application**

**HTML**

```
<input type="text" id="todoInput" placeholder="New task">

<button id="addButton">Add</button>

<p id="message"></p>

<ul id="todoList"></ul>
```

**JavaScript**

```
let todos = ["Study", "Sleep"];

const todoInput = document.querySelector("#todoInput");
const addButton = document.querySelector("#addButton");
const todoList = document.querySelector("#todoList");
const message = document.querySelector("#message");

function renderTodos() {
    let html = "";

    for (let i = 0; i < todos.length; i++) {
        html += `
            <li>
                <span class="todoText"></span>
                <button class="deleteBtn">Delete</button>
            </li>
        `;
    }

    todoList.innerHTML = html;

    const texts = document.querySelectorAll(".todoText");
    const deleteButtons = document.querySelectorAll(".deleteBtn");

    for (let i = 0; i < todos.length; i++) {

        texts[i].textContent = todos[i];

        deleteButtons[i].addEventListener("click", function () {
            todos.splice(i, 1);
            renderTodos();
        });
    }
}

// Add a new task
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

// Initial display
renderTodos();
```

**How it works:**

1. `renderTodos()` builds and displays the list.
2. `querySelectorAll()` finds all task texts and Delete buttons.
3. `textContent` displays each task safely.
4. `splice()` deletes a task.
5. `push()` adds a task.
6. `renderTodos()` refreshes the page after every change.

## **9. Quiz – Array of objects**

```
const questions = [
    {
        question: "Which method adds an item?",
        options: ["push", "splice", "trim"],
        correct: 0
    },
    {
        question: "Which property reads an input?",
        options: [".style", ".value", ".src"],
        correct: 1
    }
];
```

The session shows a third question as an additional exercise, but doesn't provide its exact JavaScript object.

## **10. Quiz – State variables and showQuestion()**

```
let currentIndex = 0;
let score = 0;
let answered = false;

function showQuestion() {

    const q = questions[currentIndex];

    answered = false;

    questionText.textContent = q.question;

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
```

## **11. Quiz – Check the answer**

```
function checkAnswer(choice) {

    if (answered) {
        return;
    }

    answered = true;

    const q = questions[currentIndex];

    if (choice === q.correct) {
        score++;
    }
}
```

The `answered` variable prevents the same question from being scored more than once.

## **12. Quiz – Next question and final score**

```
nextButton.addEventListener("click", function () {

    currentIndex++;

    if (currentIndex < questions.length) {

        showQuestion();

    } else {

        questionText.textContent =
            "Score: " + score + " / " + questions.length;

        optionsBox.innerHTML = "";
    }
});
```

This resets the quiz and displays the first question again.

## **13. Other selection methods**

```
// Select one element by ID
const title = document.getElementById("title");

// Select all elements by class
const boxes = document.getElementsByClassName("box");

console.log(boxes.length);
```

Comparison:

| Method                     | Returns                        |
| -------------------------- | ------------------------------ |
| `querySelector()`          | First matching element         |
| `querySelectorAll()`       | All matching elements          |
| `getElementById()`         | One element by ID              |
| `getElementsByClassName()` | All matching elements by class |

## **14. The most important rule: Event order**

Always follow this order when creating buttons dynamically:

```
// 1. Build HTML
let html = "";

for (let i = 0; i < list.length; i++) {
    html += `<button class="myBtn">Click</button>`;
}

// 2. Display HTML
box.innerHTML = html;

// 3. Select buttons
const buttons = document.querySelectorAll(".myBtn");

// 4. Attach events
for (let i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", function () {
        console.log("Button clicked");
    });
}
```

**Remember:** Render first, then select elements, then attach events.

## **Final session cheat sheet**

| JavaScript           | Purpose                   |
| -------------------- | ------------------------- |
| `textContent`        | Display plain text        |
| `innerHTML`          | Display HTML              |
| `${}`                | Insert variables          |
| `` ` ` ``            | Template literals         |
| `+=`                 | Add to a string           |
| `for`                | Repeat code               |
| `push()`             | Add an array item         |
| `splice()`           | Remove an array item      |
| `querySelectorAll()` | Select multiple elements  |
| `addEventListener()` | Attach events             |
| `trim()`             | Remove surrounding spaces |
| `return`             | Stop function execution   |

