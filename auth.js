// Authentication JavaScript - TalantaScout

document.addEventListener('DOMContentLoaded', function() {
    initAuthForms();
    initPasswordToggle();
    initPasswordStrength();
    initSocialLogin();
    initPreviewCards();
});

// Initialize authentication forms
function initAuthForms() {
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');

    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }
}

// Password visibility toggle
function initPasswordToggle() {
    const toggleButtons = document.querySelectorAll('.toggle-password');
    
    toggleButtons.forEach(button => {
        button.addEventListener('click', function() {
            const passwordInput = this.parentElement.querySelector('input[type="password"], input[type="text"]');
            const icon = this.querySelector('i');
            
            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                icon.className = 'fas fa-eye-slash';
            } else {
                passwordInput.type = 'password';
                icon.className = 'fas fa-eye';
            }
        });
    });
}

// Password strength indicator
function initPasswordStrength() {
    const passwordInput = document.getElementById('password');
    if (!passwordInput) return;

    passwordInput.addEventListener('input', function() {
        const strengthBar = document.querySelector('.strength-bar');
        const strengthText = document.querySelector('.strength-text');
        const password = this.value;
        
        let strength = 0;
        let color = '';
        let text = '';

        // Check password criteria
        if (password.length >= 8) strength++;
        if (password.match(/[a-z]/)) strength++;
        if (password.match(/[A-Z]/)) strength++;
        if (password.match(/[0-9]/)) strength++;
        if (password.match(/[^a-zA-Z0-9]/)) strength++;

        switch (strength) {
            case 0:
            case 1:
                color = '#F44336';
                text = 'Very Weak';
                break;
            case 2:
                color = '#FF9800';
                text = 'Weak';
                break;
            case 3:
                color = '#FFC107';
                text = 'Medium';
                break;
            case 4:
                color = '#8BC34A';
                text = 'Strong';
                break;
            case 5:
                color = '#4CAF50';
                text = 'Very Strong';
                break;
        }

        if (strengthBar) {
            strengthBar.style.setProperty('--strength-width', `${(strength / 5) * 100}%`);
            strengthBar.style.setProperty('--strength-color', color);
            strengthBar.querySelector('::before').style.width = `${(strength / 5) * 100}%`;
            strengthBar.querySelector('::before').style.background = color;
        }

        if (strengthText) {
            strengthText.textContent = text;
            strengthText.style.color = color;
        }
    });
}

// Social login handlers
function initSocialLogin() {
    const googleButtons = document.querySelectorAll('.btn-google');
    const facebookButtons = document.querySelectorAll('.btn-facebook');

    googleButtons.forEach(button => {
        button.addEventListener('click', handleGoogleLogin);
    });

    facebookButtons.forEach(button => {
        button.addEventListener('click', handleFacebookLogin);
    });
}

