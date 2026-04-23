/* ============================================
   user.js - User Dashboard
   - Show needs cards
   - Donate + Chat with Admin (localStorage simulated)
   ============================================ */

// Check login
const currentUser = JSON.parse(localStorage.getItem("currentUser"));
if (!currentUser || currentUser.role !== "user") {
  alert("Please login as User first.");
  window.location.href = "login.html";
}
document.getElementById("userName").textContent = "Hello, " + currentUser.name;

// Logout
document.getElementById("logoutBtn").addEventListener("click", function (e) {
  e.preventDefault();
  localStorage.removeItem("currentUser");
  window.location.href = "index.html";
});

// Render needs as cards
function renderNeeds() {
  const needs = JSON.parse(localStorage.getItem("needs")) || [];
  const container = document.getElementById("needsContainer");
  container.innerHTML = "";

  if (needs.length === 0) {
    container.innerHTML = "<p style='text-align:center;color:#777'>No needs posted yet.</p>";
    return;
  }

  needs.forEach(need => {
    const card = document.createElement("div");
    card.className = "need-card";
    card.innerHTML = `
      <h3>${need.ngo}</h3>
      <p class="info"><strong>📍 Location:</strong> ${need.location}</p>
      <p class="info"><strong>🎁 Item:</strong> ${need.item}</p>
      <p class="info"><strong>🔢 Quantity:</strong> ${need.quantity}</p>
      <button class="btn btn-green" data-id="${need.id}">Donate</button>
    `;
    container.appendChild(card);
  });

  // Attach donate handlers
  container.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", () => openChat(parseInt(btn.dataset.id)));
  });
}

renderNeeds();

/* ---------- Chat Feature ---------- */
const modal       = document.getElementById("chatModal");
const chatTitle   = document.getElementById("chatTitle");
const chatMessages= document.getElementById("chatMessages");
const chatInput   = document.getElementById("chatInput");
const sendBtn     = document.getElementById("sendBtn");
const closeChat   = document.getElementById("closeChat");

let activeNeedId = null;

function chatKey() {
  // unique chat key: per user + per need
  return currentUser.email + "_need_" + activeNeedId;
}

function openChat(needId) {
  const need = (JSON.parse(localStorage.getItem("needs")) || []).find(n => n.id === needId);
  if (!need) return;

  activeNeedId = needId;
  chatTitle.textContent = "Donate to " + need.ngo;

  // record a donation entry (status pending)
  const donations = JSON.parse(localStorage.getItem("donations")) || [];
  donations.push({
    id: Date.now(),
    donor: currentUser.name,
    donorEmail: currentUser.email,
    item: need.item,
    quantity: 1,
    ngo: need.ngo,
    status: "Pending",
    needId: needId
  });
  localStorage.setItem("donations", JSON.stringify(donations));

  modal.classList.add("active");
  loadMessages();
}

function loadMessages() {
  const chats = JSON.parse(localStorage.getItem("chats")) || {};
  const msgs  = chats[chatKey()] || [];
  chatMessages.innerHTML = "";

  if (msgs.length === 0) {
    // First system greeting
    const greet = document.createElement("div");
    greet.className = "msg admin";
    greet.textContent = "Hello! Thank you for donating. Please tell us what you can give.";
    chatMessages.appendChild(greet);
  }

  msgs.forEach(m => {
    const div = document.createElement("div");
    div.className = "msg " + m.from;
    div.textContent = m.text;
    chatMessages.appendChild(div);
  });
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function sendMessage() {
  const text = chatInput.value.trim();
  if (!text) return;

  const chats = JSON.parse(localStorage.getItem("chats")) || {};
  const key   = chatKey();
  if (!chats[key]) chats[key] = [];

  chats[key].push({ from: "user", text: text, time: Date.now() });
  localStorage.setItem("chats", JSON.stringify(chats));
  chatInput.value = "";
  loadMessages();
}

sendBtn.addEventListener("click", sendMessage);
chatInput.addEventListener("keypress", e => {
  if (e.key === "Enter") sendMessage();
});
closeChat.addEventListener("click", () => modal.classList.remove("active"));
