/* ============================================
   my-donations.js - User donation history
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
  const all  = JSON.parse(localStorage.getItem("donations")) || [];
  const mine = all.filter(d => d.donorEmail === currentUser.email);
  const tbody   = document.getElementById("myDonationsTable");
  const wrap    = document.getElementById("myDonationsWrap");
  const empty   = document.getElementById("emptyMsg");

  if (mine.length === 0) {
    wrap.style.display  = "none";
    empty.style.display = "block";
    return;
  }
  wrap.style.display  = "block";
  empty.style.display = "none";

  tbody.innerHTML = "";
  mine.forEach((d, i) => {
    const date = new Date(d.id).toLocaleDateString();
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${i + 1}</td>
      <td>${d.ngo}</td>
      <td>${d.item}</td>
      <td>${d.quantity}</td>
      <td><span class="status status-${d.status.toLowerCase()}">${d.status}</span></td>
      <td>${date}</td>
    `;
    tbody.appendChild(tr);
  });
}

render();
