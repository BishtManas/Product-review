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
registerForm.addEventListener('submit', e=>{
    e.preventDefault();
    const name = document.getElementById('registerName').value.trim();
    const email = document.getElementById('registerEmail').value.trim();
    const password = document.getElementById('registerPassword').value;
    const confirm = document.getElementById('registerConfirmPassword').value;

    if(!name||!email||!password||!confirm) return showAlert(registerAlert,'Fill all fields!');
    if(password!==confirm) return showAlert(registerAlert,'Passwords do not match!');
    if(password.length<6) return showAlert(registerAlert,'Password must be 6+ chars');

    // Get stored users
    let users = JSON.parse(localStorage.getItem('flipzonUsers') || '[]');

    // Check if email exists
    if(users.find(u=>u.email===email)) return showAlert(registerAlert,'Email already registered!');

    // Save user
    users.push({name,email,password});
    localStorage.setItem('flipzonUsers', JSON.stringify(users));
    showAlert(registerAlert,'Registration successful! Logging in...', 'success');

    setTimeout(()=>{
        registerContainer.style.display='none';
        loginContainer.style.display='block';
        registerForm.reset();
    },1500);
});

// ----- LOGIN -----
loginForm.addEventListener('submit', e=>{
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;

    if(!email||!password) return showAlert(loginAlert,'Fill all fields!');

    let users = JSON.parse(localStorage.getItem('flipzonUsers') || '[]');
    const user = users.find(u=>u.email===email);

    if(!user) {
        showAlert(loginAlert,'You don’t have an account! Please sign up.');
        setTimeout(()=>{
            loginContainer.style.display='none';
            registerContainer.style.display='block';
        },2000);
        return;
    }

    if(user.password !== password){
        return showAlert(loginAlert,'Incorrect password!');
    }

    // Successful login
    localStorage.setItem('flipzonUser', JSON.stringify(user));
    showAlert(loginAlert,'Login successful! Redirecting...', 'success');

    setTimeout(()=>{
        window.location.href='/Frontend/pages_future/dashboard.html'; // replace with your dashboard
    },1500);
});

// Auto redirect if already logged in
window.addEventListener('DOMContentLoaded', ()=>{
    if(localStorage.getItem('flipzonUser')){
        window.location.href='/Frontend/pages_future/dashboard.html';
    }
});
