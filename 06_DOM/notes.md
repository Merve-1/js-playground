# **Session 6: DOM: Control Existing Elements**

In the previous session, you learned how to make a page respond to events. In this session, they will learn how to control the elements on the page after an event happens.

## **1. Learning Objectives**

By the end of this session, you should be able to:

1. Select HTML elements using `querySelector()`.
2. Read and change element content using `textContent`.
3. Read input values using `.value`.
4. Change an element's appearance using `.style`.
5. Add and remove CSS classes using `classList`.
6. Read and change HTML attributes using `getAttribute()` and `setAttribute()`.
7. Validate user input before processing it.
8. Build small interactive applications using the DOM.

## **2. What Is the DOM?**

DOM stands for **Document Object Model**.

When the browser opens an HTML page, it creates a structure representing the page's elements. JavaScript can use this structure to access and control those elements.

For example, JavaScript can:

- Change a heading.
- Read a value from an input.
- Change a button's color.
- Hide or show an element.
- Change an image source.
- Display a message after checking user input.

**Think of it this way:**

- HTML creates the elements.
- CSS controls how they look.
- JavaScript controls what they do and how they change.

### **Example 1: Selecting an HTML Element**

HTML:

```
<h1 id="mainTitle">Welcome</h1>
```

JavaScript:

```
// Example 1: Select an HTML Element
const titleElement = document.querySelector("#mainTitle");

console.log(titleElement);
```

**Explanation:**

- `document` represents the HTML page.
- `querySelector()` selects an element using a CSS selector.
- `#mainTitle` selects the element with the ID `mainTitle`.
- `titleElement` stores the selected element.

Common selectors:

| Selector | Meaning                                   |
| -------- | ----------------------------------------- |
| `#title` | Element with ID title                     |
| `.box`   | Element with class box                    |
| `p`      | All paragraph elements (first match only) |
| `button` | First button element                      |

Important: `querySelector()` returns only the first matching element.

### **Task 1: Select HTML Elements**

Create the following HTML:

```
<h1 id="pageTitle">My Website</h1>
<p id="description">Learning JavaScript</p>
<button id="myButton">Click Me</button>
```

Write JavaScript to:

1. Select the heading.
2. Select the paragraph.
3. Select the button.
4. Print the three selected elements in the console.

**Instruction:** Write the complete JavaScript code.

## **3. Changing Text Using textContent**

We can use `textContent` to read or change the text inside an HTML element.

### **Example 2: Change a Heading**

HTML:

```
<h1 id="welcomeTitle">Welcome</h1>

<button id="changeTitleButton">Change Title</button>
```

JavaScript:

```
// Example 2: Change Heading Text
const welcomeTitle = document.querySelector("#welcomeTitle");
const changeTitleButton = document.querySelector("#changeTitleButton");

changeTitleButton.addEventListener("click", function () {
    welcomeTitle.textContent = "Welcome to JavaScript!";
});
```

**Explanation:**

```
welcomeTitle.textContent = "Welcome to JavaScript!";
```

This changes the text displayed inside the heading.

### **Example 3: A Simple Counter**

HTML:

```
<h2 id="counterValue">0</h2>

<button id="increaseButton">Increase</button>
<button id="decreaseButton">Decrease</button>
<button id="resetButton">Reset</button>
```

JavaScript:

```
// Example 3: Counter Application
let counterNumber = 0;

const counterValue = document.querySelector("#counterValue");
const increaseButton = document.querySelector("#increaseButton");
const decreaseButton = document.querySelector("#decreaseButton");
const resetButton = document.querySelector("#resetButton");

increaseButton.addEventListener("click", function () {
    counterNumber++;
    counterValue.textContent = counterNumber;
});

decreaseButton.addEventListener("click", function () {
    counterNumber--;
    counterValue.textContent = counterNumber;
});

resetButton.addEventListener("click", function () {
    counterNumber = 0;
    counterValue.textContent = counterNumber;
});
```

