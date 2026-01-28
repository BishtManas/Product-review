// DOM Elements
const loginContainer = document.getElementById('loginContainer');
const registerContainer = document.getElementById('registerContainer');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const loginAlert = document.getElementById('loginAlert');
const registerAlert = document.getElementById('registerAlert');
const loginBtn = document.getElementById('loginBtn');
const registerBtn = document.getElementById('registerBtn');
const showRegisterLink = document.getElementById('showRegister');
const showLoginLink = document.getElementById('showLogin');

function showAlert(element, message, type='error'){
    element.textContent = message;
    element.className = `alert ${type}`;
    element.style.display = 'block';
    setTimeout(()=> element.style.display='none', 5000);
}

// Toggle forms
showRegisterLink.addEventListener('click', e=>{
    e.preventDefault();
    loginContainer.style.display='none';
    registerContainer.style.display='block';
    loginForm.reset();
});
showLoginLink.addEventListener('click', e=>{
    e.preventDefault();
    registerContainer.style.display='none';
    loginContainer.style.display='block';
    registerForm.reset();
});

// ----- REGISTER -----
registerForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const full_name = document.getElementById("registerName").value.trim();
  const email = document.getElementById("registerEmail").value.trim();
  const password = document.getElementById("registerPassword").value;
  const confirm = document.getElementById("registerConfirmPassword").value;

  if (!full_name || !email || !password || !confirm) {
    return showAlert(registerAlert, "Fill all fields!");
  }

  if (password !== confirm) {
    return showAlert(registerAlert, "Passwords do not match!");
  }

  if (password.length < 6) {
    return showAlert(registerAlert, "Password must be at least 6 characters");
  }

  try {
    const res = await AuthAPI.register(email, password, full_name);

    if (!res.success || !res.data.success) {
      return showAlert(registerAlert, res.data.message || "Registration failed");
    }

    // for auto log in 

    const { user, access_token } = res.data.data;

    localStorage.setItem("user", JSON.stringify(user));
    localStorage.setItem("access_token", access_token);

    showAlert(registerAlert, "Account created! Logging you in...", "success");

    // Redirect
    setTimeout(() => {
      window.location.href = "home.html";
    }, 1000);

  } catch (err) {
    console.error(err);
    showAlert(registerAlert, "Server error. Try again.");
  }
});

// ----- LOGIN -----
loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value;

  if (!email || !password) {
    return showAlert(loginAlert, "Fill all fields!");
  }

  try {
    const res = await AuthAPI.login(email, password);

    if (!res.success || !res.data.success) {
      return showAlert(loginAlert, res.data.message || "Check Email OR Password");
    }

    const { user, access_token } = res.data.data;

    // SAVE REAL AUTH DATA
    localStorage.setItem("access_token", access_token);
    localStorage.setItem("user", JSON.stringify(user));

    showAlert(loginAlert, "Login successful! Redirecting...", "success");

    setTimeout(() => {
      window.location.href = "home.html";
    }, 1000);

  } catch (err) {
    console.error(err);
    showAlert(loginAlert, "Server error. Try again.");
  }
});


// window.addEventListener("DOMContentLoaded", () => {
//   const user = localStorage.getItem("user");
//   if (user) {
//     window.location.href = "/Frontend/pages_future/dashboard.html";
//   }
// });