const ADMIN_CODE = "admin123";

// data loaded from the backend
let rooms = [], coupons = [], departments = [], sessions = [], payments = [], coordinators = [];
let students = [], tutors = [], bookings = [], courses = [];

// ---------- sign in ----------
$("adminLoginForm").addEventListener("submit", function (e) {
    e.preventDefault();
    if ($("adminCode").value !== ADMIN_CODE) {
        $("errorMsg").textContent = "Wrong admin code.";
        return;
    }
    localStorage.clear();
    localStorage.setItem("role", "admin");
    showPanel();
});

function showPanel() {
    $("loginView").style.display = "none";
    $("panelView").style.display = "block";
    loadData();
}

async function loadData() {
    try {
        [rooms, coupons, departments, sessions, payments, coordinators, students, tutors, bookings, courses] = await Promise.all([
            getJSON("/rooms"), getJSON("/coupons"), getJSON("/departments"),
            getJSON("/sessions"), getJSON("/payments"), getJSON("/coordinators"),
            getJSON("/students"), getJSON("/tutors"), getJSON("/student-sessions"), getJSON("/courses")
        ]);
    } catch (err) {
        alert("Cannot connect to the Spring Boot server on port 8081.");
        return;
    }
    $("statRooms").textContent = rooms.length;
    $("statCoupons").textContent = coupons.length;
    $("statDepartments").textContent = departments.length;
    $("statStudents").textContent = students.length;
    $("statTutors").textContent = tutors.length;
    $("statCoordinators").textContent = coordinators.length;
    showRooms();
    showCoupons();
    showDepartments();
    showStudents();
    showTutors();
    showCoordinators();
}

// ---------- rooms ----------
function showRooms() {
    $("roomTable").innerHTML = rooms.map(r => {
        const used = sessions.filter(s => s.roomID === r.roomID).length;
        return `<tr><td>${r.roomID}</td><td>${r.rName}</td><td>${r.type}</td><td>${r.capacity}</td>
            <td>${r.description || "-"}</td><td>${used}</td>
            <td><button class="danger" onclick="deleteRoom(${r.roomID})">Delete</button></td></tr>`;
    }).join("") || "<tr><td colspan='7'>No rooms.</td></tr>";
}

$("roomForm").addEventListener("submit", async function (e) {
    e.preventDefault();
    const name = $("roomName").value.trim();
    if (rooms.some(r => r.rName.toLowerCase() === name.toLowerCase())) return alert("A room named " + name + " already exists.");
    await sendJSON("POST", "/rooms", {
        roomID: nextId(rooms, "roomID"),
        rName: name,
        capacity: Number($("roomCapacity").value),
        description: $("roomDescription").value.trim(),
        type: $("roomType").value
    });
    alert("Room added.");
    this.reset();
    loadData();
});

async function deleteRoom(roomID) {
    // TUTORINGSESSION.roomID is ON DELETE NO ACTION, so a used room cannot be deleted
    if (sessions.some(s => s.roomID === roomID)) {
        return alert("This room is used by sessions. Cancel or move those sessions first.");
    }
    if (!confirm("Delete this room?")) return;
    await del("/rooms/" + roomID);
    loadData();
}

// ---------- coupons ----------
function showCoupons() {
    $("couponTable").innerHTML = coupons.map(c => {
        const used = payments.filter(p => p.couponID === c.couponID).length;
        return `<tr><td>${c.couponID}</td><td>${Number(c.percentage)}%</td><td>${used}</td>
            <td><button class="danger" onclick="deleteCoupon('${c.couponID}')">Delete</button></td></tr>`;
    }).join("") || "<tr><td colspan='4'>No coupons.</td></tr>";
}

$("couponForm").addEventListener("submit", async function (e) {
    e.preventDefault();
    const code = $("couponCode").value.trim().toUpperCase();
    if (coupons.some(c => c.couponID.toUpperCase() === code)) return alert("Coupon " + code + " already exists.");
    await sendJSON("POST", "/coupons", { couponID: code, percentage: Number($("couponPercent").value) });
    alert("Coupon added.");
    this.reset();
    loadData();
});

async function deleteCoupon(code) {
    // PAYMENT.couponID is ON DELETE SET NULL, so old payments keep their amount
    if (!confirm("Delete coupon " + code + "? Old payments keep their amount but lose the coupon code.")) return;
    await del("/coupons/" + encodeURIComponent(code));
    loadData();
}

// ---------- departments ----------
function showDepartments() {
    $("departmentTable").innerHTML = departments.map(d => {
        const names = coordinators.filter(c => c.departmentID === d.departmentID)
            .map(c => c.cFName + " " + c.cLName).join("<br>") || "-";
        return `<tr><td>${d.departmentID}</td><td>${d.name}</td><td>${names}</td>
            <td><button class="danger" onclick="deleteDepartment(${d.departmentID})">Delete</button></td></tr>`;
    }).join("") || "<tr><td colspan='4'>No departments.</td></tr>";
}

$("departmentForm").addEventListener("submit", async function (e) {
    e.preventDefault();
    const name = $("departmentName").value.trim();
    if (departments.some(d => d.name.toLowerCase() === name.toLowerCase())) return alert("This department already exists.");
    await sendJSON("POST", "/departments", { departmentID: nextId(departments, "departmentID"), name: name });
    alert("Department added.");
    this.reset();
    loadData();
});

