// Subscription Control JavaScript
document.addEventListener('DOMContentLoaded', function() {
    initializeSubscriptionControl();
});

function initializeSubscriptionControl() {
    loadSubscriptionPackages();
    loadActiveSubscriptions();
    initializeRevenueCharts();
    initializeEventListeners();
}

function loadSubscriptionPackages() {
    const packages = generateSamplePackages();
    const grid = document.getElementById('packagesGrid');
    
    grid.innerHTML = packages.map(pkg => `
        <div class="package-card ${pkg.popular ? 'popular' : ''}">
            <div class="package-header">
                <div class="package-name">${pkg.name}</div>
                <div class="package-tier ${pkg.tier}">${pkg.tier}</div>
                <div class="package-pricing">
                    <div class="package-price">KSh ${pkg.monthlyPrice.toLocaleString()}</div>
                    <div class="package-period">per month</div>
                    ${pkg.yearlySavings > 0 ? `
                        <div class="package-savings">
                            Save ${pkg.yearlySavings}% yearly
                        </div>
                    ` : ''}
                </div>
            </div>
            <div class="package-features">
                <ul class="feature-list">
                    ${pkg.features.map(feature => `
                        <li class="feature-item ${feature.included ? '' : 'disabled'}">
                            <i class="fas ${feature.included ? 'fa-check' : 'fa-times'}"></i>
                            <span class="feature-text">${feature.name}</span>
                        </li>
                    `).join('')}
                </ul>
            </div>
            <div class="package-actions">
                <button class="btn btn-primary edit-package" data-package-id="${pkg.id}">
                    <i class="fas fa-edit"></i> Edit
                </button>
                <button class="btn btn-secondary manage-package" data-package-id="${pkg.id}">
                    <i class="fas fa-cog"></i> Manage
                </button>
                ${!pkg.active ? `
                    <button class="btn btn-success activate-package" data-package-id="${pkg.id}">
                        <i class="fas fa-play"></i> Activate
                    </button>
                ` : `
                    <button class="btn btn-danger deactivate-package" data-package-id="${pkg.id}">
                        <i class="fas fa-pause"></i> Deactivate
                    </button>
                `}
            </div>
        </div>
    `).join('');
}

function generateSamplePackages() {
    return [
        {
            id: 'pkg_basic',
            name: 'Basic Plan',
            tier: 'basic',
            monthlyPrice: 500,
            yearlyPrice: 5000,
            yearlySavings: 17,
            active: true,
            popular: false,
            features: [
                { name: 'Video Uploads (5 per month)', included: true },
                { name: 'Basic Profile', included: true },
                { name: 'Match Statistics', included: true },
                { name: 'Scout Messaging', included: false },
                { name: 'Advanced Analytics', included: false },
                { name: 'Priority Support', included: false }
            ]
        },
        {
            id: 'pkg_bronze',
            name: 'Bronze Plan',
            tier: 'bronze',
            monthlyPrice: 1200,
            yearlyPrice: 12000,
            yearlySavings: 17,
            active: true,
            popular: false,
            features: [
                { name: 'Video Uploads (20 per month)', included: true },
                { name: 'Enhanced Profile', included: true },
                { name: 'Match Statistics', included: true },
                { name: 'Scout Messaging', included: true },
                { name: 'Basic Analytics', included: true },
                { name: 'Priority Support', included: false }
            ]
        },
        {
            id: 'pkg_silver',
            name: 'Silver Plan',
            tier: 'silver',
            monthlyPrice: 2500,
            yearlyPrice: 24000,
            yearlySavings: 20,
            active: true,
            popular: true,
            features: [
                { name: 'Unlimited Video Uploads', included: true },
                { name: 'Professional Profile', included: true },
                { name: 'Advanced Statistics', included: true },
                { name: 'Direct Scout Access', included: true },
                { name: 'Advanced Analytics', included: true },
                { name: 'Priority Support', included: true }
            ]
        },
        {
            id: 'pkg_gold',
            name: 'Gold Plan',
            tier: 'gold',
            monthlyPrice: 5000,
            yearlyPrice: 48000,
            yearlySavings: 20,
            active: true,
            popular: false,
            features: [
                { name: 'Unlimited Video Uploads', included: true },
                { name: 'Premium Profile', included: true },
                { name: 'Professional Statistics', included: true },
                { name: 'Scout Direct Access', included: true },
                { name: 'Premium Analytics', included: true },
                { name: '24/7 Priority Support', included: true },
                { name: 'Live Training Sessions', included: true }
            ]
        }
    ];
}

