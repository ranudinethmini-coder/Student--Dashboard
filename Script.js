// Student Details
let students = [
    { name: "Kasun Perera", id: "ST001" },
    { name: "Nimal Silva", id: "ST002" },
    { name: "Amali Fernando", id: "ST003" }
];

// Demo Login Details
const correctEmail = "admin@gmail.com";
const correctPassword = "12345";

// Login Function
function loginUser() {
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let message = document.getElementById("loginMessage");

    if (email === correctEmail && password === correctPassword) {
        document.getElementById("loginPage").style.display = "none";
        document.getElementById("dashboardPage").style.display = "block";

        message.textContent = "";

        displayStudents();
        updateTotal();

    } else {
        message.textContent = "Invalid Email or Password!";
        message.style.color = "red";
    }
}

// Logout Function
function logoutUser() {
    document.getElementById("dashboardPage").style.display = "none";
    document.getElementById("loginPage").style.display = "block";

    document.getElementById("email").value = "";
    document.getElementById("password").value = "";
    document.getElementById("loginMessage").textContent = "";
}

// Add Student Function
function addStudent() {
    let name = document.getElementById("studentName").value.trim();
    let id = document.getElementById("studentId").value.trim();

    if (name === "" || id === "") {
        alert("Please enter student details!");
        return;
    }

    students.push({ name: name, id: id });

    displayStudents();
    updateTotal();

    document.getElementById("studentName").value = "";
    document.getElementById("studentId").value = "";
}

// Display Students
function displayStudents() {
    let list = document.getElementById("students");
    list.innerHTML = "";

    students.forEach(function(student) {
        let p = document.createElement("p");
        p.textContent = student.name + " - " + student.id;
        list.appendChild(p);
    });
}

// Update Total Students
function updateTotal() {
    document.getElementById("total").textContent = students.length;
}
