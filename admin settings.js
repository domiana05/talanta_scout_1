// TalantaScout Admin System Settings - JavaScript

// DOM Elements
const morphOverlay = document.getElementById('morphOverlay');
const saveSettingsBtn = document.getElementById('saveSettingsBtn');
const cancelBtn = document.getElementById('cancelBtn');
const confirmationModal = document.getElementById('confirmationModal');
const modalTitle = document.getElementById('modalTitle');
const modalMessage = document.getElementById('modalMessage');
const modalCancel = document.getElementById('modalCancel');
const modalConfirm = document.getElementById('modalConfirm');
const closeModal = document.getElementById('closeModal');
const toast = document.getElementById('toast');
const toastClose = document.getElementById('toastClose');

// File Upload Elements
const logoUpload = document.getElementById('logoUpload');
const logoFile = document.getElementById('logoFile');
const faviconUpload = document.getElementById('faviconUpload');
const faviconFile = document.getElementById('faviconFile');

// Color Picker Elements
const primaryColor = document.getElementById('primaryColor');
const primaryColorPreview = document.getElementById('primaryColorPreview');
const accentColor = document.getElementById('accentColor');
const accentColorPreview = document.getElementById('accentColorPreview');

// Action Buttons
const createBackupBtn = document.getElementById('createBackupBtn');
const regenerateApiKey = document.getElementById('regenerateApiKey');
const clearCacheBtn = document.getElementById('clearCacheBtn');
const resetSettingsBtn = document.getElementById('resetSettingsBtn');
const deleteAllDataBtn = document.getElementById('deleteAllDataBtn');

// Initialize System Settings
document.addEventListener('DOMContentLoaded', function() {
    initializeSystemSettings();
    
    // Simulate loading delay
    setTimeout(() => {
        morphOverlay.classList.add('hidden');
    }, 1500);
});

// Initialize System Settings Components
function initializeSystemSettings() {
    // Initialize color pickers
    initializeColorPickers();
    
    // Initialize file uploads
    initializeFileUploads();
    
    // Initialize action buttons
    initializeActionButtons();
    
    // Initialize event listeners
    initializeEventListeners();
}

// Initialize Color Pickers
function initializeColorPickers() {
    // Update color preview when color changes
    primaryColor.addEventListener('input', function() {
        primaryColorPreview.style.backgroundColor = this.value;
    });
    
    accentColor.addEventListener('input', function() {
        accentColorPreview.style.backgroundColor = this.value;
    });
}

// Initialize File Uploads
function initializeFileUploads() {
    // Logo upload
    logoUpload.addEventListener('click', function() {
        logoFile.click();
    });
    
    logoFile.addEventListener('change', function() {
        if (this.files && this.files[0]) {
            const fileName = this.files[0].name;
            showToast(`Logo file selected: ${fileName}`, 'info');
            // In a real application, you would upload the file here
        }
    });
    
    // Favicon upload
    faviconUpload.addEventListener('click', function() {
        faviconFile.click();
    });
    
    faviconFile.addEventListener('change', function() {
        if (this.files && this.files[0]) {
            const fileName = this.files[0].name;
            showToast(`Favicon file selected: ${fileName}`, 'info');
            // In a real application, you would upload the file here
        }
    });
}

// Initialize Action Buttons
function initializeActionButtons() {
    // Create backup button
    createBackupBtn.addEventListener('click', function() {
        showConfirmationModal(
            'Create Manual Backup',
            'Are you sure you want to create a manual backup? This may take several minutes depending on the database size.',
            createBackup
        );
    });
    
    // Regenerate API key button
    regenerateApiKey.addEventListener('click', function() {
        showConfirmationModal(
            'Regenerate API Key',
            'Are you sure you want to regenerate the API key? This will invalidate the current key and may disrupt any integrations using it.',
            regenerateApiKeyAction
        );
    });
    
    // Clear cache button
    clearCacheBtn.addEventListener('click', function() {
        showConfirmationModal(
            'Clear All Cache',
            'Are you sure you want to clear all cached data? This may temporarily slow down the platform as caches are rebuilt.',
            clearCache
        );
    });
    
    // Reset settings button
    resetSettingsBtn.addEventListener('click', function() {
        showConfirmationModal(
            'Reset to Default Settings',
            'Are you sure you want to reset all settings to their default values? This will not affect user data or content.',
            resetSettings
        );
    });
    
    // Delete all data button
    deleteAllDataBtn.addEventListener('click', function() {
        showConfirmationModal(
            'Delete All Platform Data',
            '<strong class="warning-text">WARNING: This action is irreversible!</strong><br><br>All user accounts, content, settings, and data will be permanently deleted. This cannot be undone.',
            deleteAllData,
            true
        );
    });
}

// Initialize Event Listeners
function initializeEventListeners() {
    // Save settings button
    saveSettingsBtn.addEventListener('click', saveAllSettings);
    
    // Cancel button
    cancelBtn.addEventListener('click', function() {
        if (confirm('Are you sure you want to cancel? Any unsaved changes will be lost.')) {
            window.history.back();
        }
    });
    
    // Modal events
    modalCancel.addEventListener('click', closeConfirmationModal);
    closeModal.addEventListener('click', closeConfirmationModal);
    
    // Close modal when clicking outside
    confirmationModal.addEventListener('click', function(e) {
        if (e.target === confirmationModal) {
            closeConfirmationModal();
        }
    });
    
    // Toast close button
    toastClose.addEventListener('click', function() {
        toast.classList.remove('show');
    });
}