function loadActiveSubscriptions() {
    const subscriptions = generateSampleSubscriptions(20);
    const tbody = document.getElementById('subscriptionsTableBody');
    
    tbody.innerHTML = subscriptions.map(sub => `
        <tr>
            <td>
                <div class="user-info-compact">
                    <img src="${sub.user.avatar}" alt="${sub.user.name}" class="user-avatar-small">
                    <div>
                        <div class="user-name">${sub.user.name}</div>
                        <div class="user-email">${sub.user.email}</div>
                    </div>
                </div>
            </td>
            <td>
                <span class="package-badge-table ${sub.package.tier}">${sub.package.name}</span>
            </td>
            <td>${sub.startDate}</td>
            <td>${sub.endDate}</td>
            <td>
                <span class="status-badge ${sub.status}">${sub.status}</span>
            </td>
            <td>KSh ${sub.amount.toLocaleString()}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-primary edit-subscription" data-subscription-id="${sub.id}">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn btn-secondary renew-subscription" data-subscription-id="${sub.id}">
                        <i class="fas fa-sync-alt"></i>
                    </button>
                    <button class="btn btn-danger cancel-subscription" data-subscription-id="${sub.id}">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

function generateSampleSubscriptions(count) {
    const subscriptions = [];
    const packages = [
        { id: 'pkg_basic', name: 'Basic', tier: 'basic' },
        { id: 'pkg_bronze', name: 'Bronze', tier: 'bronze' },
        { id: 'pkg_silver', name: 'Silver', tier: 'silver' },
        { id: 'pkg_gold', name: 'Gold', tier: 'gold' }
    ];
    
    const statuses = ['active', 'pending', 'expired', 'cancelled'];
    const firstNames = ['John', 'Sarah', 'David', 'Grace', 'Michael', 'Lucy', 'Brian', 'Mary'];
    const lastNames = ['Kamau', 'Wanjiku', 'Ochieng', 'Akinyi', 'Odhiambo', 'Muthoni', 'Kipchoge', 'Wambui'];
    
    for (let i = 1; i <= count; i++) {
        const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
        const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
        const pkg = packages[Math.floor(Math.random() * packages.length)];
        const status = statuses[Math.floor(Math.random() * statuses.length)];
        
        const startDate = new Date();
        startDate.setMonth(startDate.getMonth() - Math.floor(Math.random() * 12));
        
        const endDate = new Date(startDate);
        endDate.setFullYear(endDate.getFullYear() + 1);
        
        let amount = 0;
        switch (pkg.tier) {
            case 'basic': amount = 500; break;
            case 'bronze': amount = 1200; break;
            case 'silver': amount = 2500; break;
            case 'gold': amount = 5000; break;
        }
        
        subscriptions.push({
            id: `sub_${String(i).padStart(3, '0')}`,
            user: {
                name: `${firstName} ${lastName}`,
                email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@example.com`,
                avatar: `https://via.placeholder.com/40x40/1B5E20/FFFFFF?text=${firstName[0]}${lastName[0]}`
            },
            package: pkg,
            startDate: startDate.toISOString().split('T')[0],
            endDate: endDate.toISOString().split('T')[0],
            status: status,
            amount: amount,
            paymentMethod: 'M-Pesa',
            autoRenew: Math.random() > 0.3
        });
    }
    
    return subscriptions;
}

