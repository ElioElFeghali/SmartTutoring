// student.js - student page

requireRole("student");

// data loaded from the backend
let sessions = [], bookings = [], tutors = [], courses = [], rooms = [];
let files = [], payments = [], coupons = [], tutorCourses = [], availability = [];

async function loadData() {
    [sessions, bookings, tutors, courses, rooms, files, payments, coupons, tutorCourses, availability] = await Promise.all([
        getJSON("/sessions"), getJSON("/student-sessions"), getJSON("/tutors"), getJSON("/courses"),
        getJSON("/rooms"), getJSON("/session-files"), getJSON("/payments"), getJSON("/coupons"),
        getJSON("/tutor-courses"), getJSON("/tutor-availabilities")
    ]);
    showMySessions();
    showOpenSessions();
    showTutors();
}

// ---------- lookups ----------
function tutorName(id) {
    const t = tutors.find(t => t.tutorID === id);
    return t ? t.fName + " " + t.lName : "";
}
function roomName(id) {
    const r = rooms.find(r => r.roomID === id);
    return r ? r.rName : "";
}
function sessionFiles(sessionID) {
    return files.filter(f => f.sessionID === sessionID).map(fileLink).join("<br>") || "-";
}
function averageRating(tutorID) {
    const ratings = bookings.filter(b => b.ratingNbr && sessions.some(s => s.sessionID === b.sessionID && s.tutorID === tutorID))
                            .map(b => b.ratingNbr);
    if (ratings.length === 0) return "No ratings";
    return (ratings.reduce((a, b) => a + b, 0) / ratings.length).toFixed(1) + " / 5";
}

// ---------- My sessions ----------
function showMySessions() {
    const myBookings = bookings.filter(b => b.studentID === user.id);
    let upcomingRows = "", attendedRows = "", upcoming = 0, attended = 0, toReview = 0;

    sessions.sort((a, b) => (a.sessionDate + a.timeStart).localeCompare(b.sessionDate + b.timeStart));
    sessions.forEach(s => {
        const b = myBookings.find(b => b.sessionID === s.sessionID);
        if (!b) return;
        if (s.sessionDate + " " + s.timeEnd >= now()) {
            upcoming++;
            upcomingRows += `<tr><td>${s.sessionDate}</td><td>${hhmm(s.timeStart)} - ${hhmm(s.timeEnd)}</td>
                <td>${s.courseID}</td><td>${tutorName(s.tutorID)}</td><td>${roomName(s.roomID)}</td>
                <td>${sessionFiles(s.sessionID)}</td>
                <td><button class="danger" onclick="cancelBooking(${s.sessionID})">Cancel</button></td></tr>`;
        } else {
            attended++;
            const firstCells = `<td>${s.sessionDate}</td><td>${s.courseID}</td><td>${tutorName(s.tutorID)}</td>
                <td>${sessionFiles(s.sessionID)}</td>`;
            if (b.ratingNbr) {
                // already reviewed: show the review as text only, it cannot be edited anymore
                attendedRows += `<tr>${firstCells}<td>${b.ratingNbr} / 5</td>
                    <td>${b.reviewDescription || "-"}</td><td class="muted">Submitted</td></tr>`;
            } else {
                // not reviewed yet: show the form to submit the review once
                toReview++;
                let options = "<option value=''>-</option>";
                for (let i = 1; i <= 5; i++) options += `<option>${i}</option>`;
                attendedRows += `<tr>${firstCells}
                    <td><select id="rating${s.sessionID}">${options}</select></td>
                    <td><textarea id="review${s.sessionID}" rows="2"></textarea></td>
                    <td><button onclick="saveReview(${s.sessionID})">Submit</button></td></tr>`;
            }
        }
    });

    const paid = payments.filter(p => p.studentID === user.id).reduce((sum, p) => sum + Number(p.amount), 0);
    $("statUpcoming").textContent = upcoming;
    $("statAttended").textContent = attended;
    $("statToReview").textContent = toReview;
    $("statPaid").textContent = money(paid);
    $("upcomingTable").innerHTML = upcomingRows || "<tr><td colspan='7'>No upcoming sessions.</td></tr>";
    $("attendedTable").innerHTML = attendedRows || "<tr><td colspan='7'>No attended sessions yet.</td></tr>";
}

async function cancelBooking(sessionID) {
    if (!confirm("Cancel this booking?")) return;
    // delete the payment first because PAYMENT references the session
    for (const p of payments.filter(p => p.studentID === user.id && p.sessionID === sessionID)) {
        await del("/payments/" + p.paymentID);
    }
    await del("/student-sessions/" + user.id + "/" + sessionID);
    alert("Booking cancelled.");
    loadData();
}