async function deleteDepartment(id) {
    // COORDINATOR.departmentID is ON DELETE NO ACTION
    if (coordinators.some(c => c.departmentID === id)) {
        return alert("This department still has coordinators, so it cannot be deleted.");
    }
    if (!confirm("Delete this department?")) return;
    await del("/departments/" + id);
    loadData();
}

// ---------- students ----------
function showStudents() {
    $("studentTable").innerHTML = students.map(s => {
        const booked = bookings.filter(b => b.studentID === s.studentID).length;
        const paid = payments.filter(p => p.studentID === s.studentID).length;
        return `<tr><td>${s.studentID}</td><td>${s.fName} ${s.lName}</td><td>${booked}</td><td>${paid}</td>
            <td><button class="danger" onclick="deleteStudent(${s.studentID})">Delete</button></td></tr>`;
    }).join("") || "<tr><td colspan='5'>No students.</td></tr>";
    $("studentID").value = nextId(students, "studentID");   // suggest the next free ID
}

$("studentForm").addEventListener("submit", async function (e) {
    e.preventDefault();
    const id = Number($("studentID").value);
    if (students.some(s => s.studentID === id)) return alert("A student with ID " + id + " already exists.");
    await sendJSON("POST", "/students", { studentID: id, fName: $("studentFName").value.trim(), lName: $("studentLName").value.trim() });
    alert("Student added.");
    this.reset();
    loadData();
});

async function deleteStudent(id) {
    // PAYMENT.studentID is ON DELETE NO ACTION; bookings are deleted by ON DELETE CASCADE
    if (payments.some(p => p.studentID === id)) {
        return alert("This student has payments, so the student cannot be deleted.");
    }
    if (!confirm("Delete this student? Their bookings are deleted too.")) return;
    await del("/students/" + id);
    loadData();
}

// ---------- tutors ----------
function showTutors() {
    $("tutorTable").innerHTML = tutors.map(t => {
        const count = sessions.filter(s => s.tutorID === t.tutorID).length;
        return `<tr><td>${t.tutorID}</td><td>${t.fName} ${t.lName}</td><td>${t.major}</td><td>${t.gpa}</td><td>${count}</td>
            <td><button class="danger" onclick="deleteTutor(${t.tutorID})">Delete</button></td></tr>`;
    }).join("") || "<tr><td colspan='6'>No tutors.</td></tr>";
    $("tutorID").value = nextId(tutors, "tutorID");
}

$("tutorForm").addEventListener("submit", async function (e) {
    e.preventDefault();
    const id = Number($("tutorID").value);
    if (tutors.some(t => t.tutorID === id)) return alert("A tutor with ID " + id + " already exists.");
    await sendJSON("POST", "/tutors", {
        tutorID: id, fName: $("tutorFName").value.trim(), lName: $("tutorLName").value.trim(),
        major: $("tutorMajor").value.trim(), gpa: Number($("tutorGpa").value)
    });
    alert("Tutor added.");
    this.reset();
    loadData();
});

async function deleteTutor(id) {
    // TUTORINGSESSION and PAYMENT use ON DELETE NO ACTION; courses and availability are deleted by CASCADE
    if (sessions.some(s => s.tutorID === id) || payments.some(p => p.tutorID === id)) {
        return alert("This tutor has sessions or payments, so the tutor cannot be deleted.");
    }
    if (!confirm("Delete this tutor? Their courses and availability are deleted too.")) return;
    await del("/tutors/" + id);
    loadData();
}

// ---------- coordinators ----------
function showCoordinators() {
    $("coordinatorTable").innerHTML = coordinators.map(c => {
        const dept = departments.find(d => d.departmentID === c.departmentID);
        const myCourses = courses.filter(x => x.coordinatorID === c.coordinatorID).map(x => x.courseID).join(", ") || "-";
        return `<tr><td>${c.coordinatorID}</td><td>${c.cFName} ${c.cLName}</td><td>${dept ? dept.name : "-"}</td><td>${myCourses}</td>
            <td><button class="danger" onclick="deleteCoordinator(${c.coordinatorID})">Delete</button></td></tr>`;
    }).join("") || "<tr><td colspan='5'>No coordinators.</td></tr>";
    $("coordinatorDept").innerHTML = departments.map(d => `<option value="${d.departmentID}">${d.name}</option>`).join("");
    $("coordinatorID").value = nextId(coordinators, "coordinatorID");
}

$("coordinatorForm").addEventListener("submit", async function (e) {
    e.preventDefault();
    const id = Number($("coordinatorID").value);
    if (coordinators.some(c => c.coordinatorID === id)) return alert("A coordinator with ID " + id + " already exists.");
    await sendJSON("POST", "/coordinators", {
        coordinatorID: id, cFName: $("coordinatorFName").value.trim(), cLName: $("coordinatorLName").value.trim(),
        departmentID: Number($("coordinatorDept").value)
    });
    alert("Coordinator added.");
    this.reset();
    loadData();
});

async function deleteCoordinator(id) {
    // COURSE.coordinatorID is ON DELETE NO ACTION
    if (courses.some(c => c.coordinatorID === id)) {
        return alert("This coordinator is responsible for courses, so the coordinator cannot be deleted.");
    }
    if (!confirm("Delete this coordinator?")) return;
    await del("/coordinators/" + id);
    loadData();
}

// ---------- start ----------
if (user.role === "admin") showPanel();