// Preview cards interaction
function initPreviewCards() {
    const previewCards = document.querySelectorAll('.preview-card');
    
    previewCards.forEach(card => {
        card.addEventListener('click', function() {
            previewCards.forEach(c => c.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

// Login form handler
async function handleLogin(e) {
    e.preventDefault();
    
    const form = e.target;
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    // Get form data
    const formData = {
        email: form.email.value,
        password: form.password.value,
        rememberMe: form.rememberMe?.checked || false
    };

    // Validate form
    if (!validateLoginForm(formData)) {
        return;
    }

    // Show loading state
    submitBtn.innerHTML = '<span class="loading"></span> Signing In...';
    submitBtn.disabled = true;

    try {
        // Simulate API call (replace with actual authentication)
        await simulateLogin(formData);
        
        // Show success message
        showMessage('Login successful! Redirecting...', 'success');
        
        // Redirect to dashboard after delay
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 2000);
        
    } catch (error) {
        // Show error message
        showMessage(error.message || 'Login failed. Please try again.', 'error');
    } finally {
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }
}

// Signup form handler
async function handleSignup(e) {
    e.preventDefault();
    
    const form = e.target;
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    // Get form data
    const formData = {
        firstName: form.firstName.value,
        lastName: form.lastName.value,
        email: form.email.value,
        role: form.role.value,
        password: form.password.value,
        confirmPassword: form.confirmPassword.value,
        terms: form.terms.checked,
        newsletter: form.newsletter?.checked || false
    };

    // Validate form
    if (!validateSignupForm(formData)) {
        return;
    }

    // Show loading state
    submitBtn.innerHTML = '<span class="loading"></span> Creating Account...';
    submitBtn.disabled = true;

    try {
        // Simulate API call (replace with actual registration)
        await simulateSignup(formData);
        
        // Show success message
        showMessage('Account created successfully! Redirecting to subscription...', 'success');
        
        // Redirect to subscription page after delay
        setTimeout(() => {
            window.location.href = 'subscription.html';
        }, 2000);
        
    } catch (error) {
        // Show error message
        showMessage(error.message || 'Signup failed. Please try again.', 'error');
    } finally {
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }
}

// Form validation
function validateLoginForm(data) {
    if (!data.email || !data.password) {
        showMessage('Please fill in all required fields.', 'error');
        return false;
    }

    if (!isValidEmail(data.email)) {
        showMessage('Please enter a valid email address.', 'error');
        return false;
    }

    return true;
}

function validateSignupForm(data) {
    // Check required fields
    if (!data.firstName || !data.lastName || !data.email || !data.role || !data.password || !data.confirmPassword) {
        showMessage('Please fill in all required fields.', 'error');
        return false;
    }

    // Validate email
    if (!isValidEmail(data.email)) {
        showMessage('Please enter a valid email address.', 'error');
        return false;
    }

    // Validate password
    if (data.password.length < 8) {
        showMessage('Password must be at least 8 characters long.', 'error');
        return false;
    }

    // Check password match
    if (data.password !== data.confirmPassword) {
        showMessage('Passwords do not match.', 'error');
        return false;
    }

    // Check terms acceptance
    if (!data.terms) {
        showMessage('Please accept the Terms of Service and Privacy Policy.', 'error');
        return false;
    }

    return true;
}

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Social login handlers
function handleGoogleLogin() {
    showMessage('Google login would be implemented here.', 'success');
    // Implement actual Google OAuth
}

function handleFacebookLogin() {
    showMessage('Facebook login would be implemented here.', 'success');
    // Implement actual Facebook OAuth
}

// Show message function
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

    // Insert message before form
    const form = document.querySelector('.auth-form');
    if (form) {
        form.parentNode.insertBefore(message, form);
    } else {
        document.querySelector('.auth-card').appendChild(message);
    }

    // Auto-remove message after 5 seconds
    setTimeout(() => {
        if (message.parentNode) {
            message.remove();
        }
    }, 5000);
}

// Simulate API calls (replace with actual API calls)
function simulateLogin(data) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Simulate random success/failure for demo
            const success = Math.random() > 0.2;
            if (success) {
                resolve({ success: true, user: data });
            } else {
                reject(new Error('Invalid email or password.'));
            }
        }, 1500);
    });
}

function simulateSignup(data) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Simulate random success/failure for demo
            const success = Math.random() > 0.1;
            if (success) {
                resolve({ success: true, user: data });
            } else {
                reject(new Error('Email already exists. Please use a different email.'));
            }
        }, 2000);
    });
}

// Subscription data (matching your requirements)
const subscriptionPlans = {
    basic: {
        name: 'Basic',
        ksh: 100,
        usd: 20,
        features: [
            'Basic profile',
            'Limited search',
            'Community access',
            'Email support'
        ]
    },
    bronze: {
        name: 'Bronze',
        ksh: 500,
        usd: 50,
        features: [
            'Everything in Basic',
            'Enhanced profile',
            '10 messages/month',
            'Basic analytics',
            'Priority support'
        ]
    },
    silver: {
        name: 'Silver',
        ksh: 2000,
        usd: 100,
        features: [
            'Everything in Bronze',
            'Video uploads',
            'Unlimited messaging',
            'Advanced search',
            'Performance tracking'
        ]
    },
    gold: {
        name: 'Gold',
        ksh: 5000,
        usd: 200,
        features: [
            'Everything in Silver',
            'Premium visibility',
            'AI matching',
            'Priority support',
            'Advanced analytics',
            'Training plans'
        ]
    },
    platinum: {
        name: 'Platinum',
        ksh: 10000,
        usd: 350,
        features: [
            'Everything in Gold',
            'Personal agent',
            'International exposure',
            'VIP academy access',
            'Custom training plans',
            'Dedicated support'
        ]
    }
};

// Export subscription plans for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { subscriptionPlans };
}