async function saveReview(sessionID) {
    // a review can only be submitted once
    const booking = bookings.find(b => b.studentID === user.id && b.sessionID === sessionID);
    if (booking.ratingNbr) {
        alert("You already reviewed this session. A review cannot be edited.");
        return;
    }
    const rating = $("rating" + sessionID).value;
    if (!rating) {
        alert("Please choose a rating.");
        return;
    }
    if (!confirm("Submit this review? You will not be able to edit it later.")) return;
    await sendJSON("PUT", "/student-sessions/" + user.id + "/" + sessionID, {
        studentID: user.id, sessionID: sessionID,
        ratingNbr: Number(rating), reviewDescription: $("review" + sessionID).value
    });
    alert("Review submitted.");
    loadData();
}

// ---------- Book a session ----------
function showOpenSessions() {
    let rows = "";
    sessions.forEach(s => {
        const booked = bookings.some(b => b.studentID === user.id && b.sessionID === s.sessionID);
        if (s.sessionDate + " " + s.timeEnd < now() || booked) return;
        const room = rooms.find(r => r.roomID === s.roomID);
        const seatsLeft = room.capacity - bookings.filter(b => b.sessionID === s.sessionID).length;
        rows += `<tr><td>${s.sessionDate}</td><td>${hhmm(s.timeStart)} - ${hhmm(s.timeEnd)}</td>
            <td>${s.courseID}</td><td>${tutorName(s.tutorID)}</td><td>${room.rName}</td><td>${seatsLeft}</td>
            <td>${seatsLeft > 0 ? `<button onclick="bookSession(${s.sessionID})">Book</button>` : "Full"}</td></tr>`;
    });
    $("openTable").innerHTML = rows || "<tr><td colspan='7'>No open sessions right now.</td></tr>";
}

async function bookSession(sessionID) {
    const session = sessions.find(s => s.sessionID === sessionID);
    const code = $("coupon").value.trim();
    let coupon = null;
    if (code) {
        coupon = coupons.find(c => String(c.couponID).toLowerCase() === code.toLowerCase());
        if (!coupon) {
            alert("This coupon code does not exist.");
            return;
        }
    }
    const amount = coupon ? SESSION_PRICE * (100 - coupon.percentage) / 100 : SESSION_PRICE;

    const method = $("payMethod").value;
    const ref = $("payRef").value.trim();
    if (method === "Whish" && !ref) return alert("Enter the Whish transaction reference.");

    if (!confirm("Book " + session.courseID + " on " + session.sessionDate + " for " + money(amount) + "?")) return;

    await sendJSON("POST", "/student-sessions", { studentID: user.id, sessionID: sessionID, ratingNbr: null, reviewDescription: null });
    await sendJSON("POST", "/payments", {
        paymentID: nextId(payments, "paymentID"), paymentMethod: method, transactionRef: method == "Whish" ? ref : null, amount: amount, paymentDate: today(),
        studentID: user.id, tutorID: session.tutorID, couponID: coupon ? coupon.couponID : null, sessionID: sessionID
    });
    alert("Session booked. You paid " + money(amount) + ".");
    $("coupon").value = "";
    loadData();
}

// ---------- Find a tutor ----------
function fillFilters() {
    courses.forEach(c => $("filterCourse").innerHTML += `<option value="${c.courseID}">${c.courseID} - ${c.name}</option>`);
    DAYS.forEach(d => $("filterDay").innerHTML += `<option>${d}</option>`);
}

function showTutors() {
    const course = $("filterCourse").value;
    const day = $("filterDay").value;
    let rows = "";
    tutors.forEach(t => {
        const myCourses = tutorCourses.filter(tc => tc.tutorID === t.tutorID);
        const mySlots = availability.filter(a => a.tutorID === t.tutorID);
        if (course && !myCourses.some(tc => tc.courseID === course)) return;
        if (day && !mySlots.some(a => a.day === day)) return;
        rows += `<tr><td>${t.fName} ${t.lName}</td><td>${t.major}</td><td>${t.gpa}</td>
            <td>${myCourses.map(tc => tc.courseID + " (" + tc.grade + ")").join("<br>") || "-"}</td>
            <td>${mySlots.map(a => a.day + " " + hhmm(a.startTime) + "-" + hhmm(a.endTime)).join("<br>") || "-"}</td>
            <td>${averageRating(t.tutorID)}</td></tr>`;
    });
    $("tutorTable").innerHTML = rows || "<tr><td colspan='6'>No tutor matches these filters.</td></tr>";
}

async function start() {
    await loadData();
    fillFilters();
}
start();