// Show Confirmation Modal
function showConfirmationModal(title, message, confirmAction, isDangerous = false) {
    modalTitle.textContent = title;
    modalMessage.innerHTML = message;
    
    // Set confirm button style based on danger level
    if (isDangerous) {
        modalConfirm.className = 'btn btn-danger';
    } else {
        modalConfirm.className = 'btn btn-primary';
    }
    
    // Set confirm action
    modalConfirm.onclick = function() {
        confirmAction();
        closeConfirmationModal();
    };
    
    confirmationModal.classList.add('active');
}

// Close Confirmation Modal
function closeConfirmationModal() {
    confirmationModal.classList.remove('active');
}

// Save All Settings
function saveAllSettings() {
    // Show loading state
    saveSettingsBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Saving...';
    saveSettingsBtn.disabled = true;
    
    // In a real application, you would collect all form data and send to the server
    const settingsData = {
        platformName: document.getElementById('platformName').value,
        platformUrl: document.getElementById('platformUrl').value,
        defaultLanguage: document.getElementById('defaultLanguage').value,
        timezone: document.getElementById('timezone').value,
        platformDescription: document.getElementById('platformDescription').value,
        userRegistration: document.getElementById('userRegistration').checked,
        emailVerification: document.getElementById('emailVerification').checked,
        maintenanceMode: document.getElementById('maintenanceMode').checked,
        primaryColor: document.getElementById('primaryColor').value,
        accentColor: document.getElementById('accentColor').value,
        sessionTimeout: document.getElementById('sessionTimeout').value,
        passwordPolicy: document.getElementById('passwordPolicy').value,
        twoFactorAuth: document.getElementById('twoFactorAuth').checked,
        loginAlerts: document.getElementById('loginAlerts').checked,
        ipWhitelist: document.getElementById('ipWhitelist').checked,
        maxLoginAttempts: document.getElementById('maxLoginAttempts').value,
        smtpHost: document.getElementById('smtpHost').value,
        smtpPort: document.getElementById('smtpPort').value,
        smtpUsername: document.getElementById('smtpUsername').value,
        fromEmail: document.getElementById('fromEmail').value,
        fromName: document.getElementById('fromName').value,
        welcomeEmail: document.getElementById('welcomeEmail').checked,
        passwordResetEmail: document.getElementById('passwordResetEmail').checked,
        newsletter: document.getElementById('newsletter').checked,
        systemAlerts: document.getElementById('systemAlerts').checked,
        backupFrequency: document.getElementById('backupFrequency').value,
        backupRetention: document.getElementById('backupRetention').value,
        apiStatus: document.querySelector('input[name="apiStatus"]:checked').value,
        webhookUrl: document.getElementById('webhookUrl').value,
        googleAnalytics: document.getElementById('googleAnalytics').checked,
        facebookPixel: document.getElementById('facebookPixel').checked,
        stripeIntegration: document.getElementById('stripeIntegration').checked,
        cloudflareIntegration: document.getElementById('cloudflareIntegration').checked
    };
    
    // Simulate API call
    setTimeout(() => {
        // Reset button state
        saveSettingsBtn.innerHTML = '<i class="fas fa-save"></i> Save All Settings';
        saveSettingsBtn.disabled = false;
        
        // Show success message
        showToast('All settings saved successfully!', 'success');
        
        // Log settings (in a real app, this would be sent to the server)
        console.log('Settings saved:', settingsData);
    }, 2000);
}

// Create Backup
function createBackup() {
    showToast('Creating manual backup...', 'info');
    
    // Simulate backup process
    setTimeout(() => {
        showToast('Backup created successfully!', 'success');
    }, 3000);
}

// Regenerate API Key
function regenerateApiKeyAction() {
    // Generate a new API key (in a real app, this would be done on the server)
    const newApiKey = 'ts_sk_' + Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    document.getElementById('apiKey').value = newApiKey;
    
    showToast('API key regenerated successfully!', 'success');
}

// Clear Cache
function clearCache() {
    showToast('Clearing all cached data...', 'info');
    
    // Simulate cache clearing
    setTimeout(() => {
        showToast('All cached data cleared successfully!', 'success');
    }, 2000);
}

// Reset Settings
function resetSettings() {
    showToast('Resetting to default settings...', 'info');
    
    // Simulate reset process
    setTimeout(() => {
        // In a real application, you would reload the page or reset form values
        showToast('Settings reset to default values!', 'success');
    }, 2000);
}

// Delete All Data
function deleteAllData() {
    showToast('Deleting all platform data...', 'error');
    
    // This is a dangerous action, so we'll add extra confirmation
    const finalConfirmation = confirm('FINAL WARNING: This will permanently delete ALL data. This action cannot be undone. Type "DELETE" to confirm.');
    
    if (finalConfirmation) {
        const userInput = prompt('Please type "DELETE" to confirm permanent deletion of all data:');
        
        if (userInput === 'DELETE') {
            // Simulate deletion process
            setTimeout(() => {
                showToast('All platform data has been permanently deleted!', 'error');
                alert('All platform data has been deleted. The system will now shut down.');
                // In a real application, you would redirect to a maintenance page or shut down the system
            }, 3000);
        } else {
            showToast('Data deletion cancelled.', 'info');
        }
    } else {
        showToast('Data deletion cancelled.', 'info');
    }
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
        initializeSystemSettings,
        saveAllSettings,
        showToast
    };
}