// TalantaScout Admin Dashboard - JavaScript

// DOM Elements
const sidebar = document.getElementById('sidebar');
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const mainContent = document.querySelector('.main-content');
const themeToggle = document.getElementById('themeToggle');
const profileBtn = document.getElementById('profileBtn');
const profileDropdown = document.getElementById('profileDropdown');
const logoutBtn = document.getElementById('logoutBtn');
const logoutDropdown = document.getElementById('logoutDropdown');
const morphOverlay = document.getElementById('morphOverlay');
const userTable = document.getElementById('userTable');
const onlineUsers = document.getElementById('onlineUsers');
const auditTable = document.getElementById('auditTable');
const ticketList = document.getElementById('ticketList');
const userModal = document.getElementById('userModal');
const closeUserModal = document.getElementById('closeUserModal');
const toast = document.getElementById('toast');
const toastClose = document.getElementById('toastClose');
const dashboardDate = document.getElementById('dashboardDate');

// Initialize Dashboard
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all dashboard components
    initializeDashboard();
    
    // Set current date
    dashboardDate.valueAsDate = new Date();
    
    // Simulate loading delay
    setTimeout(() => {
        morphOverlay.classList.add('hidden');
    }, 1500);
});

// Initialize Dashboard Components
function initializeDashboard() {
    // Initialize navigation
    initializeNavigation();
    
    // Initialize theme toggle
    initializeTheme();
    
    // Initialize user management
    initializeUserManagement();
    
    // Initialize lobby
    initializeLobby();
    
    // Initialize audit logs
    initializeAuditLogs();
    
    // Initialize support tickets
    initializeSupportTickets();
    
    // Initialize charts
    initializeCharts();
    
    // Initialize event listeners
    initializeEventListeners();
}

// Initialize Navigation
function initializeNavigation() {
    // Mobile menu toggle
    mobileMenuToggle.addEventListener('click', function() {
        sidebar.classList.toggle('active');
        this.classList.toggle('active');
        this.innerHTML = sidebar.classList.contains('active') ? 
            '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
    });
    
    // Navigation item clicks
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            // Remove active class from all items
            navItems.forEach(nav => nav.parentElement.classList.remove('active'));
            // Add active class to clicked item
            this.parentElement.classList.add('active');
            
            // Close mobile menu on item click
            if (window.innerWidth <= 992) {
                sidebar.classList.remove('active');
                mobileMenuToggle.innerHTML = '<i class="fas fa-bars"></i>';
            }
            
            // Prevent default for demo
            e.preventDefault();
        });
    });
    
    // Profile dropdown
    profileBtn.addEventListener('click', function() {
        profileDropdown.classList.toggle('active');
        this.setAttribute('aria-expanded', profileDropdown.classList.contains('active'));
    });
    
    // Close dropdown when clicking outside
    document.addEventListener('click', function(e) {
        if (!profileBtn.contains(e.target) && !profileDropdown.contains(e.target)) {
            profileDropdown.classList.remove('active');
            profileBtn.setAttribute('aria-expanded', 'false');
        }
    });
}

// Initialize Theme Toggle
function initializeTheme() {
    // Check for saved theme preference or default to 'light'
    const currentTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    updateThemeIcon(currentTheme);
    
    themeToggle.addEventListener('click', function() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
        
        showToast(`Switched to ${newTheme} mode`, 'success');
    });
}

// Update Theme Icon
function updateThemeIcon(theme) {
    const themeIcon = themeToggle.querySelector('.theme-icon');
    themeIcon.className = theme === 'light' ? 'fas fa-moon theme-icon' : 'fas fa-sun theme-icon';
}

