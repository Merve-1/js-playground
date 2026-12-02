// Session 6: DOM - Control Existing Elements
// Make sure this file is named script.js and is in the same folder as index.html.


// ==========================================
// Example 1: Select HTML Elements with querySelector()
// ==========================================

const pageTitleElement = document.querySelector("#pageTitle");
const descriptionElement = document.querySelector("#description");
const selectElementsButton = document.querySelector("#selectElementsButton");
const selectResultElement = document.querySelector("#selectResult");

selectElementsButton.addEventListener("click", function () {
    console.log(pageTitleElement);
    console.log(descriptionElement);
    console.log(selectElementsButton);

    selectResultElement.textContent =
        "The selected elements were printed in the console.";
});


// ==========================================
// Example 2: Change Heading Text with textContent
// ==========================================

const welcomeTitleElement = document.querySelector("#welcomeTitle");
const changeTitleButton = document.querySelector("#changeTitleButton");

changeTitleButton.addEventListener("click", function () {
    welcomeTitleElement.textContent = "Welcome to JavaScript!";
});


// ==========================================
// Example 3: Counter Application
// ==========================================

let counterNumber = 0;

const counterValueElement = document.querySelector("#counterValue");
const increaseButton = document.querySelector("#increaseButton");
const decreaseButton = document.querySelector("#decreaseButton");
const resetButton = document.querySelector("#resetButton");
const counterMessageElement = document.querySelector("#counterMessage");

function updateCounterDisplay() {
    if (counterNumber === 0) {
        counterValueElement.textContent = "Zero";
    } else {
        counterValueElement.textContent = counterNumber;
    }

    if (counterNumber === 10) {
        counterMessageElement.textContent = "Maximum Reached";
    } else {
        counterMessageElement.textContent = "";
    }
}

increaseButton.addEventListener("click", function () {
    if (counterNumber < 10) {
        counterNumber++;
    }

    updateCounterDisplay();
});

decreaseButton.addEventListener("click", function () {
    if (counterNumber > 0) {
        counterNumber--;
    }

    updateCounterDisplay();
});

resetButton.addEventListener("click", function () {
    counterNumber = 0;
    updateCounterDisplay();
});


// ==========================================
// Example 4: Read and Display an Input Value
// ==========================================

const userNameInput = document.querySelector("#userName");
const showNameButton = document.querySelector("#showNameButton");
const nameResultElement = document.querySelector("#nameResult");

showNameButton.addEventListener("click", function () {
    const enteredName = userNameInput.value.trim();

    if (enteredName === "") {
        nameResultElement.textContent = "Please enter your name.";
    } else {
        nameResultElement.textContent = "Hello " + enteredName;
    }
});


// ==========================================
// Example 5: Validate a Name Input
// ==========================================

const studentNameInput = document.querySelector("#studentName");
const checkNameButton = document.querySelector("#checkNameButton");
const validationResultElement = document.querySelector("#validationResult");

checkNameButton.addEventListener("click", function () {
    const enteredStudentName = studentNameInput.value.trim();

    if (enteredStudentName === "") {
        validationResultElement.textContent = "Please enter your name.";
        validationResultElement.className = "result failure";
    } else {
        validationResultElement.textContent =
            "Welcome, " + enteredStudentName;

        validationResultElement.className = "result success";
    }
});


// ==========================================
// Task 3: Personal Information Application
// ==========================================

const personalNameInput = document.querySelector("#personalName");
const personalCityInput = document.querySelector("#personalCity");
const personalInfoButton = document.querySelector("#personalInfoButton");
const personalInfoResultElement = document.querySelector("#personalInfoResult");

personalInfoButton.addEventListener("click", function () {
    const enteredPersonalName = personalNameInput.value.trim();
    const enteredPersonalCity = personalCityInput.value.trim();

    if (enteredPersonalName === "" || enteredPersonalCity === "") {
        personalInfoResultElement.textContent =
            "Please complete all fields.";

        personalInfoResultElement.className = "result failure";
    } else {
        personalInfoResultElement.textContent =
            "Welcome " + enteredPersonalName +
            " from " + enteredPersonalCity + "!";

        personalInfoResultElement.className = "result success";
    }
});


// ==========================================
// Example 6: Change Text Color with .style
// ==========================================

const colorTitleElement = document.querySelector("#colorTitle");

document.querySelector("#redButton").addEventListener("click", function () {
    colorTitleElement.style.color = "red";
});

document.querySelector("#blueButton").addEventListener("click", function () {
    colorTitleElement.style.color = "blue";
});

document.querySelector("#greenButton").addEventListener("click", function () {
    colorTitleElement.style.color = "green";
});


// ==========================================
// Example 7 and Task 4: Background Color Changer
// ==========================================

const colorBoxElement = document.querySelector("#colorBox");

const originalColorBoxBackground = "#ffffff";
const originalColorBoxText = "#202433";

document.querySelector("#orangeButton").addEventListener("click", function () {
    colorBoxElement.style.backgroundColor = "orange";
    colorBoxElement.style.color = "#202433";
});

document.querySelector("#purpleButton").addEventListener("click", function () {
    colorBoxElement.style.backgroundColor = "purple";
    colorBoxElement.style.color = "white";
});

document.querySelector("#whiteButton").addEventListener("click", function () {
    colorBoxElement.style.backgroundColor = "white";
    colorBoxElement.style.color = "#202433";
});

