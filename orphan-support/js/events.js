/* ============================================
   events.js - Events page (festivals & birthdays)
   ============================================ */
const currentUser = JSON.parse(localStorage.getItem("currentUser"));
if (!currentUser || currentUser.role !== "user") {
  alert("Please login as User first.");
  window.location.href = "login.html";
}
document.getElementById("userName").textContent = "Hi, " + currentUser.name;

document.getElementById("logoutBtn").addEventListener("click", function (e) {
  e.preventDefault();
  localStorage.removeItem("currentUser");
  window.location.href = "index.html";
});

function render() {
  const events = JSON.parse(localStorage.getItem("events")) || [];
  const container = document.getElementById("eventsContainer");
  container.innerHTML = "";

  if (events.length === 0) {
    container.innerHTML = "<p style='text-align:center;color:#777'>No events posted yet.</p>";
    return;
  }

  events.forEach(ev => {
    const card = document.createElement("div");
    card.className = "need-card event-card";
    const icon = ev.type === "Birthday" ? "🎂" : (ev.type === "Festival" ? "🎉" : "✨");
    card.innerHTML = `
      <span class="event-tag tag-${ev.type.toLowerCase()}">${icon} ${ev.type}</span>
      <h3>${ev.title}</h3>
      <p class="info"><strong>🏠 NGO:</strong> ${ev.ngo}</p>
      <p class="info"><strong>📍 Location:</strong> ${ev.location}</p>
      <p class="info"><strong>📅 Date:</strong> ${ev.date}</p>
      <p class="info"><strong>📝 Note:</strong> ${ev.note || "-"}</p>
      <button class="btn btn-green" data-id="${ev.id}">Donate for Event</button>
    `;
    container.appendChild(card);
  });

  container.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", () => {
      const ev = events.find(e => e.id === parseInt(btn.dataset.id));
      if (!ev) return;
      const donations = JSON.parse(localStorage.getItem("donations")) || [];
      donations.push({
        id: Date.now(),
        donor: currentUser.name,
        donorEmail: currentUser.email,
        item: ev.title + " (" + ev.type + ")",
        quantity: 1,
        ngo: ev.ngo,
        status: "Pending",
        eventId: ev.id
      });
      localStorage.setItem("donations", JSON.stringify(donations));
      alert("Thank you! Your contribution to " + ev.title + " has been recorded.");
    });
  });
}

render();
