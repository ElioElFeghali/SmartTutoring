// coordinator.js - coordinator page

requireRole("coordinator");

// data loaded from the backend
let courses = [], tutors = [], tutorCourses = [], availability = [], sessions = [], rooms = [], bookings = [], payments = [];
let myCourses = [];   // courses this coordinator is responsible for

async function loadData() {
    [courses, tutors, tutorCourses, availability, sessions, rooms, bookings, payments] = await Promise.all([
        getJSON("/courses"), getJSON("/tutors"), getJSON("/tutor-courses"), getJSON("/tutor-availabilities"),
        getJSON("/sessions"), getJSON("/rooms"), getJSON("/student-sessions"), getJSON("/payments")
    ]);
    myCourses = courses.filter(c => c.coordinatorID === user.id);
    sessions.sort((a, b) => (a.sessionDate + a.timeStart).localeCompare(b.sessionDate + b.timeStart));
    showStats();
    fillForms();
    showSessions();
    showCourses();
    showAvailability();
}

// ---------- lookups ----------
function tutorName(id) {
    const t = tutors.find(t => t.tutorID === id);
    return t ? t.fName + " " + t.lName : "";
}
function isMyCourse(courseID) {
    return myCourses.some(c => c.courseID === courseID);
}
function mySessions() {
    return sessions.filter(s => isMyCourse(s.courseID));
}
function myTutorIds() {
    return [...new Set(tutorCourses.filter(tc => isMyCourse(tc.courseID)).map(tc => tc.tutorID))];
}

// ---------- stats ----------
function showStats() {
    const ids = mySessions().map(s => s.sessionID); 
    $("statCourses").textContent = myCourses.length;
    $("statTutors").textContent = myTutorIds().length;
   // $("statUpcoming").textContent = mySessions().filter(s => s.sessionDate >= now()).length;
    $("statUpcoming").textContent = mySessions().filter(s => s.sessionDate + " " + s.timeEnd >= now()).length;
    $("statBookings").textContent = bookings.filter(b => ids.includes(b.sessionID)).length;
}

// ---------- fill the select boxes ----------
function fillForms() {
    const courseOptions = myCourses.map(c => `<option value="${c.courseID}">${c.courseID} - ${c.name}</option>`).join("");
    $("sCourse").innerHTML = courseOptions;
    $("aCourse").innerHTML = courseOptions;
    $("aTutor").innerHTML = tutors.map(t => `<option value="${t.tutorID}">${t.fName} ${t.lName} (GPA ${t.gpa})</option>`).join("");
    $("sRoom").innerHTML = rooms.map(r => `<option value="${r.roomID}">${r.rName} - ${r.type} - ${r.capacity} seats</option>`).join("");
    fillTutorSelect();
}

// only tutors assigned to the chosen course can teach it
function fillTutorSelect() {
    const list = tutorCourses.filter(tc => tc.courseID === $("sCourse").value);
    $("sTutor").innerHTML = list.map(tc => `<option value="${tc.tutorID}">${tutorName(tc.tutorID)}</option>`).join("")
        || "<option value=''>No tutor for this course</option>";
    showTutorHours();
}

function showTutorHours() {
    const slots = availability.filter(a => a.tutorID === Number($("sTutor").value));
    $("tutorHours").textContent = "Tutor available: " +
        (slots.map(a => a.day + " " + hhmm(a.startTime) + "-" + hhmm(a.endTime)).join(", ") || "no availability set");
}

// ---------- schedule a session ----------
// returns an error message, or "" if the session is valid
function checkSession(s) {
    if (!s.tutorID) return "Assign a tutor to this course first.";
    if (s.sessionDate + " " + s.timeStart < now()) return "The date is in the past.";
    if (s.timeEnd <= s.timeStart) return "The end time must be after the start time.";
    const day = dayName(s.sessionDate);
    const available = availability.some(a => a.tutorID === s.tutorID && a.day === day &&
        a.startTime <= s.timeStart && s.timeEnd <= a.endTime);
    if (!available) return tutorName(s.tutorID) + " is not available on " + day + " at that time.";
    for (const x of sessions) {
        if (x.sessionDate === s.sessionDate && overlaps(x.timeStart, x.timeEnd, s.timeStart, s.timeEnd)) {
            if (x.tutorID === s.tutorID) return "The tutor already has a session at that time.";
            if (x.roomID === s.roomID) return "That room is already booked at that time.";
        }
    }
    return "";
}

$("scheduleForm").addEventListener("submit", async function (e) {
    e.preventDefault();
    const s = {
        sessionID: nextId(sessions, "sessionID"),
        courseID: $("sCourse").value,
        tutorID: Number($("sTutor").value),
        roomID: Number($("sRoom").value),
        sessionDate: $("sDate").value,
        timeStart: $("sStart").value + ":00",
        timeEnd: $("sEnd").value + ":00"
    };
    const problem = checkSession(s);
    if (problem) return alert(problem);
    await sendJSON("POST", "/sessions", s);
    alert(s.courseID + " scheduled on " + s.sessionDate + ".");
    loadData();
});

