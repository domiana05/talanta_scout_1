// TalantaScout Admin Profile - JavaScript

// DOM Elements
const morphOverlay = document.getElementById('morphOverlay');
const avatarUpload = document.getElementById('avatarUpload');
const avatarOverlay = document.getElementById('avatarOverlay');
const profileAvatar = document.getElementById('profileAvatar');
const editProfileBtn = document.getElementById('editProfileBtn');
const saveProfileBtn = document.getElementById('saveProfileBtn');
const cancelEditBtn = document.getElementById('cancelEditBtn');
const tabHeaders = document.querySelectorAll('.tab-header');
const tabPanes = document.querySelectorAll('.tab-pane');
const changePasswordBtn = document.getElementById('changePasswordBtn');
const twoFactorToggle = document.getElementById('twoFactorToggle');
const setupAuthenticatorBtn = document.getElementById('setupAuthenticatorBtn');
const viewSessionsBtn = document.getElementById('viewSessionsBtn');
const sessionsModal = document.getElementById('sessionsModal');
const closeSessionsModal = document.getElementById('closeSessionsModal');
const logoutAllSessionsBtn = document.getElementById('logoutAllSessionsBtn');
const authenticatorModal = document.getElementById('authenticatorModal');
const closeAuthenticatorModal = document.getElementById('closeAuthenticatorModal');
const verifyCodeBtn = document.getElementById('verifyCodeBtn');
const newPassword = document.getElementById('newPassword');
const confirmPassword = document.getElementById('confirmPassword');
const exportActivityBtn = document.getElementById('exportActivityBtn');
const loadMoreActivities = document.getElementById('loadMoreActivities');
const toast = document.getElementById('toast');
const toastClose = document.getElementById('toastClose');

// Form fields for edit mode
const editableFields = [
    'firstName', 'lastName', 'email', 'phone', 'bio',
    'department', 'position', 'employeeId', 'joinDate'
];

// Store original values for cancel functionality
let originalValues = {};

// Initialize Admin Profile
document.addEventListener('DOMContentLoaded', function() {
    initializeAdminProfile();
    
    // Simulate loading delay
    setTimeout(() => {
        morphOverlay.classList.add('hidden');
    }, 1500);
});

// Initialize Admin Profile Components
function initializeAdminProfile() {
    // Initialize avatar upload
    initializeAvatarUpload();
    
    // Initialize tab navigation
    initializeTabNavigation();
    
    // Initialize password strength checker
    initializePasswordStrength();
    
    // Initialize security features
    initializeSecurityFeatures();
    
    // Initialize activity log
    initializeActivityLog();
    
    // Initialize event listeners
    initializeEventListeners();
}

// Initialize Avatar Upload
function initializeAvatarUpload() {
    avatarOverlay.addEventListener('click', function() {
        avatarUpload.click();
    });
    
    avatarUpload.addEventListener('change', function() {
        if (this.files && this.files[0]) {
            const file = this.files[0];
            
            // Validate file type
            if (!file.type.match('image.*')) {
                showToast('Please select a valid image file', 'error');
                return;
            }
            
            // Validate file size (max 5MB)
            if (file.size > 5 * 1024 * 1024) {
                showToast('Image size should be less than 5MB', 'error');
                return;
            }
            
            // Preview image
            const reader = new FileReader();
            reader.onload = function(e) {
                profileAvatar.src = e.target.result;
                showToast('Profile picture updated successfully!', 'success');
                
                // In a real application, you would upload the image to the server here
            };
            reader.readAsDataURL(file);
        }
    });
}

// Initialize Tab Navigation
function initializeTabNavigation() {
    tabHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // Remove active class from all headers and panes
            tabHeaders.forEach(h => h.classList.remove('active'));
            tabPanes.forEach(p => p.classList.remove('active'));
            
            // Add active class to current header and pane
            this.classList.add('active');
            document.getElementById(`${tabId}-tab`).classList.add('active');
        });
    });
}

// Initialize Password Strength Checker
function initializePasswordStrength() {
    newPassword.addEventListener('input', checkPasswordStrength);
    confirmPassword.addEventListener('input', checkPasswordMatch);
}