**Explanation:**

- `counterNumber` stores the actual number.
- `counterNumber++` increases it by one.
- `counterNumber--` decreases it by one.
- `textContent` displays the updated number on the page.

Notice that JavaScript changes the page without reloading it.

### **Task 2: Counter Challenge**

Create a counter with:

- Increase button.
- Decrease button.
- Reset button.

Additional requirements:

1. Do not allow the counter to become negative.
2. Display `"Maximum Reached"` when the counter reaches 10.
3. Change the displayed number to `"Zero"` when the counter is 0.

**Instruction:** Write the complete JavaScript code.

## **4. Reading Input Values Using .value**

There is an important difference between `textContent` and `value`.

| Property      | Used for                                        |
| ------------- | ----------------------------------------------- |
| `textContent` | Reading or changing text inside an element      |
| `value`       | Reading or changing the value of an input field |

### **Example 4: Read a User's Name**

HTML:

```
<input type="text" id="userName" placeholder="Enter your name">

<button id="showNameButton">Show Name</button>

<h2 id="nameResult"></h2>
```

JavaScript:

```
// Example 4: Read and Display Input
const userNameInput = document.querySelector("#userName");
const showNameButton = document.querySelector("#showNameButton");
const nameResult = document.querySelector("#nameResult");

showNameButton.addEventListener("click", function () {
    const enteredName = userNameInput.value;

    nameResult.textContent = "Hello " + enteredName;
});
```

**Explanation:**

```
const enteredName = userNameInput.value;
```

This reads whatever the user typed into the input.

```
nameResult.textContent = "Hello " + enteredName;
```

This displays the result inside the heading.

### **Example 5: Input Validation**

What happens if the user clicks the button without entering a name?

We should check the input before using it.

HTML:

```
<input type="text" id="studentName" placeholder="Enter your name">

<button id="checkNameButton">Submit</button>

<p id="validationResult"></p>
```

JavaScript:

```
// Example 5: Validate a Name Input
const studentNameInput = document.querySelector("#studentName");
const checkNameButton = document.querySelector("#checkNameButton");
const validationResult = document.querySelector("#validationResult");

checkNameButton.addEventListener("click", function () {
    const enteredStudentName = studentNameInput.value.trim();

    if (enteredStudentName === "") {
        validationResult.textContent = "Please enter your name.";
    } else {
        validationResult.textContent = "Welcome, " + enteredStudentName;
    }
});
```

**New concept:&#x20;**`trim()`

`trim()` removes spaces from the beginning and end of a string.

For example:

```
// Example 5A: Understanding trim()
const exampleName = "   Ahmed   ";

console.log(exampleName.trim()); // Ahmed
```

This means that an input containing only spaces will also be considered empty.

### **Task 3: Personal Information**

Create an application with:

- Name input.
- City input.
- Submit button.
- Result paragraph.

When the user clicks Submit:

1. Read the name and city.
2. Check that neither input is empty.
3. If one is empty, display `"Please complete all fields."`
4. Otherwise, display a welcome message containing the name and city.

**Instruction:** Write the complete JavaScript code.

## **5. Changing Appearance Using .style**

JavaScript can change CSS properties directly using `.style`.

### **Example 6: Change Text Color**

HTML:

```
<h2 id="colorTitle">Change My Color</h2>

<button id="redButton">Red</button>
<button id="blueButton">Blue</button>
<button id="greenButton">Green</button>
```

JavaScript:

```
// Example 6: Change Text Color
const colorTitle = document.querySelector("#colorTitle");

document.querySelector("#redButton").addEventListener("click", function () {
    colorTitle.style.color = "red";
});

document.querySelector("#blueButton").addEventListener("click", function () {
    colorTitle.style.color = "blue";
});

document.querySelector("#greenButton").addEventListener("click", function () {
    colorTitle.style.color = "green";
});
```

