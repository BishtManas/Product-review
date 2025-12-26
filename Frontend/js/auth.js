/**
 * Authentication Login Logic
 */

document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value.trim();

    if (email === "" || password === "") return;

    const user = {
        name: email.split("@")[0],
        email: email
    };

    localStorage.setItem("flipzonUser", JSON.stringify(user));

    // hard redirect (important)
    window.location.replace("/Frontend/pages_future/dashboard.html");
});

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
    
    console.log('Login attempt:', { email });
    
    // Validate
    if (!email || !password) {
        showAlert(loginAlert, 'Please fill in all fields', 'error');
        return;
    }
    
    // Disable button and show loading
    loginBtn.disabled = true;
    loginBtn.innerHTML = '<span class="spinner"></span> Signing in...';
    
    try {
        console.log('Calling API...');
        
        // Make API call
        const response = await AuthAPI.login(email, password);
        
        console.log('Full API Response:', response);
        
        // Check the correct response structure
        if (response.status===200) {
            console.log('Login successful!');
            
            const { user, access_token } = response.data[0].data;
            
            console.log('Token:', access_token.substring(0, 30) + '...');
            console.log('User:', user);
            
            // Store token and user data
            Storage.setToken(access_token);
            Storage.setUser(user);
            
            console.log('Stored in localStorage');
            
            // Show success message
            showAlert(loginAlert, 'Login successful! Redirecting...', 'success');
            
            // Redirect to dashboard
            console.log('Redirecting to dashboard...');
            setTimeout(() => {
                window.location.href = 'home.html';
            }, 1500);
        } else {
            console.error('Login failed:', response.data);
            showAlert(loginAlert, response.data?.message || 'Login failed', 'error');
        }
    } catch (error) {
        console.error('Exception:', error);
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
    const response = await AuthAPI.register(email, password, full_name);
    console.log('Register Response:', response);

    // Use correct condition
    if (response.success === true || response.status === 200) {
        
        const { access_token, user } = response.data[0].data;

        Storage.setToken(access_token);
        Storage.setUser(user);

        showAlert(registerAlert, 'Registration successful! Redirecting...', 'success');

        setTimeout(() => {
            window.location.href = 'home.html';
        }, 1500);

    } else {
        showAlert(registerAlert, response.data?.message || 'Registration failed', 'error');
    }

} catch (error) {
    console.error('Registration error:', error);
    showAlert(registerAlert, 'An error occurred. Please try again.', 'error');
} finally {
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
    
    console.log('Checking auth state...');
    console.log('   Token:', token ? token.substring(0, 30) + '...' : 'null');
    console.log('   User:', user);
    
    if (token && user) {
        // User is logged in, redirect to dashboard
        console.log('User already logged in, redirecting to dashboard...');
        window.location.href = 'dashboard.html';
    } else {
        console.log('No user logged in');
    }
});