function checkPasswordStrength() {
    const password = newPassword.value;
    const strengthBar = document.getElementById('passwordStrength');
    const strengthText = document.getElementById('passwordStrengthText');
    
    let strength = 0;
    let feedback = '';
    
    // Check password length
    if (password.length >= 8) strength++;
    if (password.length >= 12) strength++;
    
    // Check for lowercase letters
    if (/[a-z]/.test(password)) strength++;
    
    // Check for uppercase letters
    if (/[A-Z]/.test(password)) strength++;
    
    // Check for numbers
    if (/[0-9]/.test(password)) strength++;
    
    // Check for special characters
    if (/[^A-Za-z0-9]/.test(password)) strength++;
    
    // Update strength bar and text
    if (password.length === 0) {
        strengthBar.className = 'strength-fill';
        strengthBar.style.width = '0%';
        strengthText.textContent = 'Password strength';
    } else if (strength <= 2) {
        strengthBar.className = 'strength-fill weak';
        strengthText.textContent = 'Weak password';
    } else if (strength <= 4) {
        strengthBar.className = 'strength-fill medium';
        strengthText.textContent = 'Medium strength';
    } else {
        strengthBar.className = 'strength-fill strong';
        strengthText.textContent = 'Strong password';
    }
}

function checkPasswordMatch() {
    const password = newPassword.value;
    const confirm = confirmPassword.value;
    const matchText = document.getElementById('passwordMatchText');
    
    if (confirm.length === 0) {
        matchText.textContent = '';
    } else if (password === confirm) {
        matchText.textContent = 'Passwords match';
        matchText.style.color = 'var(--success-color)';
    } else {
        matchText.textContent = 'Passwords do not match';
        matchText.style.color = 'var(--error-color)';
    }
}

// Initialize Security Features
function initializeSecurityFeatures() {
    // Two-factor authentication toggle
    twoFactorToggle.addEventListener('change', function() {
        if (this.checked) {
            showToast('Two-factor authentication enabled', 'success');
        } else {
            showToast('Two-factor authentication disabled', 'warning');
        }
    });
    
    // Setup authenticator button
    setupAuthenticatorBtn.addEventListener('click', function() {
        authenticatorModal.classList.add('active');
    });
    
    // View sessions button
    viewSessionsBtn.addEventListener('click', function() {
        sessionsModal.classList.add('active');
    });
    
    // Verify code button
    verifyCodeBtn.addEventListener('click', function() {
        const code = document.getElementById('verificationCode').value;
        if (code.length === 6) {
            showToast('Authenticator app setup successfully!', 'success');
            authenticatorModal.classList.remove('active');
        } else {
            showToast('Please enter a valid 6-digit code', 'error');
        }
    });
}

// Initialize Activity Log
function initializeActivityLog() {
    // Export activity log button
    exportActivityBtn.addEventListener('click', function() {
        showToast('Preparing activity log export...', 'info');
        
        // Simulate export process
        setTimeout(() => {
            showToast('Activity log exported successfully!', 'success');
        }, 2000);
    });
    
    // Load more activities button
    loadMoreActivities.addEventListener('click', function() {
        showToast('Loading more activities...', 'info');
        
        // Simulate loading more activities
        setTimeout(() => {
            showToast('Additional activities loaded!', 'success');
        }, 1500);
    });
}

// Initialize Event Listeners
function initializeEventListeners() {
    // Edit profile button
    editProfileBtn.addEventListener('click', enableEditMode);
    
    // Save profile button
    saveProfileBtn.addEventListener('click', saveProfile);
    
    // Cancel edit button
    cancelEditBtn.addEventListener('click', cancelEdit);
    
    // Change password button
    changePasswordBtn.addEventListener('click', changePassword);
    
    // Modal close buttons
    closeSessionsModal.addEventListener('click', function() {
        sessionsModal.classList.remove('active');
    });
    
    closeAuthenticatorModal.addEventListener('click', function() {
        authenticatorModal.classList.remove('active');
    });
    
    // Logout all sessions button
    logoutAllSessionsBtn.addEventListener('click', function() {
        showConfirmationModal(
            'Log Out All Other Sessions',
            'Are you sure you want to log out all other sessions? You will remain logged in on this device.',
            logoutAllSessions
        );
    });
    
    // Toast close button
    toastClose.addEventListener('click', function() {
        toast.classList.remove('show');
    });
    
    // Close modals when clicking outside
    sessionsModal.addEventListener('click', function(e) {
        if (e.target === sessionsModal) {
            sessionsModal.classList.remove('active');
        }
    });
    
    authenticatorModal.addEventListener('click', function(e) {
        if (e.target === authenticatorModal) {
            authenticatorModal.classList.remove('active');
        }
    });
}

// Enable Edit Mode
function enableEditMode() {
    // Store original values
    editableFields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        originalValues[fieldId] = field.value;
        field.disabled = false;
    });
    
    // Show save and cancel buttons, hide edit button
    editProfileBtn.style.display = 'none';
    saveProfileBtn.style.display = 'block';
    cancelEditBtn.style.display = 'block';
    
    showToast('Edit mode enabled. Make your changes and click Save.', 'info');
}