**Explanation:**

```
colorTitle.style.color = "red";
```

This changes the CSS `color` property.

Other examples:

```
// Example 6A: Common Style Changes
colorTitle.style.backgroundColor = "yellow";
colorTitle.style.fontSize = "35px";
colorTitle.style.textAlign = "center";
colorTitle.style.border = "2px solid black";
```

Notice that CSS properties with hyphens become camelCase in JavaScript:

| CSS                | JavaScript        |
| ------------------ | ----------------- |
| `background-color` | `backgroundColor` |
| `font-size`        | `fontSize`        |
| `text-align`       | `textAlign`       |
| `border-radius`    | `borderRadius`    |

### **Example 7: Color Changer**

HTML:

```
<div id="colorBox">
    Change My Background
</div>

<button id="yellowBackgroundButton">Yellow</button>
<button id="pinkBackgroundButton">Pink</button>
<button id="blackBackgroundButton">Black</button>
```

JavaScript:

```
// Example 7: Background Color Changer
const colorBox = document.querySelector("#colorBox");

colorBox.style.padding = "30px";
colorBox.style.margin = "15px";
colorBox.style.border = "2px solid black";

document.querySelector("#yellowBackgroundButton").addEventListener("click", function () {
    colorBox.style.backgroundColor = "yellow";
});

document.querySelector("#pinkBackgroundButton").addEventListener("click", function () {
    colorBox.style.backgroundColor = "pink";
});

document.querySelector("#blackBackgroundButton").addEventListener("click", function () {
    colorBox.style.backgroundColor = "black";
    colorBox.style.color = "white";
});
```

### **Task 4: Color Changer Challenge**

Create a box with three buttons:

1. Change background to orange.
2. Change background to purple.
3. Change background to white.

Add another button called Reset to return the box to its original appearance.

**Instruction:** Write the complete JavaScript code.

## **6. Using classList**

Changing styles one by one can become difficult when an element has many CSS properties.

A better approach is to create a CSS class and use JavaScript to add or remove it.

### **Example 8: Add a CSS Class**

HTML:

```
<div id="messageBox" class="message">
    Hello Students!
</div>

<button id="highlightButton">Highlight</button>
```

CSS:

```
/* Example 8: Message Box Styles */
.message {
    padding: 20px;
    border: 2px solid gray;
    background-color: white;
}

/* Example 8: Highlight Class */
.highlight {
    background-color: yellow;
    color: red;
    font-size: 25px;
    border: 3px solid orange;
}
```

JavaScript:

```
// Example 8: Add a CSS Class
const messageBox = document.querySelector("#messageBox");
const highlightButton = document.querySelector("#highlightButton");

highlightButton.addEventListener("click", function () {
    messageBox.classList.add("highlight");
});
```

**Explanation:**

`classList` allows us to work with CSS classes.

Important methods:

| Method                 | Meaning                                           |
| ---------------------- | ------------------------------------------------- |
| `classList.add()`      | Add a class                                       |
| `classList.remove()`   | Remove a class                                    |
| `classList.toggle()`   | Add the class if missing, or remove it if present |
| `classList.contains()` | Check whether an element has a class              |

### **Example 9: Toggle a Class**

HTML:

```
<p id="toggleMessage" class="normalMessage">
    This message can change!
</p>

<button id="toggleButton">Toggle Style</button>
```

CSS:

```
/* Example 9: Normal Message */
.normalMessage {
    color: black;
    background-color: white;
}

/* Example 9: Special Message */
.specialMessage {
    color: white;
    background-color: darkblue;
    padding: 20px;
    font-size: 24px;
}
```

JavaScript:

```
// Example 9: Toggle a CSS Class
const toggleMessage = document.querySelector("#toggleMessage");
const toggleButton = document.querySelector("#toggleButton");

toggleButton.addEventListener("click", function () {
    toggleMessage.classList.toggle("specialMessage");
});
```