// Initialize User Management
function initializeUserManagement() {
    // Sample user data
    const users = [
        {
            id: 'USR001',
            name: 'John Kamau',
            email: 'john.kamau@example.com',
            type: 'player',
            package: 'gold',
            status: 'active',
            registrationDate: '2024-11-15',
            lastLogin: '2025-01-08'
        },
        {
            id: 'USR002',
            name: 'Sarah Wanjiku',
            email: 'sarah.w@example.com',
            type: 'scout',
            package: 'silver',
            status: 'active',
            registrationDate: '2024-10-22',
            lastLogin: '2025-01-07'
        },
        {
            id: 'USR003',
            name: 'Coach Mwangi',
            email: 'coach.mwangi@example.com',
            type: 'coach',
            package: 'bronze',
            status: 'inactive',
            registrationDate: '2024-09-05',
            lastLogin: '2024-12-20'
        },
        {
            id: 'USR004',
            name: 'David Ochieng',
            email: 'david.o@example.com',
            type: 'player',
            package: 'basic',
            status: 'pending',
            registrationDate: '2025-01-05',
            lastLogin: '2025-01-05'
        },
        {
            id: 'USR005',
            name: 'Grace Akinyi',
            email: 'grace.a@example.com',
            type: 'scout',
            package: 'gold',
            status: 'suspended',
            registrationDate: '2024-08-12',
            lastLogin: '2024-12-15'
        }
    ];
    
    // Populate user table
    const tbody = userTable.querySelector('tbody');
    tbody.innerHTML = '';
    
    users.forEach(user => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${user.id}</td>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td><span class="user-type-badge ${user.type}">${user.type}</span></td>
            <td><span class="package-badge-table ${user.package}">${user.package}</span></td>
            <td><span class="status-badge ${user.status}">${user.status}</span></td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-primary view-user" data-id="${user.id}">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn btn-secondary edit-user" data-id="${user.id}">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn btn-danger delete-user" data-id="${user.id}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
    
    // Add event listeners for user actions
    document.querySelectorAll('.view-user').forEach(button => {
        button.addEventListener('click', function() {
            const userId = this.getAttribute('data-id');
            viewUserDetails(userId);
        });
    });
    
    document.querySelectorAll('.edit-user').forEach(button => {
        button.addEventListener('click', function() {
            const userId = this.getAttribute('data-id');
            editUser(userId);
        });
    });
    
    document.querySelectorAll('.delete-user').forEach(button => {
        button.addEventListener('click', function() {
            const userId = this.getAttribute('data-id');
            deleteUser(userId);
        });
    });
}

// Initialize Lobby
function initializeLobby() {
    // Sample online users data
    const onlineUsersData = [
        {
            id: 'USR001',
            name: 'John Kamau',
            type: 'player',
            avatar: 'https://via.placeholder.com/40x40/1B5E20/FFFFFF?text=JK'
        },
        {
            id: 'USR002',
            name: 'Sarah Wanjiku',
            type: 'scout',
            avatar: 'https://via.placeholder.com/40x40/1B5E20/FFFFFF?text=SW'
        },
        {
            id: 'USR006',
            name: 'Michael Odhiambo',
            type: 'player',
            avatar: 'https://via.placeholder.com/40x40/1B5E20/FFFFFF?text=MO'
        },
        {
            id: 'USR007',
            name: 'Lucy Muthoni',
            type: 'coach',
            avatar: 'https://via.placeholder.com/40x40/1B5E20/FFFFFF?text=LM'
        },
        {
            id: 'USR008',
            name: 'Brian Kipchoge',
            type: 'scout',
            avatar: 'https://via.placeholder.com/40x40/1B5E20/FFFFFF?text=BK'
        }
    ];
    
    // Populate online users
    onlineUsers.innerHTML = '';
    
    onlineUsersData.forEach(user => {
        const userElement = document.createElement('div');
        userElement.className = 'online-user';
        userElement.innerHTML = `
            <img src="${user.avatar}" alt="${user.name}" class="user-avatar">
            <div class="user-info">
                <div class="user-name">${user.name}</div>
                <div class="user-type">${user.type}</div>
            </div>
            <div class="online-indicator"></div>
        `;
        onlineUsers.appendChild(userElement);
    });
}

// Initialize Audit Logs
function initializeAuditLogs() {
    // Sample audit logs data
    const auditLogs = [
        {
            timestamp: '2025-01-08 14:30:22',
            user: 'Admin User',
            action: 'User Created',
            resource: 'USR009',
            ip: '192.168.1.100',
            status: 'success'
        },
        {
            timestamp: '2025-01-08 13:45:10',
            user: 'Sarah Wanjiku',
            action: 'Profile Updated',
            resource: 'USR002',
            ip: '41.89.64.23',
            status: 'success'
        },
        {
            timestamp: '2025-01-08 12:15:05',
            user: 'John Kamau',
            action: 'Login Attempt',
            resource: 'Authentication',
            ip: '102.215.120.45',
            status: 'failed'
        },
        {
            timestamp: '2025-01-08 11:20:33',
            user: 'System',
            action: 'Database Backup',
            resource: 'System',
            ip: '127.0.0.1',
            status: 'success'
        },
        {
            timestamp: '2025-01-08 10:05:17',
            user: 'Coach Mwangi',
            action: 'Content Upload',
            resource: 'Training Video',
            ip: '196.201.214.78',
            status: 'success'
        }
    ];
    
    // Populate audit table
    const tbody = auditTable.querySelector('tbody');
    tbody.innerHTML = '';
    
    auditLogs.forEach(log => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${log.timestamp}</td>
            <td>${log.user}</td>
            <td>${log.action}</td>
            <td>${log.resource}</td>
            <td>${log.ip}</td>
            <td><span class="status-badge ${log.status}">${log.status}</span></td>
        `;
        tbody.appendChild(row);
    });
}

// Initialize Support Tickets
function initializeSupportTickets() {
    // Sample support tickets data
    const tickets = [
        {
            id: 'TKT001',
            title: 'Cannot upload training video',
            user: 'John Kamau',
            date: '2025-01-07',
            status: 'open'
        },
        {
            id: 'TKT002',
            title: 'Payment verification issue',
            user: 'Sarah Wanjiku',
            date: '2025-01-06',
            status: 'pending'
        },
        {
            id: 'TKT003',
            title: 'Account access problem',
            user: 'David Ochieng',
            date: '2025-01-05',
            status: 'closed'
        },
        {
            id: 'TKT004',
            title: 'Feature request: Video annotations',
            user: 'Coach Mwangi',
            date: '2025-01-04',
            status: 'open'
        }
    ];
    
    // Populate ticket list
    ticketList.innerHTML = '';
    
    tickets.forEach(ticket => {
        const ticketElement = document.createElement('div');
        ticketElement.className = 'ticket-item';
        ticketElement.innerHTML = `
            <div class="ticket-info">
                <div class="ticket-title">${ticket.title}</div>
                <div class="ticket-meta">${ticket.user} • ${ticket.date}</div>
            </div>
            <span class="ticket-status ${ticket.status}">${ticket.status}</span>
        `;
        ticketList.appendChild(ticketElement);
    });
}

// Initialize Charts
function initializeCharts() {
    // This is a placeholder for actual chart implementation
    // In a real application, you would use a library like Chart.js
    
    const userActivityChart = document.getElementById('userActivityChart');
    const revenueChart = document.getElementById('revenueChart');
    
    // Create simple placeholder charts with CSS
    userActivityChart.innerHTML = `
        <div style="display: flex; align-items: end; justify-content: space-around; height: 100%; padding: 20px;">
            <div style="width: 30px; background: var(--primary-color); height: 40%;"></div>
            <div style="width: 30px; background: var(--primary-color); height: 60%;"></div>
            <div style="width: 30px; background: var(--primary-color); height: 80%;"></div>
            <div style="width: 30px; background: var(--primary-color); height: 70%;"></div>
            <div style="width: 30px; background: var(--primary-color); height: 90%;"></div>
            <div style="width: 30px; background: var(--primary-color); height: 50%;"></div>
            <div style="width: 30px; background: var(--primary-color); height: 75%;"></div>
        </div>
        <div style="text-align: center; color: var(--text-light); font-size: 0.8rem; padding: 10px;">
            User Activity Chart (Last 7 Days)
        </div>
    `;
    
    revenueChart.innerHTML = `
        <div style="display: flex; align-items: end; justify-content: space-around; height: 100%; padding: 20px;">
            <div style="width: 30px; background: var(--accent-color); height: 30%;"></div>
            <div style="width: 30px; background: var(--accent-color); height: 45%;"></div>
            <div style="width: 30px; background: var(--accent-color); height: 60%;"></div>
            <div style="width: 30px; background: var(--accent-color); height: 75%;"></div>
            <div style="width: 30px; background: var(--accent-color); height: 65%;"></div>
            <div style="width: 30px; background: var(--accent-color); height: 80%;"></div>
            <div style="width: 30px; background: var(--accent-color); height: 90%;"></div>
        </div>
        <div style="text-align: center; color: var(--text-light); font-size: 0.8rem; padding: 10px;">
            Revenue Trends (Last 7 Days)
        </div>
    `;
}

// Initialize Event Listeners
function initializeEventListeners() {
    // Logout buttons
    logoutBtn.addEventListener('click', handleLogout);
    logoutDropdown.addEventListener('click', handleLogout);
    
    // User modal
    closeUserModal.addEventListener('click', function() {
        userModal.classList.remove('active');
    });
    
    // Close modal when clicking outside
    userModal.addEventListener('click', function(e) {
        if (e.target === userModal) {
            userModal.classList.remove('active');
        }
    });
    
    // Toast close button
    toastClose.addEventListener('click', function() {
        toast.classList.remove('show');
    });
    
    // Date filter change
    dashboardDate.addEventListener('change', function() {
        showToast(`Dashboard updated for ${this.value}`, 'info');
    });
}

// View User Details
function viewUserDetails(userId) {
    // In a real application, you would fetch user details from an API
    const userDetails = {
        id: userId,
        name: 'John Kamau',
        email: 'john.kamau@example.com',
        type: 'player',
        package: 'gold',
        status: 'active',
        registrationDate: '2024-11-15',
        lastLogin: '2025-01-08 14:30:22',
        profileComplete: '85%',
        videosUploaded: 12,
        trainingPlans: 3,
        subscriptionEnd: '2025-04-15'
    };
    
    const userDetailsElement = document.getElementById('userDetails');
    userDetailsElement.innerHTML = `
        <div class="user-detail-grid">
            <div class="detail-item">
                <span class="detail-label">User ID:</span>
                <span class="detail-value">${userDetails.id}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Full Name:</span>
                <span class="detail-value">${userDetails.name}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Email:</span>
                <span class="detail-value">${userDetails.email}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">User Type:</span>
                <span class="detail-value"><span class="user-type-badge ${userDetails.type}">${userDetails.type}</span></span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Package:</span>
                <span class="detail-value"><span class="package-badge-table ${userDetails.package}">${userDetails.package}</span></span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Status:</span>
                <span class="detail-value"><span class="status-badge ${userDetails.status}">${userDetails.status}</span></span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Registration Date:</span>
                <span class="detail-value">${userDetails.registrationDate}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Last Login:</span>
                <span class="detail-value">${userDetails.lastLogin}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Profile Completion:</span>
                <span class="detail-value">${userDetails.profileComplete}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Videos Uploaded:</span>
                <span class="detail-value">${userDetails.videosUploaded}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Training Plans:</span>
                <span class="detail-value">${userDetails.trainingPlans}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Subscription End:</span>
                <span class="detail-value">${userDetails.subscriptionEnd}</span>
            </div>
        </div>
        <div class="user-actions" style="margin-top: 20px; display: flex; gap: 10px;">
            <button class="btn btn-primary">Send Message</button>
            <button class="btn btn-secondary">Edit Profile</button>
            <button class="btn btn-danger">Suspend Account</button>
        </div>
    `;
    
    document.getElementById('userModalTitle').textContent = `User Details: ${userDetails.name}`;
    userModal.classList.add('active');
}

// Edit User
function editUser(userId) {
    showToast(`Edit user ${userId} - This would open an edit form in a real application`, 'info');
}

// Delete User
function deleteUser(userId) {
    if (confirm(`Are you sure you want to delete user ${userId}? This action cannot be undone.`)) {
        showToast(`User ${userId} deleted successfully`, 'success');
        // In a real application, you would make an API call to delete the user
    }
}

// Handle Logout
function handleLogout() {
    showToast('Logging out...', 'info');
    
    // Simulate logout process
    setTimeout(() => {
        // In a real application, you would clear authentication tokens and redirect
        alert('You have been logged out successfully. In a real application, this would redirect to the login page.');
    }, 1500);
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
        initializeDashboard,
        showToast,
        viewUserDetails
    };
}