// ---------- scheduled sessions ----------
function showSessions() {
    let upcomingRows = "", pastRows = "";
    mySessions().forEach(s => {
        const room = rooms.find(r => r.roomID === s.roomID);
        const booked = bookings.filter(b => b.sessionID === s.sessionID).length;
        const cells = `<td>${s.sessionDate}</td><td>${hhmm(s.timeStart)} - ${hhmm(s.timeEnd)}</td><td>${s.courseID}</td>
            <td>${tutorName(s.tutorID)}</td><td>${room.rName}</td><td>${booked} / ${room.capacity}</td>`;
       
        if (s.sessionDate + " " + s.timeEnd >= now()) {
            upcomingRows += `<tr>${cells}<td><button class="danger" onclick="cancelSession(${s.sessionID})">Cancel</button></td></tr>`;
        } else {
            pastRows = `<tr>${cells}</tr>` + pastRows;
        }
    });
    $("upcomingTable").innerHTML = upcomingRows || "<tr><td colspan='7'>No upcoming sessions.</td></tr>";
    $("pastTable").innerHTML = pastRows || "<tr><td colspan='6'>No past sessions.</td></tr>";
}

async function cancelSession(id) {
    if (!confirm("Cancel this session? Students who booked it are refunded.")) return;
    // payments must be deleted first; bookings and files are deleted by ON DELETE CASCADE
    for (const p of payments.filter(p => p.sessionID === id)) {
        await del("/payments/" + p.paymentID);
    }
    await del("/sessions/" + id);
    alert("Session cancelled.");
    loadData();
}

// ---------- courses & tutors ----------
function showCourses() {
    $("courseTable").innerHTML = myCourses.map(c => {
        const assigned = tutorCourses.filter(tc => tc.courseID === c.courseID);
      

        const upcoming = mySessions().some(s => s.courseID === c.courseID && s.sessionDate + " " + s.timeEnd >= now());

        const status = assigned.length === 0 ? "Needs tutors" : upcoming ? "Covered" : "No upcoming session";
        const tutorList = assigned.map(tc => `${tutorName(tc.tutorID)} (grade ${tc.grade})
            <button class="danger" onclick="removeTutor(${tc.tutorID}, '${c.courseID}')">Remove</button>`).join("<br>") || "-";
        return `<tr><td>${c.courseID}</td><td>${c.name}</td><td>${tutorList}</td><td>${status}</td></tr>`;
    }).join("") || "<tr><td colspan='4'>You have no courses yet.</td></tr>";
}

$("courseForm").addEventListener("submit", async function (e) {
    e.preventDefault();
    const courseID = $("newCourseID").value.trim();
    if (courses.some(c => c.courseID === courseID)) return alert("Course " + courseID + " already exists.");
    await sendJSON("POST", "/courses", { courseID: courseID, name: $("newCourseName").value.trim(), coordinatorID: user.id });
    alert("Course added.");
    this.reset();
    loadData();
});

$("assignForm").addEventListener("submit", async function (e) {
    e.preventDefault();
    const tutorID = Number($("aTutor").value), courseID = $("aCourse").value;
    if (tutorCourses.some(tc => tc.tutorID === tutorID && tc.courseID === courseID)) {
        return alert("This tutor is already assigned to " + courseID + ".");
    }
    await sendJSON("POST", "/tutor-courses", { tutorID: tutorID, courseID: courseID, grade: $("aGrade").value });
    alert("Tutor assigned.");
    loadData();
});

async function removeTutor(tutorID, courseID) {
 
    if (mySessions().some(s => s.courseID === courseID && s.tutorID === tutorID && s.sessionDate + " " + s.timeEnd >= now())) {
        return alert("This tutor still has upcoming sessions for this course.");
    }
    if (!confirm("Remove " + tutorName(tutorID) + " from " + courseID + "?")) return;
    await del("/tutor-courses/" + tutorID + "/" + encodeURIComponent(courseID));
    loadData();
}

// ---------- tutor availability ----------
function showAvailability() {
    const ids = myTutorIds();
    const rows = availability.filter(a => ids.includes(a.tutorID))
        .sort((a, b) => a.tutorID - b.tutorID || DAYS.indexOf(a.day) - DAYS.indexOf(b.day));
    $("availabilityTable").innerHTML = rows.map(a => `<tr><td>${tutorName(a.tutorID)}</td><td>${a.day}</td>
        <td>${hhmm(a.startTime)}</td><td>${hhmm(a.endTime)}</td></tr>`).join("")
        || "<tr><td colspan='4'>No availability for your tutors.</td></tr>";
}

// ---------- start ----------
async function start() {
    const me = await getJSON("/coordinators/" + user.id);
    const dept = await getJSON("/departments/" + me.departmentID);
    $("deptName").textContent = dept ? dept.name : "-";
    loadData();
}
start();
