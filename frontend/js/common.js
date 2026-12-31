// common.js - shared code used by every page

const API_BASE = "http://localhost:8081/api";
const FILE_BASE = "http://localhost:8081";   // uploaded files are served at /files/...
const SESSION_PRICE = 30;                     // every session costs $30 (no price column in the schema)

// ---------- calling the backend ----------
async function api(path, options = {}) {
    const res = await fetch(API_BASE + path, options);
    if (!res.ok) throw new Error("Request failed: " + path);
    const text = await res.text();
    return text ? JSON.parse(text) : null;
}
function getJSON(path) {
    return api(path);
}
function sendJSON(method, path, body) {
    return api(path, { method: method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
}
function del(path) {
    return api(path, { method: "DELETE" });
}

// ---------- signed-in user (saved by login.js) ----------
const user = {
    role: localStorage.getItem("role"),
    id: Number(localStorage.getItem("userId")),
    name: localStorage.getItem("userName")
};
function requireRole(role) {
    if (user.role !== role) window.location.href = "index.html";
    document.getElementById("userName").textContent = user.name + " (ID " + user.id + ")";
}
function logout() {
    localStorage.clear();
    window.location.href = "index.html";
}

// ---------- small helpers ----------
function $(id) {
    return document.getElementById(id);
}
function today() {
    return new Date().toISOString().slice(0, 10);
}

function now() {
    const d = new Date();
    const date = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    const time = `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}:00`;
    return date + " " + time; // e.g. "2026-12-05 22:28:00"
}


function hhmm(time) {
    return String(time).slice(0, 5);
}
function overlaps(start1, end1, start2, end2) {
    return start1 < end2 && start2 < end1;
}
function nextId(rows, key) {
    let max = 0;
    rows.forEach(r => { if (r[key] > max) max = r[key]; });
    return max + 1;
}
function money(n) {
    return "$" + Number(n).toFixed(2);
}
function dayName(date) {
    return new Date(date + "T00:00:00").toLocaleDateString("en", { weekday: "long" });
}
function fileLink(f) {
    return `<a href="${FILE_BASE}${f.fileURL}" target="_blank">${f.fileName}</a>`;
}
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

// ---------- tabs: show one section at a time ----------
function showTab(id) {
    document.querySelectorAll(".tab").forEach(t => t.classList.toggle("active", t.dataset.tab === id));
    document.querySelectorAll(".panel").forEach(p => p.classList.toggle("active", p.id === id));
}
