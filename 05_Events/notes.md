# **Session 5: Events: Make the Page Respond**

**Session goal:** You will learn how to make web pages interactive using JavaScript Events. You will create buttons, respond to user actions, read input values, and display results on the page.

## **1. Learning Objectives**

By the end of this session, students will be able to:

- Understand what JavaScript Events are.
- Connect a button to a JavaScript function using `onclick`.
- Use different events for different functions.
- Select HTML elements using `querySelector()`.
- Use `addEventListener()` to handle events.
- Read input values using `.value`.
- Display results using `.textContent`.
- Understand the difference between inline events and `addEventListener()`.

## **2. Introduction: What Are Events?**

In previous sessions, we executed JavaScript directly when the page loaded or used `console.log()` to display results.

But what if we want something to happen when the user clicks a button?

This is where **Events** become useful.

An event is an action that happens on a webpage.

Examples:

- The user clicks a button.
- The user changes a selection.
- The user types inside an input.
- The user moves the mouse over an element.
- The user moves the mouse away from an element.

**The basic idea:**

**1. Event happens**

The user clicks a button.

**2. Function executes**

JavaScript runs the function.

**3. Result appears**

The page displays a message.

## **3. First Method: Using onclick Inside HTML**

We can connect a button directly to a JavaScript function using the `onclick` attribute.

### **Example 1: Create a Button That Displays a Welcome Message**

```
<!-- Example 1: Button with onclick -->

<!DOCTYPE html>
<html>
<head>
    <title>My First Event</title>
</head>
<body>

    <h1>Welcome to JavaScript Events</h1>

    <button onclick="sayHello()">
        Click Me
    </button>

    <script>
        function sayHello() {
            alert("Hello! Welcome to JavaScript.");
        }
    </script>

</body>
</html>
```

**Explanation:**

- `button` creates a button.
- `onclick` means when the user clicks.
- `sayHello()` calls the JavaScript function.
- `alert()` displays a message.

**Important:** The event attribute inside HTML is called `onclick`.

### **Task 1: Create a Welcome Button**

Create a page containing:

- A heading: `My First Interactive Page`
- A button: `Say Welcome`
- A function called `welcomeUser()`

When the user clicks the button, display:

`Welcome to My Website!`

## **4. Different Events for Different Functions**

We can use different events to execute different functions.

Some common events:

| Event         | Meaning                            |
| ------------- | ---------------------------------- |
| `onclick`     | When an element is clicked         |
| `onchange`    | When an input or selection changes |
| `onmouseover` | When the mouse enters an element   |
| `onmouseout`  | When the mouse leaves an element   |

### **Example 2: Different Buttons for Different Functions**

```
<!-- Example 2: Different Buttons and Functions -->

<!DOCTYPE html>
<html>
<head>
    <title>Different Events</title>
</head>
<body>

    <h1>JavaScript Events</h1>

    <button onclick="showMessage()">
        Show Message
    </button>

    <button onclick="showDate()">
        Show Date
    </button>

    <button onclick="showGoodbye()">
        Say Goodbye
    </button>

    <script>
        function showMessage() {
            alert("Hello Student!");
        }

        function showDate() {
            alert("Today is a great day to learn JavaScript!");
        }

        function showGoodbye() {
            alert("Goodbye!");
        }
    </script>

</body>
</html>
```

**Explanation:**

Each button calls a different function.

### **Task 2: Create Three Buttons**

Create three buttons:

1. `Show Name`
2. `Show Age`
3. `Show City`

Each button should execute a different function and display a different message.

## **5. Calculate Approximate Age Using Input**

Now we will read information entered by the user.

We need two new concepts:

- `.value` reads the value entered inside an input.
- `textContent` changes the text displayed inside an HTML element.

### **Example 3: Calculate Approximate Age From Birth Year**

```
<!-- Example 3: Calculate Approximate Age -->

<!DOCTYPE html>
<html>
<head>
    <title>Age Calculator</title>
</head>
<body>

    <h1>Age Calculator</h1>

    <label>Enter Your Birth Year:</label>

    <input type="number" id="birthYear">

    <button onclick="calculateAge()">
        Calculate Age
    </button>

    <p id="result"></p>

    <script>
        function calculateAge() {
            let birthYear = Number(
                document.querySelector("#birthYear").value
            );

            let currentYear = 2026;

            let age = currentYear - birthYear;

            document.querySelector("#result").textContent =
                "Your approximate age is " + age;
        }
    </script>

</body>
</html>
```

**Explanation of the new concepts:**

**1. querySelector()**

Selects an HTML element using a CSS selector.

```
document.querySelector("#birthYear");
```

- `#birthYear` selects an element with the ID `birthYear`.
- `document` represents the webpage.

**2. value**

Gets the value entered by the user.

```
let birthYear = document.querySelector("#birthYear").value;
```

**3. Number()**

Converts the input value from a string into a number so we can perform calculations.

**4. textContent**

Changes the text inside an HTML element.

```
document.querySelector("#result").textContent = "Hello!";
```

