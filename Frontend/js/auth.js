/**
 * Authentication UI Logic
 */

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

/**
 * Show/Hide Alert Messages
 */
function showAlert(element, message, type = 'error') {
    element.textContent = message;
    element.className = `alert ${type}`;
    element.style.display = 'block';
    
    // Auto hide after 5 seconds
    setTimeout(() => {
        element.style.display = 'none';
    }, 5000);
}

/**
 * Toggle between login and register forms
 */
showRegisterLink.addEventListener('click', (e) => {
    e.preventDefault();
    loginContainer.style.display = 'none';
    registerContainer.style.display = 'block';
    loginAlert.style.display = 'none';
    loginForm.reset();
});

showLoginLink.addEventListener('click', (e) => {
    e.preventDefault();
    registerContainer.style.display = 'none';
    loginContainer.style.display = 'block';
    registerAlert.style.display = 'none';
    registerForm.reset();
});

/**
 * Handle Login Form Submit
 */
loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Get form data
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    
    // Validate
    if (!email || !password) {
        showAlert(loginAlert, 'Please fill in all fields', 'error');
        return;
    }
    
    // Disable button and show loading
    loginBtn.disabled = true;
    loginBtn.innerHTML = '<span class="spinner"></span> Signing in...';
    
    try {
        // Make API call
        const response = await AuthAPI.login(email, password);
        
        if (response.success && response.data.success) {
            // Store token and user data
            Storage.setToken(response.data.data.access_token);
            Storage.setUser(response.data.data.user);
            
            // Show success message
            showAlert(loginAlert, 'Login successful! Redirecting...', 'success');
            
            // Redirect to dashboard (we'll create this later)
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1500);
        } else {
            showAlert(loginAlert, response.data.message || 'Login failed', 'error');
        }
    } catch (error) {
        showAlert(loginAlert, 'An error occurred. Please try again.', 'error');
    } finally {
        // Re-enable button
        loginBtn.disabled = false;
        loginBtn.textContent = 'Sign In';
    }
});

/**
 * Handle Register Form Submit
 */
registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Get form data
    const full_name = document.getElementById('registerName').value.trim();
    const email = document.getElementById('registerEmail').value.trim();
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('registerConfirmPassword').value;
    
    // Validate
    if (!full_name || !email || !password || !confirmPassword) {
        showAlert(registerAlert, 'Please fill in all fields', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showAlert(registerAlert, 'Passwords do not match', 'error');
        return;
    }
    
    if (password.length < 6) {
        showAlert(registerAlert, 'Password must be at least 6 characters', 'error');
        return;
    }
    
    // Disable button and show loading
    registerBtn.disabled = true;
    registerBtn.innerHTML = '<span class="spinner"></span> Creating account...';
    
    try {
        // Make API call
        const response = await AuthAPI.register(email, password, full_name);
        console.log(response)
        if (response.success && response.data[0].success) {
            console.log("====inside if")
            // Store token and user data
            Storage.setToken(response.data[0].data.access_token);
            Storage.setUser(response.data[0].data.user);
            
            // Show success message
            showAlert(registerAlert, 'Registration successful! Redirecting...', 'success');
            
            // Redirect to dashboard
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 15000);
        } else {
            showAlert(registerAlert, response.data.message || 'Registration failed', 'error');
        }
    } catch (error) {
        showAlert(registerAlert, 'An error occurred. Please try again.', 'error');
    } finally {
        // Re-enable button
        registerBtn.disabled = false;
        registerBtn.textContent = 'Create Account';
    }
});

/**
 * Check if user is already logged in
 */
window.addEventListener('DOMContentLoaded', () => {
    const token = Storage.getToken();
    const user = Storage.getUser();
    
    if (token && user) {
        // User is logged in, redirect to dashboard
        window.location.href = 'dashboard.html';
    }
});