document.querySelector("#colorResetButton").addEventListener("click", function () {
    colorBoxElement.style.backgroundColor = originalColorBoxBackground;
    colorBoxElement.style.color = originalColorBoxText;
});


// ==========================================
// Example 8: Add and Remove a CSS Class
// ==========================================

const messageBoxElement = document.querySelector("#messageBox");
const highlightButton = document.querySelector("#highlightButton");
const removeHighlightButton = document.querySelector("#removeHighlightButton");

highlightButton.addEventListener("click", function () {
    messageBoxElement.classList.add("highlight");
});

removeHighlightButton.addEventListener("click", function () {
    messageBoxElement.classList.remove("highlight");
});


// ==========================================
// Example 9: Toggle a CSS Class
// ==========================================

const toggleMessageElement = document.querySelector("#toggleMessage");
const toggleButton = document.querySelector("#toggleButton");

toggleButton.addEventListener("click", function () {
    toggleMessageElement.classList.toggle("specialMessage");
});


// ==========================================
// Task 5: Dark Mode with classList.toggle()
// ==========================================

const darkModeButton = document.querySelector("#darkModeButton");

darkModeButton.addEventListener("click", function () {
    document.body.classList.toggle("darkMode");

    if (document.body.classList.contains("darkMode")) {
        darkModeButton.textContent = "Switch to Light Mode";
    } else {
        darkModeButton.textContent = "Switch to Dark Mode";
    }
});


// ==========================================
// Example 10 and 11: Read and Change Image Attributes
// ==========================================

const galleryImageElement = document.querySelector("#galleryImage");
const attributeResultElement = document.querySelector("#attributeResult");

const firstImageSource =
    // "https://placehold.co/360x220/e8edf7/263b70?text=Image+One"
    "https://images.pexels.com/photos/34345889/pexels-photo-34345889.jpeg?cs=srgb&dl=pexels-724211268-34345889.jpg&fm=jpg";

const secondImageSource =
    // "https://placehold.co/360x220/fce8dc/8a3d18?text=Image+Two"
    "https://cdn.stocksnap.io/img-thumbs/280h/house-cat_MIZQ6V1ZJU.jpg";

// Read image attributes
document.querySelector("#readImageButton").addEventListener("click", function () {
    const currentImageSource = galleryImageElement.getAttribute("src");
    const currentImageAlt = galleryImageElement.getAttribute("alt");

    attributeResultElement.textContent =
        "Source: " + currentImageSource +
        " | Alt: " + currentImageAlt;
});

// Change image attributes
document.querySelector("#changeImageButton").addEventListener("click", function () {
    const currentImageSource = galleryImageElement.getAttribute("src");

    if (currentImageSource === firstImageSource) {
        galleryImageElement.setAttribute("src", secondImageSource);
        galleryImageElement.setAttribute("alt", "Second placeholder image");
    } else {
        galleryImageElement.setAttribute("src", firstImageSource);
        galleryImageElement.setAttribute("alt", "First placeholder image");
    }

    attributeResultElement.textContent =
        "The image attributes have been updated.";
});


// ==========================================
// Example 12: Show and Hide Password
// ==========================================

const passwordInput = document.querySelector("#passwordInput");
const passwordToggleButton = document.querySelector("#passwordToggleButton");

passwordToggleButton.addEventListener("click", function () {
    const currentPasswordType = passwordInput.getAttribute("type");

    if (currentPasswordType === "password") {
        passwordInput.setAttribute("type", "text");
        passwordToggleButton.textContent = "Hide Password";
    } else {
        passwordInput.setAttribute("type", "password");
        passwordToggleButton.textContent = "Show Password";
    }
});


// ==========================================
// Example 13: Grade Checker
// ==========================================

const gradeInput = document.querySelector("#gradeInput");
const checkGradeButton = document.querySelector("#checkGradeButton");
const gradeResultElement = document.querySelector("#gradeResult");

// Function to display the grade result
function showGradeMessage(message, cssClass) {
    gradeResultElement.textContent = message;
    gradeResultElement.className = cssClass;
}

checkGradeButton.addEventListener("click", function () {

    // Step 1: Read the original input as text
    const enteredGrade = gradeInput.value.trim();

    // Step 2: Check if the input is empty
    if (enteredGrade === "") {
        showGradeMessage("Please enter your grade.", "failure");
        return;
    }

    // Step 3: Convert the input to a number
    const studentGrade = Number(enteredGrade);

    // Step 4: Validate the grade
    if (
        !Number.isFinite(studentGrade) ||
        studentGrade < 0 ||
        studentGrade > 100
    ) {
        showGradeMessage(
            "Grade must be a number between 0 and 100.",
            "failure"
        );

        return;
    }

    // Step 5: Check the grade and display the result
    if (studentGrade >= 90) {
        showGradeMessage("Excellent! Grade: A", "success");

    } else if (studentGrade >= 80) {
        showGradeMessage("Very Good! Grade: B", "success");

    } else if (studentGrade >= 70) {
        showGradeMessage("Good! Grade: C", "warning");

    } else if (studentGrade >= 50) {
        showGradeMessage("Passed! Grade: D", "warning");

    } else {
        showGradeMessage("Failed! Grade: F", "failure");
    }
});