"use strict";

/* Data */
const TEACHERS = [
  "Dr. Sharma", "Prof. Mehta", "Ms. Kapoor", "Mr. Verma", "Dr. Iyer",
  "Prof. Khan", "Mr. Banerjee", "Ms. Reddy", "Dr. Nair", "Prof. Singh"
];
const SUBJECTS = ["DBMS", "DSA", "OS", "Networks", "Maths", "Physics", "Chemistry", "Elective A", "Elective B", "Lab"];

/* Helpers */
const $ = (id) => document.getElementById(id);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

function show(el) { el.classList.remove("hidden"); el.classList.add("active"); }
function hide(el) { el.classList.remove("active"); el.classList.add("hidden"); }

/* Login / Logout */
function handleLogin() {
  const name = $("fullname").value.trim();
  const u = $("username").value.trim();
  const p = $("password").value.trim();

  if (!name || !u || !p) {
    alert("Please fill all fields.");
    return;
  }

  $("welcomeTitle").innerText = `:) Welcome, ${name}!`;
  hide($("loginPage"));
  setTimeout(() => { show($("dashboardPage")); }, 350);
}
function handleLogout() {
  $("fullname").value = "";
  $("username").value = "";
  $("password").value = "";
  hide($("dashboardPage"));
  setTimeout(() => { show($("loginPage")); }, 200);
}

/* Timetable */
function generateTimetable() {
  const daysCount = parseInt($("daysSelect").value, 10) || 5;
  const periods = parseInt($("periodsSelect").value, 10) || 6;

  const days = daysCount === 6
    ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
    : ["Mon", "Tue", "Wed", "Thu", "Fri"];

  let html = "<table><thead><tr><th>Day</th>";
  for (let p = 1; p <= periods; p++) html += `<th>Period ${p}</th>`;
  html += "</tr></thead><tbody>";

  for (const day of days) {
    html += `<tr><th>${day}</th>`;
    for (let p = 1; p <= periods; p++) {
      const subj = pick(SUBJECTS);
      const teacher = pick(TEACHERS);
      html += `<td>${subj}<span class="small">${teacher}</span></td>`;
    }
    html += "</tr>";
  }
  html += "</tbody></table>";

  const wrap = $("timetable");
  wrap.innerHTML = html;
  wrap.classList.remove("hidden");
}

/* Notes */
function saveNotes() {
  const text = $("notesBox").value;
  localStorage.setItem("timetableNotes", text);
  const msg = $("savedMsg");
  msg.classList.remove("hidden");
  setTimeout(() => msg.classList.add("hidden"), 1800);
}
function loadNotes() {
  const saved = localStorage.getItem("timetableNotes");
  if (saved != null) $("notesBox").value = saved;
}

/* Init */
document.addEventListener("DOMContentLoaded", () => {
  $("loginBtn").addEventListener("click", handleLogin);
  $("logoutBtn").addEventListener("click", handleLogout);
  $("genBtn").addEventListener("click", generateTimetable);
  $("saveNotesBtn").addEventListener("click", saveNotes);
  loadNotes();
});
