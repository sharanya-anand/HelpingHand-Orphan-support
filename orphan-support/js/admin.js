/* ============================================
   admin.js - Admin Dashboard
   - Add needs (free text item) + events
   - View needs/donations/events, reply to chats
   ============================================ */

const currentUser = JSON.parse(localStorage.getItem("currentUser"));
if (!currentUser || currentUser.role !== "admin") {
  alert("Please login as Admin first.");
  window.location.href = "login.html";
}
document.getElementById("adminName").textContent = "Admin: " + currentUser.name;

document.getElementById("logoutBtn").addEventListener("click", function (e) {
  e.preventDefault();
  localStorage.removeItem("currentUser");
  window.location.href = "index.html";
});

/* ---------- Add Need ---------- */
document.getElementById("needForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const needs = JSON.parse(localStorage.getItem("needs")) || [];
  needs.push({
    id: Date.now(),
    ngo: document.getElementById("ngoName").value.trim(),
    location: document.getElementById("location").value.trim(),
    item: document.getElementById("item").value.trim(),
    quantity: parseInt(document.getElementById("quantity").value)
  });
  localStorage.setItem("needs", JSON.stringify(needs));
  this.reset();
  renderNeeds();
  alert("Need added successfully!");
});

/* ---------- Add Event ---------- */
document.getElementById("eventForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const events = JSON.parse(localStorage.getItem("events")) || [];
  events.push({
    id: Date.now(),
    type: document.getElementById("evType").value,
    title: document.getElementById("evTitle").value.trim(),
    ngo: document.getElementById("evNgo").value.trim(),
    location: document.getElementById("evLocation").value.trim(),
    date: document.getElementById("evDate").value,
    note: document.getElementById("evNote").value.trim()
  });
  localStorage.setItem("events", JSON.stringify(events));
  this.reset();
  renderEvents();
  alert("Event added successfully!");
});

/* ---------- Render Needs Table ---------- */
function renderNeeds() {
  const needs = JSON.parse(localStorage.getItem("needs")) || [];
  const tbody = document.getElementById("needsTable");
  tbody.innerHTML = "";
  needs.forEach(n => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${n.ngo}</td>
      <td>${n.location}</td>
      <td>${n.item}</td>
      <td>${n.quantity}</td>
      <td><button data-id="${n.id}" class="del-need">Delete</button></td>
    `;
    tbody.appendChild(tr);
  });

  tbody.querySelectorAll(".del-need").forEach(btn => {
    btn.addEventListener("click", () => {
      let needs = JSON.parse(localStorage.getItem("needs")) || [];
      needs = needs.filter(n => n.id !== parseInt(btn.dataset.id));
      localStorage.setItem("needs", JSON.stringify(needs));
      renderNeeds();
    });
  });
}

/* ---------- Render Events Table ---------- */
function renderEvents() {
  const events = JSON.parse(localStorage.getItem("events")) || [];
  const tbody = document.getElementById("eventsTable");
  tbody.innerHTML = "";
  if (events.length === 0) {
    tbody.innerHTML = "<tr><td colspan='7' style='text-align:center;color:#888'>No events yet</td></tr>";
    return;
  }
  events.forEach(ev => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${ev.type}</td>
      <td>${ev.title}</td>
      <td>${ev.ngo}</td>
      <td>${ev.location}</td>
      <td>${ev.date}</td>
      <td>${ev.note || "-"}</td>
      <td><button class="del-event" data-id="${ev.id}">Delete</button></td>
    `;
    tbody.appendChild(tr);
  });

  tbody.querySelectorAll(".del-event").forEach(btn => {
    btn.addEventListener("click", () => {
      let events = JSON.parse(localStorage.getItem("events")) || [];
      events = events.filter(ev => ev.id !== parseInt(btn.dataset.id));
      localStorage.setItem("events", JSON.stringify(events));
      renderEvents();
    });
  });
}

