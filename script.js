// Student Management Portal

let students = [];

// Dynamic Welcome Message
function welcomeStudent(name) {
    document.getElementById("welcome").innerHTML =
        "Welcome " + name + "!";
}

// Student Registration
function registerStudent() {
    let name = document.getElementById("name").value;
    let regno = document.getElementById("regno").value;
    let email = document.getElementById("email").value;

    if (name === "" || regno === "" || email === "") {
        alert("Please fill all fields");
        return;
    }

    if (!/^[A-Za-z ]{2,}$/.test(name)) {
        alert("Enter a valid name");
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert("Enter a valid email");
        return;
    }

    let exists = students.some(s => s.regno === regno);

    if (exists) {
        alert("Register number already exists");
        return;
    }

    students.push({name, regno, email});

    alert("Student Registered Successfully!");

    welcomeStudent(name);
    displayStudents();
}

// Display Students
function displayStudents() {
    let output = "";

    students.forEach(student => {
        output += `<p>${student.name} - ${student.regno} - ${student.email}</p>`;
    });

    document.getElementById("studentList").innerHTML = output;
}

// Search Student
function searchStudent() {
    let value = document.getElementById("search").value.toLowerCase();

    let result = students.filter(student =>
        student.name.toLowerCase().includes(value) ||
        student.regno.toLowerCase().includes(value)
    );

    document.getElementById("searchResult").innerHTML =
        result.length
        ? result.map(s => s.name + " - " + s.regno).join("<br>")
        : "Student Not Found";
}

// GPA Calculator
function calculateGPA() {
    let marks = document.getElementById("marks").value;

    if (marks === "" || Number(marks) < 0 || Number(marks) > 100) {
        alert("Enter valid marks between 0 and 100");
        return;
    }

    let gpa = (Number(marks) / 10).toFixed(2);

    document.getElementById("gpaResult").innerHTML =
        "Your GPA: " + gpa;
}
