// login.js - sign in with a role and an ID (the schema has no passwords)

const roles = {
    student:     { path: "/students",     idField: "studentID" },
    tutor:       { path: "/tutors",       idField: "tutorID" },
    coordinator: { path: "/coordinators", idField: "coordinatorID" }
};

function fullName(person) {
    return person.cFName ? person.cFName + " " + person.cLName : person.fName + " " + person.lName;
}

$("loginForm").addEventListener("submit", async function (e) {
    e.preventDefault();
    const roleName = $("role").value;
    const id = $("userId").value;
    try {
        const person = await getJSON(roles[roleName].path + "/" + id);
        if (!person) {
            $("errorMsg").textContent = "No " + roleName + " found with ID " + id + ".";
            return;
        }
        localStorage.setItem("role", roleName);
        localStorage.setItem("userId", id);
        localStorage.setItem("userName", fullName(person));
        window.location.href = roleName + ".html";
    } catch (err) {
        $("errorMsg").textContent = "Cannot connect to the Spring Boot server on port 8081.";
    }
});

//showDemoIds();