### **Task 3: Calculate Remaining Years**

Create an input where the user enters their current age.

When the user clicks a button, display how many years remain until they reach 60.

Example:

`You have 30 years until you reach 60.`

## **6. Change Event: Respond When a Selection Changes**

The `onchange` event happens when the user changes a selection.

### **Example 4: Display a Message When the User Changes Their Choice**

```
<!-- Example 4: Change Event -->

<!DOCTYPE html>
<html>
<head>
    <title>Change Event</title>
</head>
<body>

    <h1>Choose Your Favorite Language</h1>

    <select id="language" onchange="showLanguage()">

        <option value="">Choose a language</option>

        <option value="JavaScript">JavaScript</option>

        <option value="Python">Python</option>

        <option value="Java">Java</option>

    </select>

    <p id="result"></p>

    <script>
        function showLanguage() {
            let language = document.querySelector("#language").value;

            document.querySelector("#result").textContent =
                "You selected: " + language;
        }
    </script>

</body>
</html>
```

**Explanation:**

- `select` creates a dropdown.
- Each `option` represents a choice.
- `onchange` runs when the selection changes.
- `.value` reads the selected option.

### **Task 4: Choose Your Favorite Subject**

Create a dropdown containing:

- Math
- Science
- English
- Programming

When the user changes the selection, display:

`Your favorite subject is Programming`

The message should change according to the selected subject.

## **7. Count Characters Using an Input Event**

We can also read text entered by the user and calculate its length.

### **Example 5: Count Characters**

```
<!-- Example 5: Count Characters -->

<!DOCTYPE html>
<html>
<head>
    <title>Character Counter</title>
</head>
<body>

    <h1>Character Counter</h1>

    <input
        type="text"
        id="message"
        placeholder="Write something..."
        oninput="countCharacters()"
    >

    <p id="result">Characters: 0</p>

    <script>
        function countCharacters() {
            let message = document.querySelector("#message").value;

            let count = message.length;

            document.querySelector("#result").textContent =
                "Characters: " + count;
        }
    </script>

</body>
</html>
```

**Explanation:**

- `oninput` runs when the input value changes.
- `.value` reads the entered text.
- `.length` returns the number of characters.
- `textContent` updates the result immediately.

### **Task 5: Word Information**

Create a text input.

When the user types, display:

- The entered text.
- The number of characters.

Example:

`Hello JavaScript`

`Characters: 16`

## **8. Mouse Events: Mouse Over and Mouse Out**

We can make elements respond when the mouse enters or leaves them.

### **Example 6: Change a Message When the Mouse Enters and Leaves**

```
<!-- Example 6: Mouse Over and Mouse Out -->

<!DOCTYPE html>
<html>
<head>
    <title>Mouse Events</title>
</head>
<body>

    <h1>Move Your Mouse</h1>

    <div
        onmouseover="mouseEntered()"
        onmouseout="mouseLeft()"
        style="
            width: 250px;
            height: 150px;
            background-color: lightblue;
            text-align: center;
            padding: 20px;
        "
    >
        Move your mouse here
    </div>

    <p id="result">Waiting for mouse...</p>

    <script>
        function mouseEntered() {
            document.querySelector("#result").textContent =
                "The mouse entered the box!";
        }

        function mouseLeft() {
            document.querySelector("#result").textContent =
                "The mouse left the box!";
        }
    </script>

</body>
</html>
```

**Explanation:**

- `onmouseover` runs when the mouse enters the element.
- `onmouseout` runs when the mouse leaves the element.

### **Task 6: Interactive Box**

Create a box with:

- A message inside it.
- A background color.

When the mouse enters:

- Display `Welcome!`
- Change the message.

When the mouse leaves:

- Display `Goodbye!`
- Change the message again.

## **9. Second Method: Using addEventListener()**

So far, we connected JavaScript functions directly inside HTML using `onclick`.

There is another way to handle events: `addEventListener()`.

This method allows us to keep HTML and JavaScript separate.

**Syntax:**

```
element.addEventListener("event", functionName);
```

Notice something important:

- We write `click`, not `onclick`.
- We pass the function name without parentheses.
- We do not execute the function immediately.

### **Example 7: Repeat the Welcome Button Using addEventListener**

```
<!-- Example 7: Button Using addEventListener -->

<!DOCTYPE html>
<html>
<head>
    <title>addEventListener</title>
</head>
<body>

    <h1>JavaScript Events</h1>

    <button id="welcomeButton">
        Click Me
    </button>

    <script>
        function sayHello() {
            alert("Hello! Welcome to JavaScript.");
        }

        let button = document.querySelector("#welcomeButton");

        button.addEventListener("click", sayHello);
    </script>

</body>
</html>
```

**Explanation:**

Inline method:

```
<button onclick="sayHello()">Click Me</button>
```

Using `addEventListener()`:

```
button.addEventListener("click", sayHello);
```

**Why do we write&#x20;**`sayHello`**&#x20;without&#x20;**`()`**?**

Because we want to give JavaScript the function to execute later, when the click happens.

