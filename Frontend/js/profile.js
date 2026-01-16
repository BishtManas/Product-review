window.addEventListener("DOMContentLoaded", () => {
  checkAuth()
  loadUserProfile()
  setupEventListeners()
})

function checkAuth() {
    const token = Storage.getToken();
    const user = Storage.getUser();
    
    if (!token || !user) {
        // User not logged in, redirect to login page
        window.location.href = 'index.html';
        return;
    }
}

function loadUserProfile() {
  const userStr = localStorage.getItem("user")

  if (!userStr) {
    console.error("No user data found in localStorage")
    return
  }

  let user
  try {
    user = JSON.parse(userStr)
  } catch (e) {
    console.error("Failed to parse user data:", e)
    return
  }

  if (user) {
    console.log("Loading user data:", user)

    const profileUserNameBtn = document.getElementById("profileUserName")
    const dropdownUserName = document.getElementById("dropdownUserName")
    const dropdownUserEmail = document.getElementById("dropdownUserEmail")

    if (profileUserNameBtn) {
      profileUserNameBtn.textContent = user.full_name || user.email || "user"
    }
    if (dropdownUserName) {
      dropdownUserName.textContent = user.full_name || user.email || "User"
    }
    if (dropdownUserEmail) {
      dropdownUserEmail.textContent = user.email || "user@example.com"
    }

    const displayEmail = document.getElementById("displayEmail")
    const displayName = document.getElementById("displayName")
    const displayMemberSince = document.getElementById("displayMemberSince")

    if (displayEmail) {
      displayEmail.textContent = user.email || "user@example.com"
    }
    if (displayName) {
      displayName.textContent = user.full_name || "User Name"
    }

    if (displayMemberSince && user.created_at) {
      try {
        const date = new Date(user.created_at)
        const formatted = date.toLocaleDateString("en-US", {
          month: "long",
          day: "numeric",
          year: "numeric",
        })
        displayMemberSince.textContent = formatted
      } catch (e) {
        console.error("Failed to parse date:", e)
        displayMemberSince.textContent = "N/A"
      }
    }

    const profileEmail = document.getElementById("profileEmail")
    const profileName = document.getElementById("profileName")

    if (profileEmail) {
      profileEmail.value = user.email || ""
    }
    if (profileName) {
      profileName.value = user.full_name || ""
    }
  }
}

function setupEventListeners() {
  // Profile dropdown toggle
  const profileBtn = document.getElementById("profileBtn")
  const profileDropdown = document.getElementById("profileDropdown")

  if (profileBtn && profileDropdown) {
    profileBtn.addEventListener("click", () => {
      profileDropdown.classList.toggle("show")
    })

    // Close dropdown when clicking outside
    document.addEventListener("click", (e) => {
      if (!profileBtn.contains(e.target) && !profileDropdown.contains(e.target)) {
        profileDropdown.classList.remove("show")
      }
    })
  }

  // Logout
  const logoutDropdown = document.getElementById("logoutDropdown")
  if (logoutDropdown) {
    logoutDropdown.addEventListener("click", (e) => {
      e.preventDefault()
      handleLogout()
    })
  }

  // Profile form
  const profileForm = document.getElementById("profileForm")
  if (profileForm) {
    profileForm.addEventListener("submit", handleProfileUpdate)
  }

  // Password form
  const passwordForm = document.getElementById("passwordForm")
  if (passwordForm) {
    passwordForm.addEventListener("submit", handlePasswordChange)
  }

  // Delete account
  const deleteAccountBtn = document.getElementById("deleteAccountBtn")
  if (deleteAccountBtn) {
    deleteAccountBtn.addEventListener("click", showDeleteModal)
  }

  const closeModal = document.getElementById("closeModal")
  if (closeModal) {
    closeModal.addEventListener("click", hideDeleteModal)
  }

  const cancelDelete = document.getElementById("cancelDelete")
  if (cancelDelete) {
    cancelDelete.addEventListener("click", hideDeleteModal)
  }

  const confirmDelete = document.getElementById("confirmDelete")
  if (confirmDelete) {
    confirmDelete.addEventListener("click", handleDeleteAccount)
  }

  const deleteModal = document.getElementById("deleteModal")
  if (deleteModal) {
    deleteModal.addEventListener("click", (e) => {
      if (e.target.id === "deleteModal") {
        hideDeleteModal()
      }
    })
  }

  // Edit/Close buttons for profile view toggle
  const editBtn = document.getElementById("editBtn")
  const closeEditBtn = document.getElementById("closeEditBtn")
  const profileView = document.getElementById("profileView")
  const editView = document.getElementById("editView")

  if (editBtn && profileView && editView) {
    editBtn.addEventListener("click", () => {
      profileView.classList.remove("profile-view-active")
      profileView.classList.add("profile-view-hidden")
      editView.classList.remove("profile-view-hidden")
      editView.classList.add("profile-view-active")
    })
  }

  if (closeEditBtn && profileView && editView) {
    closeEditBtn.addEventListener("click", () => {
      editView.classList.remove("profile-view-active")
      editView.classList.add("profile-view-hidden")
      profileView.classList.remove("profile-view-hidden")
      profileView.classList.add("profile-view-active")
    })
  }
}

