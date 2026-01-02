// academy-common.js - Common JavaScript for all academy pages

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initCommonFeatures();
    setupCommonEventListeners();
    
    // Initialize theme from localStorage
    initTheme();
    
    // Handle loading overlay
    handleLoadingOverlay();
});

// Initialize common features
function initCommonFeatures() {
    console.log('Initializing common academy features...');
}

// Set up common event listeners
function setupCommonEventListeners() {
    // Mobile menu toggle
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const sidebar = document.getElementById('sidebar');
    
    if (mobileMenuToggle && sidebar) {
        mobileMenuToggle.addEventListener('click', function() {
            sidebar.classList.toggle('active');
            updateMobileMenuIcon();
        });
        
        // Close sidebar when clicking on nav items (on mobile)
        if (window.innerWidth <= 768) {
            const navItems = document.querySelectorAll('.nav-item');
            navItems.forEach(item => {
                item.addEventListener('click', function() {
                    sidebar.classList.remove('active');
                    updateMobileMenuIcon();
                });
            });
        }
    }
    
    // Theme toggle
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
    
    // Profile dropdown
    const profileBtn = document.getElementById('profileBtn');
    const profileDropdown = document.getElementById('profileDropdown');
    
    if (profileBtn && profileDropdown) {
        profileBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            profileDropdown.classList.toggle('active');
            const expanded = profileBtn.getAttribute('aria-expanded') === 'true';
            profileBtn.setAttribute('aria-expanded', !expanded);
        });
        
        // Close dropdown when clicking outside
        document.addEventListener('click', function(event) {
            if (!profileBtn.contains(event.target) && !profileDropdown.contains(event.target)) {
                profileDropdown.classList.remove('active');
                profileBtn.setAttribute('aria-expanded', 'false');
            }
        });
    }
    
    // Logout buttons
    const logoutBtn = document.getElementById('logoutBtn');
    const logoutDropdown = document.getElementById('logoutDropdown');
    
    if (logoutBtn) {
        logoutBtn.addEventListener('click', logout);
    }
    
    if (logoutDropdown) {
        logoutDropdown.addEventListener('click', logout);
    }
    
    // Date filter input
    const dateFilter = document.getElementById('dashboardDate');
    if (dateFilter) {
        dateFilter.addEventListener('change', function() {
            console.log('Date filter changed to:', this.value);
            // You could add functionality to update content based on date
            showToast(`Viewing data for ${formatDate(this.value)}`, 'info');
        });
    }
    
    // Close modals with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeAllModals();
            const profileDropdown = document.getElementById('profileDropdown');
            if (profileDropdown) {
                profileDropdown.classList.remove('active');
            }
        }
    });
}

// Theme Management
function initTheme() {
    const savedTheme = localStorage.getItem('academy-theme');
    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
        updateThemeIcon(savedTheme);
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        // Use system preference if no saved theme
        document.documentElement.setAttribute('data-theme', 'dark');
        updateThemeIcon('dark');
    }
}

function toggleTheme() {
    const html = document.documentElement;
    const currentTheme = html.getAttribute('data-theme') || 'light';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    html.setAttribute('data-theme', newTheme);
    updateThemeIcon(newTheme);
    localStorage.setItem('academy-theme', newTheme);
    
    // Dispatch custom event for theme change
    const event = new CustomEvent('themechange', { detail: { theme: newTheme } });
    document.dispatchEvent(event);
    
    showToast(`${newTheme === 'dark' ? 'Dark' : 'Light'} mode activated`, 'info');
}

function updateThemeIcon(theme) {
    const themeIcon = document.querySelector('.theme-icon');
    if (themeIcon) {
        if (theme === 'dark') {
            themeIcon.className = 'fas fa-sun theme-icon';
            themeIcon.parentElement.setAttribute('aria-label', 'Switch to light mode');
        } else {
            themeIcon.className = 'fas fa-moon theme-icon';
            themeIcon.parentElement.setAttribute('aria-label', 'Switch to dark mode');
        }
    }
}

// Loading Overlay
function handleLoadingOverlay() {
    const morphOverlay = document.getElementById('morphOverlay');
    if (morphOverlay) {
        // Hide overlay after page loads
        setTimeout(() => {
            morphOverlay.classList.add('hidden');
            setTimeout(() => {
                morphOverlay.style.display = 'none';
            }, 500);
        }, 800);
    }
}

// Show loading overlay (can be called from other scripts)
function showLoading(message = 'Loading...') {
    const morphOverlay = document.getElementById('morphOverlay');
    const loadingText = document.querySelector('.loading-text');
    
    if (morphOverlay) {
        if (loadingText) {
            loadingText.textContent = message;
        }
        morphOverlay.style.display = 'flex';
        morphOverlay.classList.remove('hidden');
    }
}

// Mobile Menu Icon Update
function updateMobileMenuIcon() {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const sidebar = document.getElementById('sidebar');
    
    if (mobileMenuToggle && sidebar) {
        const icon = mobileMenuToggle.querySelector('i');
        if (sidebar.classList.contains('active')) {
            icon.className = 'fas fa-times';
            mobileMenuToggle.setAttribute('aria-label', 'Close menu');
        } else {
            icon.className = 'fas fa-bars';
            mobileMenuToggle.setAttribute('aria-label', 'Open menu');
        }
    }
}