If we write:

```
button.addEventListener("click", sayHello());
```

The function executes immediately instead of waiting for the click.

Remember:

```
sayHello(); // Execute the function now

sayHello; // Refer to the function
```

### **Task 7: Convert Inline Event to addEventListener**

Rewrite the following example using `addEventListener()`.

```
<!-- Task 7: Convert onclick to addEventListener -->

<!DOCTYPE html>
<html>
<head>
    <title>Convert Events</title>
</head>
<body>

    <button onclick="showMessage()">
        Click Me
    </button>

    <script>
        function showMessage() {
            alert("Hello Student!");
        }
    </script>

</body>
</html>
```

**Requirements:**

1. Remove `onclick` from the HTML.
2. Give the button an ID.
3. Select the button using `querySelector()`.
4. Connect the function using `addEventListener()`.

## **10. Use addEventListener() With Different Events**

We can use `addEventListener()` with different event types.

### **Example 8: Change Event Using addEventListener**

```
<!-- Example 8: Change Event Using addEventListener -->

<!DOCTYPE html>
<html>
<head>
    <title>Change Event Listener</title>
</head>
<body>

    <h1>Choose Your Country</h1>

    <select id="country">

        <option value="">Choose a country</option>

        <option value="Egypt">Egypt</option>

        <option value="Saudi Arabia">Saudi Arabia</option>

        <option value="UAE">UAE</option>

    </select>

    <p id="result"></p>

    <script>
        function showCountry() {
            let country = document.querySelector("#country").value;

            document.querySelector("#result").textContent =
                "Your country is: " + country;
        }

        let countryInput = document.querySelector("#country");

        countryInput.addEventListener("change", showCountry);
    </script>

</body>
</html>
```

### **Example 9: Count Characters Using addEventListener**

```
<!-- Example 9: Input Event Using addEventListener -->

<!DOCTYPE html>
<html>
<head>
    <title>Character Counter</title>
</head>
<body>

    <h1>Character Counter</h1>

    <input
        type="text"
        id="message"
        placeholder="Write something..."
    >

    <p id="result">Characters: 0</p>

    <script>
        function countCharacters() {
            let message = document.querySelector("#message").value;

            let count = message.length;

            document.querySelector("#result").textContent =
                "Characters: " + count;
        }

        let messageInput = document.querySelector("#message");

        messageInput.addEventListener("input", countCharacters);
    </script>

</body>
</html>
```

### **Task 8: Convert Mouse Events**

Create a box and use `addEventListener()` to:

- Display a message when the mouse enters.
- Display another message when the mouse leaves.

Use:

- `mouseover`
- `mouseout`

## **11. Comparing onclick and addEventListener()**

| Inline Event (`onclick`)        | `addEventListener()`                  |
| ------------------------------- | ------------------------------------- |
| Written inside HTML             | Written inside JavaScript             |
| Uses `onclick`                  | Uses `click`                          |
| Calls function using `()`       | Passes function name without `()`     |
| HTML and JavaScript are mixed   | HTML and JavaScript are separated     |
| Useful for simple introductions | Better for organizing larger projects |

**Important teaching note:**

When converting an example from inline events to `addEventListener()`, remove the old `onclick` attribute.

Otherwise, the same function might execute twice when the user clicks.

**Remember these differences:**

```
<!-- Inline HTML -->
<button onclick="sayHello()">Click</button>
```

```
// JavaScript Event Listener
button.addEventListener("click", sayHello);
```

Same event idea, two different ways to connect the function.

## **12. Final Practice: Interactive Student Greeting**

Now combine the concepts from today's session.

### **Example 10: Student Greeting Application**

```
<!-- Example 10: Interactive Student Greeting -->

<!DOCTYPE html>
<html>
<head>
    <title>Student Greeting</title>
</head>
<body>

    <h1>Student Greeting Application</h1>

    <label>Enter Your Name:</label>

    <input
        type="text"
        id="studentName"
        placeholder="Your name"
    >

    <button id="greetButton">
        Say Hello
    </button>

    <p id="result"></p>

    <script>
        function greetStudent() {
            let name = document.querySelector("#studentName").value;

            if (name === "") {
                document.querySelector("#result").textContent =
                    "Please enter your name.";
            } else {
                document.querySelector("#result").textContent =
                    "Hello " + name + "! Welcome to our class.";
            }
        }

        let button = document.querySelector("#greetButton");

        button.addEventListener("click", greetStudent);
    </script>

</body>
</html>
```

**Concepts used:**

- HTML input.
- HTML button.
- `querySelector()`.
- `addEventListener()`.
- `value`.
- `textContent`.
- Functions.
- `if` conditions.

### **Task 9: Personal Information Application**

Create a page containing:

- Name input.
- Birth year input.
- A button called `Show Information`.
- A result paragraph.

When the user clicks the button:

1. Read the name.
2. Read the birth year.
3. Calculate the approximate age.
4. Display the name and age.
5. If the name or birth year is missing, display an error message.

Use `addEventListener()`.