// Save Profile
function saveProfile() {
    // Validate form data
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const email = document.getElementById('email').value;
    
    if (!firstName || !lastName || !email) {
        showToast('Please fill in all required fields', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showToast('Please enter a valid email address', 'error');
        return;
    }
    
    // Show loading state
    saveProfileBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Saving...';
    saveProfileBtn.disabled = true;
    
    // In a real application, you would send the data to the server here
    setTimeout(() => {
        // Update profile header
        document.getElementById('profileName').textContent = `${firstName} ${lastName}`;
        document.getElementById('profileEmail').textContent = email;
        
        // Disable fields
        editableFields.forEach(fieldId => {
            document.getElementById(fieldId).disabled = true;
        });
        
        // Reset buttons
        editProfileBtn.style.display = 'block';
        saveProfileBtn.style.display = 'none';
        cancelEditBtn.style.display = 'none';
        
        // Reset button state
        saveProfileBtn.innerHTML = '<i class="fas fa-save"></i> Save Changes';
        saveProfileBtn.disabled = false;
        
        showToast('Profile updated successfully!', 'success');
    }, 2000);
}

// Cancel Edit
function cancelEdit() {
    // Restore original values
    Object.keys(originalValues).forEach(fieldId => {
        const field = document.getElementById(fieldId);
        field.value = originalValues[fieldId];
        field.disabled = true;
    });
    
    // Reset buttons
    editProfileBtn.style.display = 'block';
    saveProfileBtn.style.display = 'none';
    cancelEditBtn.style.display = 'none';
    
    showToast('Changes discarded', 'info');
}

// Change Password
function changePassword() {
    const currentPassword = document.getElementById('currentPassword').value;
    const newPass = document.getElementById('newPassword').value;
    const confirmPass = document.getElementById('confirmPassword').value;
    
    // Validate inputs
    if (!currentPassword) {
        showToast('Please enter your current password', 'error');
        return;
    }
    
    if (!newPass) {
        showToast('Please enter a new password', 'error');
        return;
    }
    
    if (newPass !== confirmPass) {
        showToast('New passwords do not match', 'error');
        return;
    }
    
    if (newPass.length < 8) {
        showToast('New password must be at least 8 characters long', 'error');
        return;
    }
    
    // Show loading state
    changePasswordBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Changing...';
    changePasswordBtn.disabled = true;
    
    // In a real application, you would send the password change request to the server
    setTimeout(() => {
        // Clear password fields
        document.getElementById('currentPassword').value = '';
        document.getElementById('newPassword').value = '';
        document.getElementById('confirmPassword').value = '';
        
        // Reset password strength indicator
        document.getElementById('passwordStrength').className = 'strength-fill';
        document.getElementById('passwordStrength').style.width = '0%';
        document.getElementById('passwordStrengthText').textContent = 'Password strength';
        document.getElementById('passwordMatchText').textContent = '';
        
        // Reset button state
        changePasswordBtn.innerHTML = '<i class="fas fa-key"></i> Change Password';
        changePasswordBtn.disabled = false;
        
        showToast('Password changed successfully!', 'success');
    }, 2000);
}

// Logout All Sessions
function logoutAllSessions() {
    showToast('Logging out all other sessions...', 'info');
    
    // In a real application, you would make an API call to logout all sessions
    setTimeout(() => {
        showToast('All other sessions have been logged out!', 'success');
        sessionsModal.classList.remove('active');
    }, 2000);
}

// Show Confirmation Modal
function showConfirmationModal(title, message, confirmAction) {
    if (confirm(`${title}\n\n${message}\n\nClick OK to confirm.`)) {
        confirmAction();
    }
}

// Validate Email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Show Toast Notification
function showToast(message, type = 'info') {
    const toastMessage = toast.querySelector('.toast-message');
    const toastIcon = toast.querySelector('.toast-icon');
    
    // Set message and type
    toastMessage.textContent = message;
    toast.className = `toast ${type}`;
    
    // Set icon based on type
    let iconClass = 'fas fa-info-circle';
    if (type === 'success') iconClass = 'fas fa-check-circle';
    if (type === 'error') iconClass = 'fas fa-exclamation-circle';
    if (type === 'warning') iconClass = 'fas fa-exclamation-triangle';
    
    toastIcon.className = `toast-icon ${iconClass}`;
    
    // Show toast
    toast.classList.add('show');
    
    // Auto hide after 5 seconds
    setTimeout(() => {
        toast.classList.remove('show');
    }, 5000);
}

// Export functions for potential module use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initializeAdminProfile,
        enableEditMode,
        saveProfile,
        changePassword
    };
}