function initializeRevenueCharts() {
    // Revenue by Package Chart
    const revenueByPackageChart = document.getElementById('revenueByPackageChart');
    revenueByPackageChart.innerHTML = `
        <div style="display: flex; align-items: end; justify-content: space-around; height: 100%; padding: 20px;">
            <div style="width: 40px; background: var(--primary-color); height: 30%;" title="Basic: KSh 45,000"></div>
            <div style="width: 40px; background: var(--primary-light); height: 50%;" title="Bronze: KSh 78,000"></div>
            <div style="width: 40px; background: var(--accent-color); height: 80%;" title="Silver: KSh 125,000"></div>
            <div style="width: 40px; background: var(--accent-dark); height: 65%;" title="Gold: KSh 98,000"></div>
        </div>
        <div style="text-align: center; color: var(--text-light); font-size: 0.8rem; padding: 10px;">
            Revenue Distribution by Package
        </div>
    `;
    
    // Subscription Growth Chart
    const subscriptionGrowthChart = document.getElementById('subscriptionGrowthChart');
    subscriptionGrowthChart.innerHTML = `
        <div style="display: flex; align-items: end; justify-content: space-around; height: 100%; padding: 20px;">
            <div style="width: 20px; background: var(--success-color); height: 40%;"></div>
            <div style="width: 20px; background: var(--success-color); height: 55%;"></div>
            <div style="width: 20px; background: var(--success-color); height: 65%;"></div>
            <div style="width: 20px; background: var(--success-color); height: 75%;"></div>
            <div style="width: 20px; background: var(--success-color); height: 85%;"></div>
            <div style="width: 20px; background: var(--success-color); height: 95%;"></div>
            <div style="width: 20px; background: var(--success-color); height: 100%;"></div>
        </div>
        <div style="text-align: center; color: var(--text-light); font-size: 0.8rem; padding: 10px;">
            Subscription Growth (Last 7 Months)
        </div>
    `;
}

function initializeEventListeners() {
    // Add Package Modal
    document.getElementById('addPackageBtn').addEventListener('click', function() {
        document.getElementById('addPackageModal').classList.add('active');
    });
    
    document.getElementById('closeAddPackageModal').addEventListener('click', function() {
        document.getElementById('addPackageModal').classList.remove('active');
    });
    
    document.getElementById('cancelAddPackage').addEventListener('click', function() {
        document.getElementById('addPackageModal').classList.remove('active');
    });
    
    // Add Package Form
    document.getElementById('addPackageForm').addEventListener('submit', function(e) {
        e.preventDefault();
        addNewPackage();
    });
    
    // Export Subscriptions
    document.getElementById('exportSubscriptions').addEventListener('click', function() {
        exportSubscriptionsData();
    });
    
    // Refresh Pending
    document.getElementById('refreshPending').addEventListener('click', function() {
        refreshPendingActions();
    });
    
    // Revenue Period Filter
    document.getElementById('revenuePeriod').addEventListener('change', function() {
        updateRevenueCharts(this.value);
    });
    
    // Subscription Search
    document.getElementById('subscriptionSearch').addEventListener('input', function() {
        filterSubscriptions(this.value);
    });
    
    // Delegated event listeners for package actions
    document.addEventListener('click', function(e) {
        // Edit Package
        if (e.target.closest('.edit-package')) {
            const packageId = e.target.closest('.edit-package').getAttribute('data-package-id');
            editPackage(packageId);
        }
        
        // Manage Package
        if (e.target.closest('.manage-package')) {
            const packageId = e.target.closest('.manage-package').getAttribute('data-package-id');
            managePackage(packageId);
        }
        
        // Activate/Deactivate Package
        if (e.target.closest('.activate-package')) {
            const packageId = e.target.closest('.activate-package').getAttribute('data-package-id');
            activatePackage(packageId);
        }
        
        if (e.target.closest('.deactivate-package')) {
            const packageId = e.target.closest('.deactivate-package').getAttribute('data-package-id');
            deactivatePackage(packageId);
        }
        
        // Subscription actions
        if (e.target.closest('.edit-subscription')) {
            const subscriptionId = e.target.closest('.edit-subscription').getAttribute('data-subscription-id');
            editSubscription(subscriptionId);
        }
        
        if (e.target.closest('.renew-subscription')) {
            const subscriptionId = e.target.closest('.renew-subscription').getAttribute('data-subscription-id');
            renewSubscription(subscriptionId);
        }
        
        if (e.target.closest('.cancel-subscription')) {
            const subscriptionId = e.target.closest('.cancel-subscription').getAttribute('data-subscription-id');
            cancelSubscription(subscriptionId);
        }
        
        // Pending actions
        if (e.target.closest('.view-pending')) {
            const card = e.target.closest('.pending-card');
            const title = card.querySelector('h4').textContent;
            viewPendingActions(title);
        }
    });
}

