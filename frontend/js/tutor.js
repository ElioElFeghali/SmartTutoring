// tutor.js - tutor page

requireRole("tutor");

// data loaded from the backend
let sessions = [], bookings = [], students = [], rooms = [], files = [], payments = [], availability = [];

async function loadData() {
    [sessions, bookings, students, rooms, files, payments, availability] = await Promise.all([
        getJSON("/sessions"), getJSON("/student-sessions"), getJSON("/students"), getJSON("/rooms"),
        getJSON("/session-files"), getJSON("/payments"), getJSON("/tutor-availabilities")
    ]);
    // keep only this tutor's sessions, sorted by date
    sessions = sessions.filter(s => s.tutorID === user.id)
                       .sort((a, b) => (a.sessionDate + a.timeStart).localeCompare(b.sessionDate + b.timeStart));
    showStats();
    showSessions();
    showAvailability();
    showReviews();
}

// ---------- lookups ----------
function studentName(id) {
    const s = students.find(s => s.studentID === id);
    return s ? s.fName + " " + s.lName : "";
}
function roomName(id) {
    const r = rooms.find(r => r.roomID === id);
    return r ? r.rName : "";
}
function bookingsOf(sessionID) {
    return bookings.filter(b => b.sessionID === sessionID);
}

// ---------- stats ----------
function showStats() {
    const myBookings = bookings.filter(b => sessions.some(s => s.sessionID === b.sessionID));
    const ratings = myBookings.filter(b => b.ratingNbr).map(b => b.ratingNbr);
    const earned = payments.filter(p => p.tutorID === user.id).reduce((sum, p) => sum + Number(p.amount), 0);
   // $("statUpcoming").textContent = sessions.filter(s => s.sessionDate >= now()).length;
    $("statUpcoming").textContent = sessions.filter(s => s.sessionDate + " " + s.timeEnd >= now()).length;
    $("statStudents").textContent = new Set(myBookings.map(b => b.studentID)).size;
    $("statRating").textContent = ratings.length ? (ratings.reduce((a, b) => a + b, 0) / ratings.length).toFixed(1) : "-";
    $("statEarned").textContent = money(earned);
}

// ---------- sessions ----------
function showSessions() {
    let upcomingRows = "", pastRows = "", options = "";
    sessions.forEach(s => {
        const upcoming = s.sessionDate + " " + s.timeEnd >= now();
        const capacity = rooms.find(r => r.roomID === s.roomID).capacity;
        const studentList = bookingsOf(s.sessionID)
            .map(b => studentName(b.studentID) + (!upcoming && b.ratingNbr ? " (" + b.ratingNbr + "/5)" : ""))
            .join("<br>") || "No students";
        const fileList = files.filter(f => f.sessionID === s.sessionID)
            .map(f => `${fileLink(f)} <button class="danger" onclick="removeFile(${f.fileID})">Remove</button>`)
            .join("<br>") || "-";
        const row = `<tr><td>${s.sessionDate}</td><td>${hhmm(s.timeStart)} - ${hhmm(s.timeEnd)}</td><td>${s.courseID}</td>
            <td>${roomName(s.roomID)}</td><td>${studentList}<br><span class="muted small">${bookingsOf(s.sessionID).length}/${capacity} booked</span></td>
            <td>${fileList}</td></tr>`;
        if (upcoming) upcomingRows += row;
        else pastRows = row + pastRows;   // newest past session first
        options += `<option value="${s.sessionID}">${s.sessionDate} - ${s.courseID} (${hhmm(s.timeStart)})</option>`;
    });
    $("upcomingTable").innerHTML = upcomingRows || "<tr><td colspan='6'>No upcoming sessions.</td></tr>";
    $("pastTable").innerHTML = pastRows || "<tr><td colspan='6'>No past sessions yet.</td></tr>";
    $("uploadSession").innerHTML = options;
}

async function removeFile(fileID) {
    if (!confirm("Remove this file?")) return;
    await del("/session-files/" + fileID);
    loadData();
}

$("uploadForm").addEventListener("submit", async function (e) {
    e.preventDefault();
    let id = nextId(files, "fileID");
    for (const file of $("uploadFile").files) {
        await sendJSON("POST", "/session-files", {
            fileID: id++,
            fileName: file.name,
            fileURL: "/files/" + file.name,
            sessionID: Number($("uploadSession").value)
        });
    }
    alert("File link saved.");
    $("uploadFile").value = "";
    loadData();
});

// ---------- availability ----------
DAYS.forEach(d => $("dayChecks").innerHTML += `<label class="inline-check"><input type="checkbox" value="${d}"> ${d}</label>`);

function showAvailability() {
    const mine = availability.filter(a => a.tutorID === user.id)
        .sort((a, b) => DAYS.indexOf(a.day) - DAYS.indexOf(b.day) || a.startTime.localeCompare(b.startTime));
    $("slotTable").innerHTML = mine.map(a => `<tr><td>${a.day}</td><td>${hhmm(a.startTime)}</td><td>${hhmm(a.endTime)}</td>
        <td><button class="danger" onclick="deleteSlot(${a.tutorAvailabilityID})">Delete</button></td></tr>`).join("")
        || "<tr><td colspan='4'>No availability yet.</td></tr>";
}

$("slotForm").addEventListener("submit", async function (e) {
    e.preventDefault();
    const days = [...document.querySelectorAll("#dayChecks input:checked")].map(c => c.value);
    const start = $("slotStart").value + ":00";
    const end = $("slotEnd").value + ":00";
    if (days.length === 0) return alert("Choose at least one day.");
    if (end <= start) return alert("The end time must be after the start time.");
    for (const day of days) {
        const clash = availability.some(a => a.tutorID === user.id && a.day === day && overlaps(a.startTime, a.endTime, start, end));
        if (clash) return alert("You already have availability on " + day + " at that time.");
    }
    let id = nextId(availability, "tutorAvailabilityID");
    for (const day of days) {
        await sendJSON("POST", "/tutor-availabilities", { tutorAvailabilityID: id++, day: day, startTime: start, endTime: end, tutorID: user.id });
    }
    alert("Availability added.");
    this.reset();
    loadData();
});

async function deleteSlot(id) {
    if (!confirm("Delete this availability?")) return;
    await del("/tutor-availabilities/" + id);
    loadData();
}

// ---------- reviews ----------
function showReviews() {
    let rows = "";
    sessions.forEach(s => {
        bookingsOf(s.sessionID).filter(b => b.ratingNbr).forEach(b => {
            rows = `<tr><td>${s.sessionDate}</td><td>${s.courseID}</td><td>${studentName(b.studentID)}</td>
                <td>${b.ratingNbr} / 5</td><td>${b.reviewDescription || "-"}</td></tr>` + rows;
        });
    });
    $("reviewTable").innerHTML = rows || "<tr><td colspan='5'>No reviews yet.</td></tr>";
}

loadData();
