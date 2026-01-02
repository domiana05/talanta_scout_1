// Plan Selection JavaScript - TalantaScout

document.addEventListener('DOMContentLoaded', function() {
    initRoleSelection();
    initProfileForm();
    initNavigation();
    loadUserData();
});

// Load user data from previous steps
function loadUserData() {
    const userData = JSON.parse(localStorage.getItem('userProfile') || '{}');
    const selectedPlan = localStorage.getItem('selectedPlan') || 'basic';
    
    // Update UI with user data if available
    if (userData.firstName) {
        document.querySelector('.selection-header h1').textContent = `Welcome, ${userData.firstName}!`;
    }
    
    // Show package info if available
    if (selectedPlan) {
        updatePackageInfo(selectedPlan);
    }
}

function updatePackageInfo(plan) {
    const packageInfo = document.createElement('div');
    packageInfo.className = 'package-info';
    packageInfo.innerHTML = `
        <div class="current-package">
            <i class="fas fa-crown"></i>
            <span>Selected: ${plan.charAt(0).toUpperCase() + plan.slice(1)} Package</span>
        </div>
    `;
    
    const header = document.querySelector('.selection-header');
    header.appendChild(packageInfo);
}

// Initialize role selection
function initRoleSelection() {
    const roleOptions = document.querySelectorAll('.role-option');
    const selectButtons = document.querySelectorAll('.select-role');
    
    // Role selection buttons
    selectButtons.forEach(button => {
        button.addEventListener('click', function() {
            const role = this.dataset.role;
            selectRole(role);
        });
    });
    
    // Whole card click
    roleOptions.forEach(option => {
        option.addEventListener('click', function(e) {
            if (!e.target.closest('.select-role')) {
                const role = this.dataset.role;
                selectRole(role);
            }
        });
    });
}

// Select role and show profile setup
function selectRole(role) {
    // Update UI to show selected role
    const roleOptions = document.querySelectorAll('.role-option');
    roleOptions.forEach(option => {
        option.classList.remove('selected');
    });
    
    const selectedOption = document.querySelector(`[data-role="${role}"]`);
    selectedOption.classList.add('selected');
    
    // Update profile setup section
    updateProfileForm(role);
    
    // Show profile setup, hide role selection
    document.querySelector('.role-selection').style.display = 'none';
    document.getElementById('profileSetup').style.display = 'block';
    
    // Update progress bar
    updateProgressBar('profile');
    
    // Save role selection
    localStorage.setItem('userRole', role);
}

// Update profile form based on selected role
function updateProfileForm(role) {
    const profileRole = document.getElementById('profileRole');
    const playerFields = document.getElementById('playerFields');
    const scoutFields = document.getElementById('scoutFields');
    const coachFields = document.getElementById('coachFields');
    const academyFields = document.getElementById('academyFields');
    
    // Update role title
    profileRole.textContent = capitalizeFirst(role);
    
    // Hide all role-specific fields
    playerFields.style.display = 'none';
    scoutFields.style.display = 'none';
    coachFields.style.display = 'none';
    academyFields.style.display = 'none';
    
    // Show relevant fields
    switch(role) {
        case 'player':
            playerFields.style.display = 'block';
            break;
        case 'scout':
            scoutFields.style.display = 'block';
            break;
        case 'coach':
            coachFields.style.display = 'block';
            break;
        case 'academy':
            academyFields.style.display = 'block';
            break;
    }
}

// Initialize profile form
function initProfileForm() {
    const profileForm = document.getElementById('profileForm');
    const backToRoles = document.getElementById('backToRoles');
    
    profileForm.addEventListener('submit', handleProfileSubmit);
    backToRoles.addEventListener('click', goBackToRoles);
    
    // Pre-fill form with existing data if available
    prefillForm();
}

function prefillForm() {
    const userData = JSON.parse(localStorage.getItem('userProfile') || '{}');
    
    if (userData.firstName) {
        document.getElementById('firstName').value = userData.firstName;
    }
    if (userData.lastName) {
        document.getElementById('lastName').value = userData.lastName;
    }
    if (userData.email) {
        document.getElementById('email').value = userData.email;
    }
}

