
let students = [];
let editIndex = -1;

const studentForm = document.getElementById("studentForm");
const studentBody = document.getElementById("studentBody");
const studentCount = document.getElementById("studentCount");
const message = document.getElementById("message");
const emptyState = document.getElementById("emptyState");

const nameInput = document.getElementById("name");
const rollInput = document.getElementById("roll");
const ageInput = document.getElementById("age");
const courseInput = document.getElementById("course");
const emailInput = document.getElementById("email");



function displayStudents() {

    studentBody.innerHTML = "";

    if (students.length === 0) {
        emptyState.style.display = "block";
    } else {
        emptyState.style.display = "none";
    }

    students.forEach((student, index) => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.roll}</td>
            <td>${student.age}</td>
            <td>${student.course}</td>
            <td>${student.email}</td>

            <td>

                <button class="editBtn"
                data-index="${index}">
                Edit
                </button>

                <button class="deleteBtn"
                data-index="${index}">
                Delete
                </button>

            </td>
        `;

        studentBody.appendChild(row);

    });

    studentCount.textContent = students.length;

}


studentForm.addEventListener("submit", function (e) {

    e.preventDefault();

    message.textContent = "";

    const name = nameInput.value.trim();
    const roll = rollInput.value.trim();
    const age = ageInput.value.trim();
    const course = courseInput.value.trim();
    const email = emailInput.value.trim();


    if (
        name === "" ||
        roll === "" ||
        age === "" ||
        course === "" ||
        email === ""
    ) {

        message.textContent = "Please fill all fields.";
        return;

    }

   

    if (Number(age) <= 15) {

        message.textContent = "Age must be greater than 15.";
        return;

    }

    

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        message.textContent = "Invalid Email.";
        return;

    }

    

    const duplicate = students.find(student =>
        student.roll === roll &&
        students.indexOf(student) !== editIndex
    );

    if (duplicate) {

        message.textContent =
            "Roll Number already exists.";

        return;

    }

    

    const student = {

        name,
        roll,
        age,
        course,
        email

    };

    

    if (editIndex === -1) {

        students.push(student);

    } else {

        students[editIndex] = student;

        editIndex = -1;

        document.getElementById("addBtn").textContent =
            "Add Student";

    }

    displayStudents();

    studentForm.reset();

});



displayStudents();


studentBody.addEventListener("click", function (e) {


    if (e.target.classList.contains("deleteBtn")) {

        const index = Number(e.target.getAttribute("data-index"));

        const confirmDelete = confirm("Are you sure you want to delete this student?");

        if (confirmDelete) {

            students.splice(index, 1);

            displayStudents();

        }

    }

    

    if (e.target.classList.contains("editBtn")) {

        const index = Number(e.target.getAttribute("data-index"));

        const student = students[index];

        nameInput.value = student.name;
        rollInput.value = student.roll;
        ageInput.value = student.age;
        courseInput.value = student.course;
        emailInput.value = student.email;

        editIndex = index;

        document.getElementById("addBtn").textContent = "Update Student";

    }

});

const searchInput = document.getElementById("search");

searchInput.addEventListener("input", function () {

    const searchValue = this.value.toLowerCase().trim();

    const rows = document.querySelectorAll("#studentBody tr");

    rows.forEach(function (row) {

        const cells = row.children;

        const name = cells[0].textContent.toLowerCase();
        const roll = cells[1].textContent.toLowerCase();
        const course = cells[3].textContent.toLowerCase();

        if (
            name.includes(searchValue) ||
            roll.includes(searchValue) ||
            course.includes(searchValue)
        ) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }

    });

});



document.getElementById("sortAZ").addEventListener("click", function () {

    students.sort(function (a, b) {
        return a.name.localeCompare(b.name);
    });

    displayStudents();

});



document.getElementById("sortZA").addEventListener("click", function () {

    students.sort(function (a, b) {
        return b.name.localeCompare(a.name);
    });

    displayStudents();

});



document.getElementById("darkMode").addEventListener("click", function () {

    document.body.classList.toggle("dark");

});



const table = document.querySelector("table");

table.addEventListener("click", function (e) {

    if (
        e.target.classList.contains("editBtn") ||
        e.target.classList.contains("deleteBtn")
    ) {

        const td = e.target.parentElement;
        const row = td.parentElement;

       
        console.log(row.children);
        console.log(row.nextElementSibling);
        console.log(row.previousElementSibling);

    }

});