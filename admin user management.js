// User Management JavaScript
document.addEventListener('DOMContentLoaded', function() {
    initializeUserManagement();
});

function initializeUserManagement() {
    loadUsersTable();
    initializeEventListeners();
    initializeUserFilters();
}

function loadUsersTable() {
    const users = generateSampleUsers(50);
    const tbody = document.getElementById('usersTableBody');
    
    tbody.innerHTML = users.map(user => `
        <tr>
            <td><input type="checkbox" class="user-checkbox" value="${user.id}"></td>
            <td>${user.id}</td>
            <td>
                <div class="user-info-compact">
                    <img src="${user.avatar}" alt="${user.name}" class="user-avatar-small">
                    <span>${user.name}</span>
                </div>
            </td>
            <td>${user.email}</td>
            <td><span class="user-type-badge ${user.type}">${user.type}</span></td>
            <td><span class="package-badge-table ${user.package}">${user.package}</span></td>
            <td><span class="status-badge ${user.status}">${user.status}</span></td>
            <td>${user.registrationDate}</td>
            <td>${user.lastLogin}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-primary view-user-details" data-id="${user.id}">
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
        </tr>
    `).join('');
}

function generateSampleUsers(count) {
    const users = [];
    const types = ['player', 'scout', 'coach', 'admin'];
    const packages = ['basic', 'bronze', 'silver', 'gold'];
    const statuses = ['active', 'inactive', 'pending', 'suspended'];
    const firstNames = ['John', 'Sarah', 'David', 'Grace', 'Michael', 'Lucy', 'Brian', 'Mary', 'James', 'Elizabeth'];
    const lastNames = ['Kamau', 'Wanjiku', 'Ochieng', 'Akinyi', 'Odhiambo', 'Muthoni', 'Kipchoge', 'Wambui', 'Mwangi', 'Nyong\'o'];
    
    for (let i = 1; i <= count; i++) {
        const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
        const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
        const type = types[Math.floor(Math.random() * types.length)];
        const pkg = packages[Math.floor(Math.random() * packages.length)];
        const status = statuses[Math.floor(Math.random() * statuses.length)];
        
        users.push({
            id: `USR${String(i).padStart(3, '0')}`,
            name: `${firstName} ${lastName}`,
            email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@example.com`,
            type: type,
            package: pkg,
            status: status,
            registrationDate: randomDate(new Date(2023, 0, 1), new Date()).toISOString().split('T')[0],
            lastLogin: randomDate(new Date(2024, 11, 1), new Date()).toISOString().split('T')[0],
            avatar: `https://via.placeholder.com/40x40/1B5E20/FFFFFF?text=${firstName[0]}${lastName[0]}`
        });
    }
    
    return users;
}

function randomDate(start, end) {
    return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
}

function initializeEventListeners() {
    // Add User Modal
    document.getElementById('addUserBtn').addEventListener('click', function() {
        document.getElementById('addUserModal').classList.add('active');
    });
    
    document.getElementById('closeAddUserModal').addEventListener('click', function() {
        document.getElementById('addUserModal').classList.remove('active');
    });
    
    document.getElementById('cancelAddUser').addEventListener('click', function() {
        document.getElementById('addUserModal').classList.remove('active');
    });
    
    // Add User Form
    document.getElementById('addUserForm').addEventListener('submit', function(e) {
        e.preventDefault();
        addNewUser();
    });
    
    // User Details Modal
    document.getElementById('closeUserDetailsModal').addEventListener('click', function() {
        document.getElementById('userDetailsModal').classList.remove('active');
    });
    
    // Select All Checkbox
    document.getElementById('selectAll').addEventListener('change', function() {
        const checkboxes = document.querySelectorAll('.user-checkbox');
        checkboxes.forEach(checkbox => {
            checkbox.checked = this.checked;
        });
    });
    
    // Export Users
    document.getElementById('exportUsersBtn').addEventListener('click', function() {
        exportUsersToCSV();
    });
    
    // Bulk Actions
    document.getElementById('bulkActionsBtn').addEventListener('click', function() {
        showBulkActionsMenu();
    });
    
    // Pagination
    document.getElementById('prevPage').addEventListener('click', function() {
        navigatePage(-1);
    });
    
    document.getElementById('nextPage').addEventListener('click', function() {
        navigatePage(1);
    });
    
    // User action buttons (delegated events)
    document.addEventListener('click', function(e) {
        if (e.target.closest('.view-user-details')) {
            const userId = e.target.closest('.view-user-details').getAttribute('data-id');
            showUserDetails(userId);
        }
        
        if (e.target.closest('.edit-user')) {
            const userId = e.target.closest('.edit-user').getAttribute('data-id');
            editUser(userId);
        }
        
        if (e.target.closest('.delete-user')) {
            const userId = e.target.closest('.delete-user').getAttribute('data-id');
            deleteUser(userId);
        }
    });
}