/* ---------- Render Donations Table ---------- */
function renderDonations() {
  const donations = JSON.parse(localStorage.getItem("donations")) || [];
  const tbody = document.getElementById("donationsTable");
  tbody.innerHTML = "";
  donations.forEach(d => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${d.donor}</td>
      <td>${d.item}</td>
      <td>${d.quantity}</td>
      <td>${d.ngo}</td>
      <td>${d.status}</td>
      <td>
        ${d.status === "Pending"
          ? `<button class="approve approve-don" data-id="${d.id}">Approve</button>` : ""}
        <button class="del-don" data-id="${d.id}">Delete</button>
      </td>
    `;
    tbody.appendChild(tr);
  });

  tbody.querySelectorAll(".approve-don").forEach(btn => {
    btn.addEventListener("click", () => {
      const donations = JSON.parse(localStorage.getItem("donations")) || [];
      const idx = donations.findIndex(d => d.id === parseInt(btn.dataset.id));
      if (idx > -1) donations[idx].status = "Approved";
      localStorage.setItem("donations", JSON.stringify(donations));
      renderDonations();
    });
  });

  tbody.querySelectorAll(".del-don").forEach(btn => {
    btn.addEventListener("click", () => {
      let donations = JSON.parse(localStorage.getItem("donations")) || [];
      donations = donations.filter(d => d.id !== parseInt(btn.dataset.id));
      localStorage.setItem("donations", JSON.stringify(donations));
      renderDonations();
    });
  });
}

/* ---------- Render Chats Table ---------- */
function renderChats() {
  const chats = JSON.parse(localStorage.getItem("chats")) || {};
  const tbody = document.getElementById("chatsTable");
  tbody.innerHTML = "";
  const keys = Object.keys(chats);
  if (keys.length === 0) {
    tbody.innerHTML = "<tr><td colspan='3' style='text-align:center;color:#888'>No chats yet</td></tr>";
    return;
  }
  keys.forEach(k => {
    const arr  = chats[k];
    const last = arr[arr.length - 1];
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${k.split("_need_")[0]}</td>
      <td>${last ? last.text : "(no messages)"}</td>
      <td><button class="approve open-chat" data-key="${k}">Reply</button></td>
    `;
    tbody.appendChild(tr);
  });

  tbody.querySelectorAll(".open-chat").forEach(btn => {
    btn.addEventListener("click", () => openAdminChat(btn.dataset.key));
  });
}

/* ---------- Admin Chat Modal ---------- */
const modal       = document.getElementById("chatModal");
const chatTitle   = document.getElementById("chatTitle");
const chatMessages= document.getElementById("chatMessages");
const chatInput   = document.getElementById("chatInput");
const sendBtn     = document.getElementById("sendBtn");
const closeChat   = document.getElementById("closeChat");
let activeKey = null;

function openAdminChat(key) {
  activeKey = key;
  chatTitle.textContent = "Chat with " + key.split("_need_")[0];
  modal.classList.add("active");
  loadMessages();
}

function loadMessages() {
  const chats = JSON.parse(localStorage.getItem("chats")) || {};
  const msgs  = chats[activeKey] || [];
  chatMessages.innerHTML = "";
  msgs.forEach(m => {
    const div = document.createElement("div");
    div.className = "msg " + (m.from === "admin" ? "user" : "admin");
    div.textContent = m.text;
    chatMessages.appendChild(div);
  });
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function sendMessage() {
  const text = chatInput.value.trim();
  if (!text || !activeKey) return;
  const chats = JSON.parse(localStorage.getItem("chats")) || {};
  if (!chats[activeKey]) chats[activeKey] = [];
  chats[activeKey].push({ from: "admin", text: text, time: Date.now() });
  localStorage.setItem("chats", JSON.stringify(chats));
  chatInput.value = "";
  loadMessages();
  renderChats();
}

sendBtn.addEventListener("click", sendMessage);
chatInput.addEventListener("keypress", e => { if (e.key === "Enter") sendMessage(); });
closeChat.addEventListener("click", () => modal.classList.remove("active"));

// Initial render
renderNeeds();
renderEvents();
renderDonations();
renderChats();