// Toast Notification System
function showToast(message, type = 'info', duration = 3000) {
    // Remove existing toast if any
    const existingToast = document.getElementById('toast');
    if (existingToast) {
        existingToast.remove();
    }
    
    // Create toast element
    const toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <div class="toast-content">
            <i class="fas fa-info-circle toast-icon"></i>
            <span class="toast-message">${message}</span>
            <button class="toast-close" id="toastClose" aria-label="Close notification">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    // Add toast styles if not already present
    if (!document.querySelector('style[data-toast-styles]')) {
        const style = document.createElement('style');
        style.setAttribute('data-toast-styles', 'true');
        style.textContent = `
            .toast {
                position: fixed;
                top: 20px;
                right: 20px;
                background: var(--background-light);
                border-left: 4px solid var(--primary-color);
                padding: var(--spacing-md) var(--spacing-lg);
                border-radius: var(--border-radius);
                box-shadow: var(--shadow-large);
                display: flex;
                align-items: center;
                gap: var(--spacing-md);
                transform: translateX(120%);
                transition: transform 0.3s ease;
                z-index: 9999;
                max-width: 400px;
            }
            
            .toast.show {
                transform: translateX(0);
            }
            
            .toast.success {
                border-left-color: var(--success-color);
            }
            
            .toast.error {
                border-left-color: var(--error-color);
            }
            
            .toast.warning {
                border-left-color: var(--warning-color);
            }
            
            .toast-content {
                display: flex;
                align-items: center;
                gap: var(--spacing-md);
                width: 100%;
            }
            
            .toast-icon {
                font-size: 1.2rem;
            }
            
            .toast.success .toast-icon {
                color: var(--success-color);
            }
            
            .toast.error .toast-icon {
                color: var(--error-color);
            }
            
            .toast.warning .toast-icon {
                color: var(--warning-color);
            }
            
            .toast-message {
                flex: 1;
                font-weight: 500;
            }
            
            .toast-close {
                background: transparent;
                border: none;
                color: var(--text-light);
                cursor: pointer;
                padding: var(--spacing-xs);
                transition: var(--transition-fast);
            }
            
            .toast-close:hover {
                color: var(--text-color);
            }
        `;
        document.head.appendChild(style);
    }
    
    // Set icon based on type
    const toastIcon = toast.querySelector('.toast-icon');
    let iconClass = 'fas fa-info-circle';
    
    switch(type) {
        case 'success':
            iconClass = 'fas fa-check-circle';
            break;
        case 'error':
            iconClass = 'fas fa-exclamation-circle';
            break;
        case 'warning':
            iconClass = 'fas fa-exclamation-triangle';
            break;
    }
    
    toastIcon.className = `toast-icon ${iconClass}`;
    
    // Add to DOM
    document.body.appendChild(toast);
    
    // Animate in
    setTimeout(() => {
        toast.classList.add('show');
    }, 10);
    
    // Set up close button
    const toastClose = toast.querySelector('#toastClose');
    if (toastClose) {
        toastClose.addEventListener('click', function() {
            hideToast(toast);
        });
    }
    
    // Auto hide after duration
    setTimeout(() => {
        hideToast(toast);
    }, duration);
    
    return toast;
}

function hideToast(toast) {
    if (toast && toast.parentNode) {
        toast.classList.remove('show');
        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, 300);
    }
}

// Modal Management
function closeAllModals() {
    const modals = document.querySelectorAll('.modal.active');
    modals.forEach(modal => {
        modal.classList.remove('active');
    });
    
    // Reset any forms inside modals
    const forms = document.querySelectorAll('.modal form');
    forms.forEach(form => form.reset());
}

// Utility Functions
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

function formatDateTime(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Logout Function
function logout() {
    showLoading('Logging out...');
    
    // In a real application, you would:
    // 1. Clear authentication tokens
    // 2. Call logout API endpoint
    // 3. Clear user session data
    
    console.log('Logging out from academy dashboard...');
    
    // Simulate API call
    setTimeout(() => {
        // Clear any stored data
        localStorage.removeItem('academy-session');
        
        // Redirect to login page
        window.location.href = '../index.html';
    }, 1000);
}

// Form Validation
function validateForm(form) {
    const inputs = form.querySelectorAll('[required]');
    let isValid = true;
    let firstInvalidInput = null;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.classList.add('error');
            
            if (!firstInvalidInput) {
                firstInvalidInput = input;
            }
        } else {
            input.classList.remove('error');
        }
    });
    
    if (!isValid && firstInvalidInput) {
        firstInvalidInput.focus();
        showToast('Please fill in all required fields', 'error');
    }
    
    return isValid;
}

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Export functions for use in other scripts
window.academyCommon = {
    showToast,
    showLoading,
    validateForm,
    formatDate,
    formatDateTime,
    logout,
    toggleTheme,
    debounce
};

// Handle window resize
let resizeTimer;
window.addEventListener('resize', function() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function() {
        // Close sidebar on mobile when resizing to desktop
        if (window.innerWidth > 768) {
            const sidebar = document.getElementById('sidebar');
            if (sidebar) {
                sidebar.classList.remove('active');
                updateMobileMenuIcon();
            }
        }
    }, 250);
});