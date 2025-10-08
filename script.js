// LOGIN FORM VALIDATION
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value.trim();

    if (!email || !password) {
      alert("⚠️ Please fill in all fields.");
      return;
    }

    if (!email.includes("@")) {
      alert("❌ Please enter a valid email address.");
      return;
    }

    alert(`✅ Login Successful!\nEmail: ${email}`);
    loginForm.reset();
  });
}

// REGISTER FORM VALIDATION
const registerForm = document.getElementById("registerForm");
if (registerForm) {
  registerForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const confirmPassword = document
      .getElementById("confirmPassword")
      .value.trim();

    if (!name || !email || !password || !confirmPassword) {
      alert("⚠️ Please fill in all fields.");
      return;
    }

    if (password !== confirmPassword) {
      alert("❌ Passwords do not match.");
      return;
    }

    if (!email.includes("@")) {
      alert("⚠️ Enter a valid email address.");
      return;
    }

    alert(`✅ Account Created Successfully!\nWelcome, ${name}!`);
    registerForm.reset();
  });
}
