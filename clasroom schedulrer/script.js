function login() {
  document.getElementById("loginPage").classList.add("hidden");
  document.getElementById("dashboardPage").classList.remove("hidden");
}

function generateTimetable() {
  const data = [
    { day: "Monday", slot: "9-10 AM", subject: "Math", faculty: "Dr. Rao", room: "101" },
    { day: "Monday", slot: "10-11 AM", subject: "Physics", faculty: "Dr. Mehta", room: "102" },
    { day: "Tuesday", slot: "9-10 AM", subject: "Chemistry", faculty: "Dr. Singh", room: "201" },
    { day: "Wednesday", slot: "11-12 PM", subject: "CS", faculty: "Prof. Sharma", room: "Lab-1" }
  ];

  const tbody = document.querySelector("#timetable tbody");
  tbody.innerHTML = "";

  data.forEach(row => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${row.day}</td>
      <td>${row.slot}</td>
      <td>${row.subject}</td>
      <td>${row.faculty}</td>
      <td>${row.room}</td>
    `;
    tbody.appendChild(tr);
  });

  showNotification();
}

function showNotification() {
  const note = document.getElementById("notification");
  note.classList.add("show");
  setTimeout(() => {
    note.classList.remove("show");
  }, 3000);
}