// Handle profile form submission
async function handleProfileSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    // Get form data
    const formData = {
        role: getSelectedRole(),
        ...getFormData(form)
    };
    
    // Validate form
    if (!validateProfileForm(formData)) {
        return;
    }
    
    // Show loading state
    submitBtn.innerHTML = '<span class="loading"></span> Setting up your dashboard...';
    submitBtn.disabled = true;
    
    try {
        // Save profile data (simulate API call)
        await saveProfileData(formData);
        
        // Show success message
        showMessage('Profile setup complete! Redirecting to your dashboard...', 'success');
        
        // Redirect to appropriate dashboard
        setTimeout(() => {
            redirectToDashboard(formData.role);
        }, 2000);
        
    } catch (error) {
        // Show error message
        showMessage('Failed to save profile. Please try again.', 'error');
        
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }
}

// Get selected role
function getSelectedRole() {
    const selectedOption = document.querySelector('.role-option.selected');
    return selectedOption ? selectedOption.dataset.role : 'player';
}

// Get form data
function getFormData(form) {
    const formData = new FormData(form);
    const data = {};
    
    for (let [key, value] of formData.entries()) {
        data[key] = value;
    }
    
    return data;
}

// Validate profile form
function validateProfileForm(data) {
    const requiredFields = {
        player: ['position', 'foot', 'experience'],
        scout: ['organization', 'specialization'],
        coach: ['coachOrganization', 'coachingLevel'],
        academy: ['academyName', 'academyType']
    };
    
    const role = data.role;
    const fields = requiredFields[role] || [];
    
    for (let field of fields) {
        if (!data[field] || data[field].trim() === '') {
            showMessage(`Please fill in the ${field.replace(/([A-Z])/g, ' $1').toLowerCase()} field.`, 'error');
            return false;
        }
    }
    
    // Common required fields
    if (!data.bio || data.bio.trim() === '') {
        showMessage('Please provide a bio description.', 'error');
        return false;
    }
    
    if (!data.location || data.location.trim() === '') {
        showMessage('Please provide your location.', 'error');
        return false;
    }
    
    return true;
}

// Save profile data (simulated)
async function saveProfileData(data) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Simulate random success/failure
            const success = Math.random() > 0.1;
            if (success) {
                // Get existing user data
                const existingData = JSON.parse(localStorage.getItem('userProfile') || '{}');
                
                // Merge with new data
                const mergedData = { ...existingData, ...data };
                
                // Store in localStorage for demo purposes
                localStorage.setItem('userProfile', JSON.stringify(mergedData));
                localStorage.setItem('userRole', data.role);
                localStorage.setItem('onboardingComplete', 'true');
                
                resolve({ success: true, data: mergedData });
            } else {
                reject(new Error('Failed to save profile data.'));
            }
        }, 1500);
    });
}

// Redirect to appropriate dashboard
function redirectToDashboard(role) {
    const dashboards = {
        player: 'player dashdoard.html',
        scout: 'scout dashboard.html',
        coach: 'coach dashboard.html',
        academy: 'academy-dashboard.html'
    };
    
    const dashboardUrl = dashboards[role] || 'dashboard.html';
    window.location.href = dashboardUrl;
}

// Navigation functions
function initNavigation() {
    updateProgressBar('role');
}

function goBackToRoles() {
    document.getElementById('profileSetup').style.display = 'none';
    document.querySelector('.role-selection').style.display = 'block';
    updateProgressBar('role');
}

function updateProgressBar(step) {
    const steps = document.querySelectorAll('.progress-step');
    
    steps.forEach(stepEl => {
        stepEl.classList.remove('active', 'completed');
    });
    
    if (step === 'role') {
        steps[0].classList.add('completed');
        steps[1].classList.add('completed');
        steps[2].classList.add('active');
    } else if (step === 'profile') {
        steps[0].classList.add('completed');
        steps[1].classList.add('completed');
        steps[2].classList.add('completed');
        steps[3].classList.add('active');
    }
}

// Utility functions
function capitalizeFirst(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
}

function showMessage(text, type) {
    // Remove existing messages
    const existingMessages = document.querySelectorAll('.message');
    existingMessages.forEach(msg => msg.remove());
    
    // Create new message
    const message = document.createElement('div');
    message.className = `message ${type}`;
    message.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        ${text}
    `;
    
    // Insert message at top
    const container = document.querySelector('.selection-container');
    container.insertBefore(message, container.firstChild);
    
    // Auto-remove message after 5 seconds
    setTimeout(() => {
        if (message.parentNode) {
            message.remove();
        }
    }, 5000);
}