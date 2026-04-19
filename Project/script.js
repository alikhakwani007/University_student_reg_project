// --- GLOBAL DATA ---
let students = JSON.parse(localStorage.getItem('students')) || [];

// --- PAGE INITIALIZATION ---
// Ye check karta hai ke kaunsa page khula hai aur uske hisab se function chalata hai
window.onload = function() {
    if (document.getElementById('studentTable')) {
        renderTable();
    }
};


// --- PAGE PROTECTION LOGIC ---
(function() {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    const currentPage = window.location.pathname;

    // 1. Agar user Login hai aur wo Login ya Register page par jane ki koshish kare
    if (isLoggedIn === "true") {
        if (currentPage.includes("index.html") || currentPage.includes("register.html") || currentPage === "/") {
            window.location.replace("dashboard.html");
        }
    }

    // 2. Agar user Login NAHI hai aur wo Dashboard par jane ki koshish kare
    if (isLoggedIn !== "true") {
        if (currentPage.includes("dashboard.html")) {
            window.location.replace("index.html");
        }
    }
})();

// --- 1. AUTHENTICATION FUNCTIONS (Register, Login, Logout) ---


function register() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if (name && email && password) {
        let user = { name, email, password };
        localStorage.setItem("user", JSON.stringify(user));
        alert("Registered Successfully! Now please login.");
        
        // replace use karne se history mein register page nahi rahega
        window.location.replace("index.html"); 
    } else {
        alert("Please fill all fields!");
    }
}


function login() {
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;
    const user = JSON.parse(localStorage.getItem("user"));

    if (user && user.email === email && user.password === password) {
        localStorage.setItem("isLoggedIn", "true");
        // Dashboard par bhejte waqt history replace karein
        window.location.replace("dashboard.html");
    } else {
        alert("Invalid Email or Password!");
    }
}



function logout() {
    // Login status khatam karein
    localStorage.removeItem("isLoggedIn");
    
    // Replace use karne se browser history mein dashboard wala page login page se badal jata hai
    window.location.replace("index.html");
}

// --- 2. STUDENT CRUD FUNCTIONS (Create, Read, Update, Delete) ---

function addStudent() {
    const name = document.getElementById('sname').value;
    const father = document.getElementById('fname').value;
    const dept = document.getElementById('dept').value;
    const marks = document.getElementById('marks').value;

    if (name && father && dept && marks) {
        const studentObj = { name, father, dept, marks };
        students.push(studentObj);
        saveAndRefresh();
        clearForm();
    } else {
        alert("Please fill all student details!");
    }
}

function renderTable() {
    const tableBody = document.getElementById('studentTable');
    const countBadge = document.getElementById('studentCount');
    if (!tableBody) return;

    tableBody.innerHTML = "";
    students.forEach((std, index) => {
        tableBody.innerHTML += `
            <tr>
                <td>${std.name}</td>
                <td>${std.father}</td>
                <td>${std.dept}</td>
                <td>${std.marks}</td>
                <td>
                    <button class="btn-edit" onclick="editStudent(${index})"><i class="fas fa-edit"></i></button>
                    <button class="btn-delete" onclick="deleteStudent(${index})"><i class="fas fa-trash"></i></button>
                </td>
            </tr>
        `;
    });
    if (countBadge) countBadge.innerText = `Total: ${students.length}`;
}

function deleteStudent(index) {
    if (confirm("Are you sure you want to delete this record?")) {
        students.splice(index, 1);
        saveAndRefresh();
    }
}

function editStudent(index) {
    const std = students[index];
    document.getElementById('sname').value = std.name;
    document.getElementById('fname').value = std.father;
    document.getElementById('dept').value = std.dept;
    document.getElementById('marks').value = std.marks;
    document.getElementById('editIndex').value = index;

    // UI Toggle (Edit mode)
    document.getElementById('submitBtn').style.display = 'none';
    document.getElementById('updateBtn').style.display = 'block';
    document.getElementById('formTitle').innerText = "Update Student Info";
}

function updateStudent() {
    const index = document.getElementById('editIndex').value;
    students[index] = {
        name: document.getElementById('sname').value,
        father: document.getElementById('fname').value,
        dept: document.getElementById('dept').value,
        marks: document.getElementById('marks').value
    };

    saveAndRefresh();
    clearForm();
    
    // UI Reset (Add mode)
    document.getElementById('submitBtn').style.display = 'block';
    document.getElementById('updateBtn').style.display = 'none';
    document.getElementById('formTitle').innerText = "Student Registration";
}

// --- 3. HELPER FUNCTIONS ---

function saveAndRefresh() {
    localStorage.setItem('students', JSON.stringify(students));
    renderTable();
}

function clearForm() {
    document.getElementById('sname').value = "";
    document.getElementById('fname').value = "";
    document.getElementById('dept').value = "";
    document.getElementById('marks').value = "";
}