Every click switches between the normal and special appearance.

### **Task 5: Dark Mode**

Create a page with:

- A heading.
- A paragraph.
- A button called Dark Mode.

Create a CSS class called `darkMode` that:

- Changes the background to black.
- Changes text color to white.
- Adds some padding.

Use `classList.toggle()` to switch between light and dark modes.

**Instruction:** Write the required HTML, CSS, and JavaScript code.

## **7. Working with HTML Attributes**

HTML elements have attributes that provide additional information.

Examples:

```
<input type="password" id="userPassword">

<img src="photo1.jpg" alt="First Photo">

<a href="https://example.com">Visit Website</a>
```

JavaScript can read and change these attributes.

Two important methods:

- `getAttribute()` reads an attribute.
- `setAttribute()` changes an attribute.

### **Example 10: Read an Attribute**

HTML:

```
<img
    id="profileImage"
    src="profile.jpg"
    alt="Profile Photo"
>
```

JavaScript:

```
// Example 10: Read an Image Attribute
const profileImage = document.querySelector("#profileImage");

const imageSource = profileImage.getAttribute("src");
const imageDescription = profileImage.getAttribute("alt");

console.log(imageSource);
console.log(imageDescription);
```

### **Example 11: Change an Attribute**

HTML:

```
<img
    id="galleryImage"
    src="image1.jpg"
    alt="First Image"
    width="200"
>

<button id="changeImageButton">Change Image</button>
```

JavaScript:

```
// Example 11: Change Image Attributes
const galleryImage = document.querySelector("#galleryImage");
const changeImageButton = document.querySelector("#changeImageButton");

changeImageButton.addEventListener("click", function () {
    galleryImage.setAttribute("src", "image2.jpg");
    galleryImage.setAttribute("alt", "Second Image");
});
```

**Explanation:**

```
galleryImage.setAttribute("src", "image2.jpg");
```

This changes the image's `src` attribute.

You can also change attributes like:

- `src`
- `href`
- `alt`
- `type`
- `placeholder`
- `title`

### **Example 12: Show and Hide Password**

This is a practical example of changing an input attribute.

HTML:

```
<input
    type="password"
    id="passwordInput"
    placeholder="Enter your password"
>

<button id="passwordToggleButton">Show Password</button>
```

JavaScript:

```
// Example 12: Show and Hide Password
const passwordInput = document.querySelector("#passwordInput");
const passwordToggleButton = document.querySelector("#passwordToggleButton");

passwordToggleButton.addEventListener("click", function () {
    const currentType = passwordInput.getAttribute("type");

    if (currentType === "password") {
        passwordInput.setAttribute("type", "text");
        passwordToggleButton.textContent = "Hide Password";
    } else {
        passwordInput.setAttribute("type", "password");
        passwordToggleButton.textContent = "Show Password";
    }
});
```

**Explanation:**

Initially:

```
type="password"
```

The browser hides the entered characters.

After clicking Show Password:

```
type="text"
```

The browser displays the entered characters.

### **Task 6: Show and Hide Password Challenge**

Create a password input and a button.

Requirements:

1. Initially, the input type should be `password`.
2. Clicking the button displays the password.
3. Clicking again hides the password.
4. Change the button text depending on the current state.

**Instruction:** Write the complete JavaScript code.

## **8. Grade Checker: Combining Everything**

Now we will combine the concepts we have learned:

- `querySelector()` to select elements.
- `.value` to read input.
- `textContent` to display the result.
- `if / else` to check conditions.
- `.style` to change appearance.
- `classList` to add CSS classes.
- Input validation to prevent invalid data.

### **Example 13: Grade Checker**

HTML:

```
<h1>Grade Checker</h1>

<input
    type="number"
    id="gradeInput"
    placeholder="Enter your grade"
>

<button id="checkGradeButton">Check Grade</button>

<h2 id="gradeResult"></h2>
```