function initializeUserFilters() {
    const searchInput = document.getElementById('userSearch');
    const typeFilter = document.getElementById('userTypeFilter');
    const statusFilter = document.getElementById('statusFilter');
    const packageFilter = document.getElementById('packageFilter');
    
    [searchInput, typeFilter, statusFilter, packageFilter].forEach(element => {
        element.addEventListener('change', filterUsers);
        element.addEventListener('input', filterUsers);
    });
}

function filterUsers() {
    const searchTerm = document.getElementById('userSearch').value.toLowerCase();
    const typeFilter = document.getElementById('userTypeFilter').value;
    const statusFilter = document.getElementById('statusFilter').value;
    const packageFilter = document.getElementById('packageFilter').value;
    
    const rows = document.querySelectorAll('#usersTableBody tr');
    
    rows.forEach(row => {
        const name = row.cells[2].textContent.toLowerCase();
        const email = row.cells[3].textContent.toLowerCase();
        const type = row.cells[4].querySelector('.user-type-badge').textContent;
        const status = row.cells[6].querySelector('.status-badge').textContent;
        const pkg = row.cells[5].querySelector('.package-badge-table').textContent;
        
        const matchesSearch = name.includes(searchTerm) || email.includes(searchTerm);
        const matchesType = !typeFilter || type === typeFilter;
        const matchesStatus = !statusFilter || status === statusFilter;
        const matchesPackage = !packageFilter || pkg === packageFilter;
        
        row.style.display = matchesSearch && matchesType && matchesStatus && matchesPackage ? '' : 'none';
    });
}

function addNewUser() {
    const form = document.getElementById('addUserForm');
    const formData = new FormData(form);
    
    // Simulate API call
    showToast('Creating new user...', 'info');
    
    setTimeout(() => {
        document.getElementById('addUserModal').classList.remove('active');
        form.reset();
        showToast('User created successfully!', 'success');
        // In real application, reload the table or add the new user
    }, 1500);
}