function addNewPackage() {
    const form = document.getElementById('addPackageForm');
    const formData = new FormData(form);
    
    const packageData = {
        name: formData.get('packageName'),
        tier: formData.get('packageTier'),
        monthlyPrice: parseFloat(formData.get('monthlyPrice')),
        yearlyPrice: parseFloat(formData.get('yearlyPrice')),
        description: formData.get('packageDescription'),
        features: Array.from(formData.getAll('features'))
    };
    
    showToast('Creating new subscription package...', 'info');
    
    setTimeout(() => {
        document.getElementById('addPackageModal').classList.remove('active');
        form.reset();
        showToast('Package created successfully!', 'success');
        // In real application, reload packages or add new package to grid
    }, 1500);
}

function editPackage(packageId) {
    showToast(`Editing package: ${packageId}`, 'info');
    // In real application, open edit modal with package data
}

function managePackage(packageId) {
    showToast(`Managing package: ${packageId}`, 'info');
    // In real application, open package management interface
}

function activatePackage(packageId) {
    if (confirm(`Are you sure you want to activate package ${packageId}?`)) {
        showToast(`Package ${packageId} activated successfully`, 'success');
        // In real application, make API call to activate package
    }
}

function deactivatePackage(packageId) {
    if (confirm(`Are you sure you want to deactivate package ${packageId}?`)) {
        showToast(`Package ${packageId} deactivated successfully`, 'success');
        // In real application, make API call to deactivate package
    }
}

function editSubscription(subscriptionId) {
    showToast(`Editing subscription: ${subscriptionId}`, 'info');
    // In real application, open edit modal with subscription data
}

function renewSubscription(subscriptionId) {
    if (confirm(`Renew subscription ${subscriptionId}?`)) {
        showToast(`Subscription ${subscriptionId} renewed successfully`, 'success');
        // In real application, make API call to renew subscription
    }
}

function cancelSubscription(subscriptionId) {
    if (confirm(`Are you sure you want to cancel subscription ${subscriptionId}?`)) {
        showToast(`Subscription ${subscriptionId} cancelled successfully`, 'success');
        // In real application, make API call to cancel subscription
    }
}

function exportSubscriptionsData() {
    showToast('Exporting subscriptions data...', 'info');
    // In real application, generate and download CSV/Excel file
    setTimeout(() => {
        showToast('Subscriptions data exported successfully!', 'success');
    }, 2000);
}

function refreshPendingActions() {
    showToast('Refreshing pending actions...', 'info');
    // In real application, fetch updated pending actions data
    setTimeout(() => {
        showToast('Pending actions updated!', 'success');
    }, 1000);
}

function updateRevenueCharts(period) {
    showToast(`Updating revenue charts for ${period}...`, 'info');
    // In real application, fetch and update chart data based on period
}

function filterSubscriptions(searchTerm) {
    const rows = document.querySelectorAll('#subscriptionsTableBody tr');
    const term = searchTerm.toLowerCase();
    
    rows.forEach(row => {
        const userName = row.cells[0].textContent.toLowerCase();
        const userEmail = row.cells[0].querySelector('.user-email').textContent.toLowerCase();
        const packageName = row.cells[1].textContent.toLowerCase();
        
        const matches = userName.includes(term) || userEmail.includes(term) || packageName.includes(term);
        row.style.display = matches ? '' : 'none';
    });
}

function viewPendingActions(actionType) {
    showToast(`Viewing details for: ${actionType}`, 'info');
    // In real application, open detailed view for the specific pending action type
}

function showToast(message, type = 'info') {
    if (typeof window.showToast === 'function') {
        window.showToast(message, type);
    } else {
        alert(`${type.toUpperCase()}: ${message}`);
    }
}