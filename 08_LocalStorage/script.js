
// ===================================
// 1. WELCOME BACK APP
// ===================================

function saveName() {

    let username = document.getElementById("username").value;

    if (username.trim() === "") {
        alert("Please enter your name");
        return;
    }

    // Save name
    localStorage.setItem("username", username);

    alert("Name saved successfully!");

    loadName();
}


function loadName() {

    // Retrieve name
    let username = localStorage.getItem("username");

    if (username === null) {

        document.getElementById("welcomeMessage").textContent =
            "Welcome, Guest!";

    } else {

        document.getElementById("welcomeMessage").textContent =
            "Welcome Back, " + username + "!";
    }
}


// Automatically load the saved name
loadName();


// ===================================
// 2. SAVED SETTINGS
// ===================================

function saveSettings() {

    let name = document.getElementById("settingsName").value;

    let color = document.getElementById("favoriteColor").value;

    if (name.trim() === "" || color.trim() === "") {
        alert("Please enter both values");
        return;
    }

    // Save in two different keys
    localStorage.setItem("settingsName", name);

    localStorage.setItem("favoriteColor", color);

    alert("Settings saved!");
}


function loadSettings() {

    let name = localStorage.getItem("settingsName");

    let color = localStorage.getItem("favoriteColor");

    if (name === null && color === null) {

        document.getElementById("settingsResult").textContent =
            "No saved settings found.";

        return;
    }

    document.getElementById("settingsResult").innerHTML = `
        <div class="result-card">
            <h3>Saved Settings</h3>
            <p>Name: ${name ?? "Not saved"}</p>
            <p>Favorite Color: ${color ?? "Not saved"}</p>
        </div>
    `;
}


function deleteName() {

    // Delete only the name
    localStorage.removeItem("settingsName");

    alert("Name deleted!");

    loadSettings();
}


// ===================================
// 3. STUDENT ID CARD
// ===================================

function saveStudent() {

    let student = {

        name: document.getElementById("studentName").value,

        age: document.getElementById("studentAge").value,

        course: document.getElementById("studentCourse").value

    };

    if (!student.name.trim() ||
        !student.age ||
        !student.course.trim()) {

        alert("Please complete all student information");

        return;
    }

    // Convert Object into JSON String
    let studentJSON = JSON.stringify(student);

    // Save JSON in localStorage
    localStorage.setItem("student", studentJSON);

    alert("Student saved successfully!");

    loadStudent();
}


function loadStudent() {

    let savedStudent = localStorage.getItem("student");

    if (savedStudent === null) {

        document.getElementById("studentCard").textContent =
            "No student information found.";

        return;
    }

    // Convert JSON String back into Object
    let student = JSON.parse(savedStudent);

    document.getElementById("studentCard").innerHTML = `
        <div class="result-card">
            <h3>Student ID Card</h3>
            <p><strong>Name:</strong> ${student.name}</p>
            <p><strong>Age:</strong> ${student.age}</p>
            <p><strong>Course:</strong> ${student.course}</p>
        </div>
    `;
}


// ===================================
// 4. STUDENT PROFILE SAVER
// ===================================

function showStudentObject() {

    let student = {

        name: "Omar",

        age: 20,

        course: "JavaScript",

        grade: "A"

    };

    // Display normal Object
    document.getElementById("objectResult").textContent =
        JSON.stringify(student, null, 4);
}


function showStudentJSON() {

    let student = {

        name: "Omar",

        age: 20,

        course: "JavaScript",

        grade: "A"

    };

    // Object to JSON String
    let studentJSON = JSON.stringify(student);

    localStorage.setItem("profile", studentJSON);

    document.getElementById("objectResult").textContent =
        studentJSON;
}


function restoreStudentObject() {

    let savedProfile = localStorage.getItem("profile");

    if (savedProfile === null) {

        document.getElementById("objectResult").textContent =
            "No saved profile found.";

        return;
    }

    // JSON String to Object
    let student = JSON.parse(savedProfile);

    document.getElementById("objectResult").textContent =
        JSON.stringify(student, null, 4);
}


// ===================================
// 5. CAR INFORMATION SAVER
// ===================================

function saveCar() {

    let car = {

        brand: document.getElementById("carBrand").value,

        model: document.getElementById("carModel").value,

        year: document.getElementById("carYear").value

    };

    if (!car.brand.trim() ||
        !car.model.trim() ||
        !car.year) {

        alert("Please complete all car information");

        return;
    }

    // Convert Object to JSON
    let carJSON = JSON.stringify(car);

    // Save car information
    localStorage.setItem("car", carJSON);

    alert("Car information saved!");

    loadCar();
}


function loadCar() {

    let savedCar = localStorage.getItem("car");

    if (savedCar === null) {

        document.getElementById("carCard").textContent =
            "No car information found.";

        return;
    }

    // Restore Object
    let car = JSON.parse(savedCar);

    document.getElementById("carCard").innerHTML = `
        <div class="result-card">
            <h3>My Car Information</h3>
            <p><strong>Brand:</strong> ${car.brand}</p>
            <p><strong>Model:</strong> ${car.model}</p>
            <p><strong>Year:</strong> ${car.year}</p>
        </div>
    `;
}


function deleteCar() {

    // Delete only car information
    localStorage.removeItem("car");

    document.getElementById("carCard").textContent =
        "Car information deleted successfully!";
}


// ===================================
// 6. CLEAR ALL STORAGE
// ===================================

function clearStorage() {

    let confirmDelete = confirm(
        "Are you sure you want to delete all saved data?"
    );

    if (confirmDelete) {

        // Delete all localStorage keys
        localStorage.clear();

        alert("All localStorage data has been deleted!");

        // Reset displayed information
        document.getElementById("welcomeMessage").textContent =
            "Welcome, Guest!";

        document.getElementById("settingsResult").textContent = "";

        document.getElementById("studentCard").textContent = "";

        document.getElementById("objectResult").textContent = "";

        document.getElementById("carCard").textContent = "";
    }
}


// ===================================
// LOAD SAVED DATA WHEN PAGE OPENS
// ===================================

loadStudent();

loadCar();

loadSettings();