function showUserDetails(userId) {
    // Simulate fetching user details
    const userDetails = {
        id: userId,
        name: 'John Kamau',
        email: 'john.kamau@example.com',
        type: 'player',
        package: 'gold',
        status: 'active',
        registrationDate: '2024-11-15',
        lastLogin: '2025-01-08 14:30:22',
        phone: '+254712345678',
        location: 'Nairobi, Kenya',
        profileComplete: '85%',
        videosUploaded: 12,
        trainingPlans: 3,
        matchesAttended: 8,
        subscriptionEnd: '2025-04-15',
        lastActivity: '2 hours ago'
    };
    
    const detailsContent = document.getElementById('userDetailsContent');
    detailsContent.innerHTML = `
        <div class="user-details-grid">
            <div class="detail-section">
                <h4>Basic Information</h4>
                <div class="detail-row">
                    <span class="detail-label">Full Name:</span>
                    <span class="detail-value">${userDetails.name}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Email:</span>
                    <span class="detail-value">${userDetails.email}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Phone:</span>
                    <span class="detail-value">${userDetails.phone}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Location:</span>
                    <span class="detail-value">${userDetails.location}</span>
                </div>
            </div>
            
            <div class="detail-section">
                <h4>Account Information</h4>
                <div class="detail-row">
                    <span class="detail-label">User Type:</span>
                    <span class="detail-value"><span class="user-type-badge ${userDetails.type}">${userDetails.type}</span></span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Package:</span>
                    <span class="detail-value"><span class="package-badge-table ${userDetails.package}">${userDetails.package}</span></span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Status:</span>
                    <span class="detail-value"><span class="status-badge ${userDetails.status}">${userDetails.status}</span></span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Profile Completion:</span>
                    <span class="detail-value">${userDetails.profileComplete}</span>
                </div>
            </div>
            
            <div class="detail-section">
                <h4>Activity & Usage</h4>
                <div class="detail-row">
                    <span class="detail-label">Registration Date:</span>
                    <span class="detail-value">${userDetails.registrationDate}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Last Login:</span>
                    <span class="detail-value">${userDetails.lastLogin}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Last Activity:</span>
                    <span class="detail-value">${userDetails.lastActivity}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Videos Uploaded:</span>
                    <span class="detail-value">${userDetails.videosUploaded}</span>
                </div>
            </div>
            
            <div class="detail-section">
                <h4>Subscription & Content</h4>
                <div class="detail-row">
                    <span class="detail-label">Subscription End:</span>
                    <span class="detail-value">${userDetails.subscriptionEnd}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Training Plans:</span>
                    <span class="detail-value">${userDetails.trainingPlans}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Matches Attended:</span>
                    <span class="detail-value">${userDetails.matchesAttended}</span>
                </div>
            </div>
        </div>
        
        <div class="user-actions" style="margin-top: 20px; display: flex; gap: 10px; flex-wrap: wrap;">
            <button class="btn btn-primary">Send Message</button>
            <button class="btn btn-secondary">Edit Profile</button>
            <button class="btn btn-secondary">Reset Password</button>
            <button class="btn btn-danger">Suspend Account</button>
        </div>
    `;
    
    document.getElementById('userDetailsTitle').textContent = `User Details: ${userDetails.name}`;
    document.getElementById('userDetailsModal').classList.add('active');
}

function editUser(userId) {
    showToast(`Editing user ${userId}...`, 'info');
    // In real application, open edit form with user data
}

function deleteUser(userId) {
    if (confirm(`Are you sure you want to delete user ${userId}? This action cannot be undone.`)) {
        showToast(`User ${userId} deleted successfully`, 'success');
        // In real application, make API call to delete user
    }
}

function exportUsersToCSV() {
    showToast('Exporting users data...', 'info');
    // In real application, generate and download CSV file
    setTimeout(() => {
        showToast('Users data exported successfully!', 'success');
    }, 2000);
}

function showBulkActionsMenu() {
    const selectedUsers = document.querySelectorAll('.user-checkbox:checked');
    if (selectedUsers.length === 0) {
        showToast('Please select at least one user', 'warning');
        return;
    }
    
    // Simple bulk actions implementation
    const action = prompt(`Bulk Actions for ${selectedUsers.length} users:\nEnter action (activate, deactivate, delete):`);
    if (action) {
        showToast(`Performing ${action} on ${selectedUsers.length} users...`, 'info');
        // In real application, perform bulk action via API
    }
}

function navigatePage(direction) {
    showToast(`Navigating to ${direction > 0 ? 'next' : 'previous'} page...`, 'info');
    // In real application, implement pagination logic
}

function showToast(message, type = 'info') {
    // Reuse the toast function from admin dashboard
    if (typeof window.showToast === 'function') {
        window.showToast(message, type);
    } else {
        // Fallback simple toast
        alert(`${type.toUpperCase()}: ${message}`);
    }
}