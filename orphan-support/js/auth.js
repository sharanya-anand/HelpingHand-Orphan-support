/* ============================================
   auth.js - Login & Register
   ============================================ */

// REGISTER
const regForm = document.getElementById("registerForm");
if (regForm) {
  regForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const name     = document.getElementById("name").value.trim();
    const email    = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const role     = document.getElementById("role").value;

    const users = JSON.parse(localStorage.getItem("users")) || [];

    // Check duplicate email
    if (users.some(u => u.email === email)) {
      alert("Email already registered. Please login.");
      return;
    }

    users.push({ name, email, password, role });
    localStorage.setItem("users", JSON.stringify(users));
    alert("Registration successful! Please login.");
    window.location.href = "login.html";
  });
}

// LOGIN
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const email    = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const role     = document.getElementById("role").value;

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user  = users.find(u => u.email === email && u.password === password && u.role === role);

    if (!user) {
      alert("Invalid credentials or role.");
      return;
    }

    localStorage.setItem("currentUser", JSON.stringify(user));

    // Redirect based on role
    if (role === "admin") {
      window.location.href = "admin.html";
    } else {
      window.location.href = "user.html";
    }
  });
}
