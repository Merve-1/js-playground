// ==========================================
// Example 1: onclick Welcome Button
// ==========================================
function sayHello() {
    alert("Hello! Welcome to JavaScript.");
}

// ==========================================
// Task 1: Welcome Button
// ==========================================
function welcomeUser() {
    alert("Welcome to My Website!");
}

// ==========================================
// Example 2: Different Buttons and Functions
// ==========================================
function showMessage() {
    alert("Hello Student!");
}

function showDate() {
    alert("Today is a great day to learn JavaScript!");
}

function showGoodbye() {
    alert("Goodbye!");
}

// ==========================================
// Task 2: Name, Age, and City Buttons
// ==========================================
function showName() {
    alert("My name is Ahmed.");
}

function showAge() {
    alert("I am 20 years old.");
}

function showCity() {
    alert("I live in Alexandria.");
}

// ==========================================
// Example 3: Age Calculator
// ==========================================
function calculateAge() {

    let birthYear = Number(
        document.querySelector("#birthYear").value
    );

    let currentYear = new Date().getFullYear();

    let age = currentYear - birthYear;

    document.querySelector("#ageResult").textContent =
        "Your approximate age is " + age;
}

// ==========================================
// Task 3: Years Until 60
// ==========================================
function calculateYearsUntil60() {

    let currentAge = Number(
        document.querySelector("#currentAge").value
    );

    let yearsLeft = 60 - currentAge;

    if (currentAge === 0 || currentAge < 0 || currentAge > 60) {

        document.querySelector("#yearsResult").textContent =
            "Please enter an age between 1 and 60.";

    } else {

        document.querySelector("#yearsResult").textContent =
            "You have " + yearsLeft + " years until you reach 60.";

    }
}

// ==========================================
// Example 4: Change Event with Select
// ==========================================
function showLanguage() {

    let language = document.querySelector("#language").value;

    document.querySelector("#languageResult").textContent =
        "You selected: " + language;
}

// ==========================================
// Task 4: Favorite Subject
// ==========================================
function showSubject() {

    let subject = document.querySelector("#subject").value;

    document.querySelector("#subjectResult").textContent =
        "Your favorite subject is " + subject;
}

// ==========================================
// Example 5: Character Counter
// ==========================================
function countCharacters() {

    let message = document.querySelector("#message").value;

    let count = message.length;

    document.querySelector("#characterResult").textContent =
        "Characters: " + count;
}

// ==========================================
// Task 5: Word Information
// ==========================================
function showWordInformation() {

    let word = document.querySelector("#wordInput").value;

    let count = word.length;

    document.querySelector("#wordResult").textContent =
        "Your text: " + word + " | Characters: " + count;
}

// ==========================================
// Example 6: Mouse Events
// ==========================================
function mouseEntered() {

    document.querySelector("#mouseResult").textContent =
        "The mouse entered the box!";
}

function mouseLeft() {

    document.querySelector("#mouseResult").textContent =
        "The mouse left the box!";
}

// ==========================================
// Task 6: Interactive Box
// ==========================================
let taskBox = document.querySelector("#taskBox");

taskBox.onmouseover = function() {

    document.querySelector("#taskMouseResult").textContent =
        "Welcome!";

    taskBox.style.backgroundColor = "lightblue";
};

taskBox.onmouseout = function() {

    document.querySelector("#taskMouseResult").textContent =
        "Goodbye!";

    taskBox.style.backgroundColor = "lightgreen";
};

// ==========================================
// Example 7: addEventListener Welcome Button
// ==========================================
function sayHelloWithListener() {
    alert("Hello! Welcome to JavaScript.");
}

let welcomeButton = document.querySelector("#welcomeButton");

welcomeButton.addEventListener("click", sayHelloWithListener);

// ==========================================
// Task 7: Convert onclick to addEventListener
// ==========================================
function showConvertedMessage() {
    alert("Hello Student!");
}

let convertButton = document.querySelector("#convertButton");

convertButton.addEventListener("click", showConvertedMessage);

// ==========================================
// Example 8: Change Event with addEventListener
// ==========================================
function showCountry() {

    let country = document.querySelector("#country").value;

    document.querySelector("#countryResult").textContent =
        "Your country is: " + country;
}

let countryInput = document.querySelector("#country");

countryInput.addEventListener("change", showCountry);

// ==========================================
// Example 9: Input Event with addEventListener
// ==========================================
function countListenerCharacters() {

    let message = document.querySelector("#listenerMessage").value;

    let count = message.length;

    document.querySelector("#listenerResult").textContent =
        "Characters: " + count;
}

let listenerMessage = document.querySelector("#listenerMessage");

listenerMessage.addEventListener("input", countListenerCharacters);

// ==========================================
// Task 8: Mouse Events with addEventListener
// ==========================================
let listenerBox = document.querySelector("#listenerBox");

listenerBox.addEventListener("mouseover", function() {

    document.querySelector("#listenerMouseResult").textContent =
        "The mouse entered the box!";

});

listenerBox.addEventListener("mouseout", function() {

    document.querySelector("#listenerMouseResult").textContent =
        "The mouse left the box!";

});