CSS:

```
/* Example 13: Grade Checker Result Styles */
.success {
    color: green;
    background-color: #e5ffe5;
    padding: 10px;
}

.warning {
    color: orange;
    background-color: #fff2cc;
    padding: 10px;
}

.failure {
    color: red;
    background-color: #ffe5e5;
    padding: 10px;
}
```

JavaScript:

```
// Example 13: Grade Checker Application
const gradeInput = document.querySelector("#gradeInput");
const checkGradeButton = document.querySelector("#checkGradeButton");
const gradeResult = document.querySelector("#gradeResult");

checkGradeButton.addEventListener("click", function () {
    // Step 1: Read the original input
    const enteredGrade = gradeInput.value.trim();

    // Step 2: Check if the input is empty
    if (enteredGrade === "") {
        gradeResult.textContent = "Please enter your grade.";
        gradeResult.className = "";
        gradeResult.classList.add("failure");
        return;
    }

    // Step 3: Convert the input to a number
    const studentGrade = Number(enteredGrade);

    // Step 4: Validate the grade
    if (!Number.isFinite(studentGrade) || studentGrade < 0 || studentGrade > 100) {
        gradeResult.textContent = "Grade must be between 0 and 100.";
        gradeResult.className = "";
        gradeResult.classList.add("failure");
        return;
    }

    // Step 5: Check the grade and display the result
    if (studentGrade >= 85) {
        gradeResult.textContent = "Excellent! Grade: A";
        gradeResult.className = "";
        gradeResult.classList.add("success");
    } else if (studentGrade >= 75) {
        gradeResult.textContent = "Very Good! Grade: B";
        gradeResult.className = "";
        gradeResult.classList.add("success");
    } else if (studentGrade >= 65) {
        gradeResult.textContent = "Good! Grade: C";
        gradeResult.className = "";
        gradeResult.classList.add("warning");
    } else if (studentGrade >= 50) {
        gradeResult.textContent = "Passed! Grade: D";
        gradeResult.className = "";
        gradeResult.classList.add("warning");
    } else {
        gradeResult.textContent = "Failed! Grade: F";
        gradeResult.className = "";
        gradeResult.classList.add("failure");
    }
});
```

**Important teaching point:**

Do not convert an empty input into a number before checking it.

For example:

```
// Example 13A: Why We Validate Before Conversion
console.log(Number("")); // 0
```

If we convert the empty input immediately, JavaScript treats it as `0`. That could make the application display the wrong result.

The correct order is:

1. Read the input.
2. Check whether it is empty.
3. Convert it to a number.
4. Validate the number.
5. Process the result.
6. Display the result.

### **Task 7: Improve the Grade Checker**

Modify the Grade Checker to use these rules:

| Grade  | Result    |
| ------ | --------- |
| 90–100 | Excellent |
| 80–89  | Very Good |
| 70–79  | Good      |
| 50–69  | Passed    |
| 0–49   | Failed    |

Requirements:

1. Reject an empty input.
2. Reject negative grades.
3. Reject grades above 100.
4. Display the correct result.
5. Use a different CSS class for passed and failed results.

**Instruction:** Write the complete JavaScript code and the required CSS classes.

## **9. Final Review: How to Control an HTML Element**

When you want JavaScript to control an element, ask yourself four questions:

Step 1

**Which element do I need?**

Use `querySelector()`.

```
const resultElement = document.querySelector("#result");
```

Step 2

**Where will I read the data from?**

Use `.value` for inputs, or `.textContent` for element text.

```
const userInput = document.querySelector("#name").value;
```

Step 3

**What should JavaScript do?**

Use conditions, calculations, or other logic.

```
if (userInput === "") {
    // Handle empty input
}
```

Step 4

**What should change on the page?**

Use `textContent`, `.style`, `classList`, or `setAttribute()`.

```
resultElement.textContent = "Welcome!";
```