function showAlert(elementId, message, type = "error") {
  const alert = document.getElementById(elementId)
  if (alert) {
    alert.textContent = message
    alert.className = `alert ${type}`
    alert.style.display = "block"

    setTimeout(() => {
      alert.style.display = "none"
    }, 5000)
  }
}

function handleLogout() {
  if (confirm("Are you sure you want to logout?")) {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    window.location.href = "home.html"
  }
}

/**
 * Handle profile update
 */
async function handleProfileUpdate(e) {
    e.preventDefault();
    
    const full_name = document.getElementById('profileName').value.trim();
    const btn = document.getElementById('updateProfileBtn');
    
    if (!full_name) {
        showAlert('profileAlert', 'Please enter your name', 'error');
        return;
    }
    
    // Disable button
    btn.disabled = true;
    btn.innerHTML = '<span class="spinner"></span> Updating...';
    
    try {
        const response = await AuthAPI.updateProfile(full_name);
        
        if (response.success && response.data && response.data.success) {
            const updatedUser = response.data.data.user;
            
            // Update stored user
            Storage.setUser(updatedUser);
            
            
            // Update display
            document.getElementById('profileUserName').textContent = updatedUser.full_name;
            
            showAlert('profileAlert', 'Profile updated successfully!', 'success');
        } else {
            showAlert('profileAlert', response.data?.message || 'Update failed', 'error');
        }
    } catch (error) {
        console.error('Profile update error:', error);
        showAlert('profileAlert', 'An error occurred', 'error');
    } finally {
        btn.disabled = false;
        btn.textContent = 'Update Profile';
    }
}

/**
 * Handle password change
 */
async function handlePasswordChange(e) {
    e.preventDefault();
    
    const currentPassword = document.getElementById('currentPassword').value;
    const newPassword = document.getElementById('newPassword').value;
    const confirmPassword = document.getElementById('confirmNewPassword').value;
    const btn = document.getElementById('changePasswordBtn');
    
    // Validate
    if (!currentPassword || !newPassword || !confirmPassword) {
        showAlert('passwordAlert', 'Please fill in all fields', 'error');
        return;
    }
    
    if (newPassword.length < 6) {
        showAlert('passwordAlert', 'New password must be at least 6 characters', 'error');
        return;
    }
    
    if (newPassword !== confirmPassword) {
        showAlert('passwordAlert', 'New passwords do not match', 'error');
        return;
    }
    
    if (currentPassword === newPassword) {
        showAlert('passwordAlert', 'New password must be different from current password', 'error');
        return;
    }
    
    // Disable button
    btn.disabled = true;
    btn.innerHTML = '<span class="spinner"></span> Changing...';
    
    try {
        const response = await AuthAPI.changePassword(currentPassword, newPassword);
        
        if (response.success) {

            showAlert('passwordAlert', 'Password changed successfully!', 'success');
            
            // Clear form
            document.getElementById('passwordForm').reset();
        } else {
            showAlert('passwordAlert', response.data?.message || 'Password change failed', 'error');
        }
    } catch (error) {
        console.error('Password change error:', error);
        showAlert('passwordAlert', 'An error occurred', 'error');
    } finally {
        btn.disabled = false;
        btn.textContent = 'Change Password';
    }
}

/**
 * Show delete modal
 */
function showDeleteModal() {
    document.getElementById('deleteModal').classList.add('active');
    document.getElementById('deletePassword').value = '';
    document.getElementById('deletePassword').focus();
}

/**
 * Hide delete modal
 */
function hideDeleteModal() {
    document.getElementById('deleteModal').classList.remove('active');
}
/**
 * Handle account deletion
 */
async function handleDeleteAccount() {
    const password = document.getElementById('deletePassword').value;
    const btn = document.getElementById('confirmDelete');
    
    if (!password) {
        alert('Please enter your password to confirm');
        return;
    }
    
    // Final confirmation
    if (!confirm('This is your last chance. Are you absolutely sure you want to delete your account? This action CANNOT be undone.')) {
        return;
    }
    
    // Disable button
    btn.disabled = true;
    btn.innerHTML = '<span class="spinner"></span> Deleting...';
    
    try {
        const response = await AuthAPI.deleteAccount(password);
        
        if (response.success && response.data && response.data.success) {
            alert('Your account has been deleted successfully. You will now be logged out.');
            Storage.clear();
            window.location.href = 'home.html';
        } else {
            alert(response.data?.message || 'Failed to delete account. Please check your password.');
            btn.disabled = false;
            btn.textContent = 'Yes, Delete My Account';
        }
    } catch (error) {
        console.error('Account deletion error:', error);
        alert('An error occurred while deleting your account');
        btn.disabled = false;
        btn.textContent = 'Yes, Delete My Account';
    }
}