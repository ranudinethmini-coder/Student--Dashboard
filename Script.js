let students = [
    { name: "Kasun Perera", id: "ST001" },
    { name: "Nimal Silva", id: "ST002" },
    { name: "Amali Fernando", id: "ST003" }
];

function addStudent() {
    let name = document.getElementById("studentName").value;
    let id = document.getElementById("studentId").value;

    if (name === "" || id === "") {
        alert("Please enter student details!");
        return;
    }

    students.push({ name: name, id: id });

    displayStudents();

    document.getElementById("studentName").value = "";
    document.getElementById("studentId").value = "";
}

function displayStudents() {
    let list = document.getElementById("students");
    list.innerHTML = "";

    students.forEach(function(student) {
        let p = document.createElement("p");
        p.textContent = student.name + " - " + student.id;
        list.appendChild(p);
    });
}
