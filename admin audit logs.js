// Audit Logs JavaScript
document.addEventListener('DOMContentLoaded', function() {
    initializeAuditLogs();
});

let realTimeMode = false;
let realTimeInterval = null;
let currentPage = 1;
const logsPerPage = 50;
let selectedLogs = new Set();

function initializeAuditLogs() {
    loadAuditLogs();
    loadSecurityAlerts();
    initializeEventListeners();
    initializeLogStatistics();
}

function loadAuditLogs() {
    const logs = generateSampleLogs(1247);
    const startIndex = (currentPage - 1) * logsPerPage;
    const endIndex = startIndex + logsPerPage;
    const currentLogs = logs.slice(startIndex, endIndex);
    
    const tbody = document.getElementById('auditLogsBody');
    
    tbody.innerHTML = currentLogs.map(log => `
        <tr data-log-id="${log.id}">
            <td><input type="checkbox" class="log-checkbox" value="${log.id}"></td>
            <td>${log.timestamp}</td>
            <td>
                <div class="user-info-compact">
                    <img src="${log.user.avatar}" alt="${log.user.name}" class="user-avatar-small">
                    <span>${log.user.name}</span>
                </div>
            </td>
            <td>${log.action}</td>
            <td>${log.resource}</td>
            <td>${log.ipAddress}</td>
            <td><span class="severity-badge ${log.severity}">${log.severity}</span></td>
            <td><span class="status-badge ${log.status}">${log.status}</span></td>
            <td>${log.details}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-primary view-log" data-log-id="${log.id}">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn btn-secondary investigate-log" data-log-id="${log.id}">
                        <i class="fas fa-search"></i>
                    </button>
                    <button class="btn btn-danger flag-log" data-log-id="${log.id}">
                        <i class="fas fa-flag"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
    
    // Update pagination info
    document.getElementById('currentPage').textContent = `${startIndex + 1}-${Math.min(endIndex, logs.length)}`;
    document.getElementById('totalLogs').textContent = logs.length.toLocaleString();
    document.getElementById('page-number').textContent = `Page ${currentPage}`;
}

function generateSampleLogs(count) {
    const logs = [];
    const actions = [
        'User Login', 'User Logout', 'Profile Update', 'Password Change',
        'Content Upload', 'Content Delete', 'Subscription Purchase',
        'Payment Failed', 'Admin Action', 'System Backup'
    ];
    const resources = [
        'User Profile', 'Video Content', 'Training Plan', 'Payment System',
        'Admin Panel', 'Database', 'File Storage', 'API Gateway'
    ];
    const severities = ['info', 'warning', 'error', 'critical'];
    const statuses = ['success', 'failed', 'pending'];
    const firstNames = ['John', 'Sarah', 'David', 'Grace', 'Michael', 'Lucy'];
    const lastNames = ['Kamau', 'Wanjiku', 'Ochieng', 'Akinyi', 'Odhiambo', 'Muthoni'];
    
    for (let i = 1; i <= count; i++) {
        const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
        const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
        const action = actions[Math.floor(Math.random() * actions.length)];
        const resource = resources[Math.floor(Math.random() * resources.length)];
        const severity = severities[Math.floor(Math.random() * severities.length)];
        const status = statuses[Math.floor(Math.random() * statuses.length)];
        
        // Generate random timestamp within last 30 days
        const timestamp = new Date();
        timestamp.setDate(timestamp.getDate() - Math.floor(Math.random() * 30));
        timestamp.setHours(Math.floor(Math.random() * 24));
        timestamp.setMinutes(Math.floor(Math.random() * 60));
        
        logs.push({
            id: `log_${String(i).padStart(6, '0')}`,
            timestamp: timestamp.toISOString().replace('T', ' ').substring(0, 19),
            user: {
                name: `${firstName} ${lastName}`,
                email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@example.com`,
                avatar: `https://via.placeholder.com/32x32/1B5E20/FFFFFF?text=${firstName[0]}${lastName[0]}`,
                type: Math.random() > 0.7 ? 'admin' : 'user'
            },
            action: action,
            resource: resource,
            ipAddress: `192.168.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
            severity: severity,
            status: status,
            details: action === 'User Login' ? 'Successful authentication' : 
                     action === 'Payment Failed' ? 'Insufficient funds' :
                     action === 'Content Upload' ? 'Video file: training_drill_1.mp4' :
                     'Operation completed',
            userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
            sessionId: `session_${Math.random().toString(36).substr(2, 9)}`,
            location: Math.random() > 0.3 ? 'Nairobi, Kenya' : 'Unknown'
        });
    }
    
    // Sort by timestamp (newest first)
    return logs.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
}

function loadSecurityAlerts() {
    const alerts = generateSampleAlerts(8);
    const grid = document.getElementById('securityAlertsGrid');
    
    grid.innerHTML = alerts.map(alert => `
        <div class="alert-card ${alert.priority}" data-alert-id="${alert.id}">
            <div class="alert-icon">
                <i class="fas ${alert.icon}"></i>
            </div>
            <div class="alert-content">
                <div class="alert-title">${alert.title}</div>
                <div class="alert-description">${alert.description}</div>
                <div class="alert-meta">
                    <span>Detected: ${alert.detected}</span>
                    <span>Source: ${alert.source}</span>
                    <span>Count: ${alert.count}</span>
                </div>
            </div>
            <div class="alert-actions">
                <button class="btn btn-primary acknowledge-alert" data-alert-id="${alert.id}">
                    <i class="fas fa-check"></i> Ack
                </button>
                <button class="btn btn-secondary investigate-alert" data-alert-id="${alert.id}">
                    <i class="fas fa-search"></i> Investigate
                </button>
                <button class="btn btn-danger block-source" data-alert-id="${alert.id}">
                    <i class="fas fa-ban"></i> Block
                </button>
            </div>
        </div>
    `).join('');
}

function generateSampleAlerts(count) {
    const alerts = [];
    const priorities = ['critical', 'high', 'medium', 'low'];
    const icons = {
        'critical': 'fa-skull-crossbones',
        'high': 'fa-exclamation-triangle',
        'medium': 'fa-exclamation-circle',
        'low': 'fa-info-circle'
    };
    
    const alertTemplates = [
        {
            title: 'Multiple Failed Login Attempts',
            description: '15 failed login attempts detected from IP 102.215.120.45 within 5 minutes',
            source: '102.215.120.45'
        },
        {
            title: 'Suspicious File Upload',
            description: 'User uploaded executable file with potential security risk',
            source: 'User: john_doe'
        },
        {
            title: 'Brute Force Attack Detected',
            description: 'Rapid succession of authentication attempts from multiple IPs',
            source: 'Multiple IPs'
        },
        {
            title: 'Data Export Anomaly',
            description: 'Unusual large data export activity detected',
            source: 'User: admin_user'
        }
    ];
    
    for (let i = 1; i <= count; i++) {
        const template = alertTemplates[Math.floor(Math.random() * alertTemplates.length)];
        const priority = priorities[Math.floor(Math.random() * priorities.length)];
        
        const detected = new Date();
        detected.setMinutes(detected.getMinutes() - Math.floor(Math.random() * 120));
        
        alerts.push({
            id: `alert_${String(i).padStart(4, '0')}`,
            title: template.title,
            description: template.description,
            priority: priority,
            icon: icons[priority],
            source: template.source,
            detected: detected.toISOString().replace('T', ' ').substring(0, 16),
            count: Math.floor(Math.random() * 20) + 1
        });
    }
    
    return alerts;
}

function initializeLogStatistics() {
    // Initialize chart visualizations
    initializeLogVolumeChart();
    initializeEventTypeChart();
    initializeSeverityChart();
}

function initializeLogVolumeChart() {
    const chart = document.getElementById('logVolumeChart');
    chart.innerHTML = `
        <div style="display: flex; align-items: end; justify-content: space-around; height: 100%; padding: 10px;">
            <div style="width: 8px; background: var(--primary-color); height: 60%;"></div>
            <div style="width: 8px; background: var(--primary-color); height: 75%;"></div>
            <div style="width: 8px; background: var(--primary-color); height: 45%;"></div>
            <div style="width: 8px; background: var(--primary-color); height: 90%;"></div>
            <div style="width: 8px; background: var(--primary-color); height: 65%;"></div>
            <div style="width: 8px; background: var(--primary-color); height: 80%;"></div>
            <div style="width: 8px; background: var(--primary-color); height: 70%;"></div>
        </div>
    `;
}

function initializeEventTypeChart() {
    const chart = document.getElementById('eventTypeChart');
    chart.innerHTML = `
        <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; gap: 5px;">
            <div style="width: 60px; height: 10px; background: var(--primary-color); border-radius: 2px;"></div>
            <div style="width: 40px; height: 10px; background: var(--primary-light); border-radius: 2px;"></div>
            <div style="width: 30px; height: 10px; background: var(--accent-color); border-radius: 2px;"></div>
        </div>
    `;
}

function initializeSeverityChart() {
    const chart = document.getElementById('severityChart');
    chart.innerHTML = `
        <div style="display: flex; align-items: end; justify-content: space-around; height: 100%; padding: 10px;">
            <div style="width: 12px; background: var(--info-color); height: 65%;"></div>
            <div style="width: 12px; background: var(--warning-color); height: 20%;"></div>
            <div style="width: 12px; background: var(--error-color); height: 10%;"></div>
            <div style="width: 12px; background: #c2185b; height: 5%;"></div>
        </div>
    `;
}

function initializeEventListeners() {
    // Real-time Toggle
    document.getElementById('realTimeToggle').addEventListener('click', toggleRealTimeMode);
    document.getElementById('closeRealTimeAlert').addEventListener('click', hideRealTimeAlert);
    
    // Export Logs
    document.getElementById('exportLogs').addEventListener('click', showExportModal);
    
    // Clear Logs
    document.getElementById('clearLogs').addEventListener('click', showClearLogsModal);
    
    // Generate Report
    document.getElementById('generateAuditReport').addEventListener('click', generateAuditReport);
    
    // Date Filter
    document.getElementById('dateFilter').addEventListener('change', function() {
        if (this.value === 'custom') {
            showCustomDateModal();
        } else {
            applyDateFilter(this.value);
        }
    });
    
    // Search and Filters
    document.getElementById('auditSearch').addEventListener('input', filterLogs);
    document.getElementById('logTypeFilter').addEventListener('change', filterLogs);
    document.getElementById('severityFilter').addEventListener('change', filterLogs);
    
    // Pagination
    document.getElementById('prevPage').addEventListener('click', goToPrevPage);
    document.getElementById('nextPage').addEventListener('click', goToNextPage);
    
    // Select All Checkbox
    document.getElementById('selectAllLogs').addEventListener('change', function() {
        const checkboxes = document.querySelectorAll('.log-checkbox');
        checkboxes.forEach(checkbox => {
            checkbox.checked = this.checked;
            if (this.checked) {
                selectedLogs.add(checkbox.value);
            } else {
                selectedLogs.delete(checkbox.value);
            }
        });
        updateBulkActionsState();
    });
    
    // Individual Checkboxes
    document.addEventListener('change', function(e) {
        if (e.target.classList.contains('log-checkbox')) {
            const logId = e.target.value;
            if (e.target.checked) {
                selectedLogs.add(logId);
            } else {
                selectedLogs.delete(logId);
            }
            updateBulkActionsState();
        }
    });
    
    // Refresh Buttons
    document.getElementById('refreshAlerts').addEventListener('click', loadSecurityAlerts);
    document.getElementById('refreshStats').addEventListener('click', refreshStatistics);
    
    // Acknowledge All Alerts
    document.getElementById('acknowledgeAllAlerts').addEventListener('click', acknowledgeAllAlerts);
    
    // View Detailed Stats
    document.getElementById('viewDetailedStats').addEventListener('click', viewDetailedStatistics);
    
    // Custom Date Modal
    document.getElementById('closeCustomDateModal').addEventListener('click', function() {
        document.getElementById('customDateModal').classList.remove('active');
    });
    
    document.getElementById('cancelCustomDate').addEventListener('click', function() {
        document.getElementById('customDateModal').classList.remove('active');
        document.getElementById('dateFilter').value = '24h';
    });
    
    document.getElementById('customDateForm').addEventListener('submit', function(e) {
        e.preventDefault();
        applyCustomDateRange();
    });
    
    // Clear Logs Modal
    document.getElementById('closeClearLogsModal').addEventListener('click', function() {
        document.getElementById('clearLogsModal').classList.remove('active');
    });
    
    document.getElementById('cancelClearLogs').addEventListener('click', function() {
        document.getElementById('clearLogsModal').classList.remove('active');
    });
    
    document.getElementById('clearLogsForm').addEventListener('submit', function(e) {
        e.preventDefault();
        clearOldLogs();
    });
    
    // Export Logs Modal
    document.getElementById('closeExportLogsModal').addEventListener('click', function() {
        document.getElementById('exportLogsModal').classList.remove('active');
    });
    
    document.getElementById('cancelExport').addEventListener('click', function() {
        document.getElementById('exportLogsModal').classList.remove('active');
    });
    
    document.getElementById('exportLogsForm').addEventListener('submit', function(e) {
        e.preventDefault();
        exportSelectedLogs();
    });
    
    // Log Details Modal
    document.getElementById('closeLogDetailsModal').addEventListener('click', function() {
        document.getElementById('logDetailsModal').classList.remove('active');
    });
    
    document.getElementById('copyLogDetails').addEventListener('click', copyLogDetails);
    document.getElementById('exportSingleLog').addEventListener('click', exportSingleLog);
    
    // Delegated event listeners for log actions
    document.addEventListener('click', function(e) {
        // View Log Details
        if (e.target.closest('.view-log')) {
            const logId = e.target.closest('.view-log').getAttribute('data-log-id');
            viewLogDetails(logId);
        }
        
        // Investigate Log
        if (e.target.closest('.investigate-log')) {
            const logId = e.target.closest('.investigate-log').getAttribute('data-log-id');
            investigateLog(logId);
        }
        
        // Flag Log
        if (e.target.closest('.flag-log')) {
            const logId = e.target.closest('.flag-log').getAttribute('data-log-id');
            flagLog(logId);
        }
        
        // Alert Actions
        if (e.target.closest('.acknowledge-alert')) {
            const alertId = e.target.closest('.acknowledge-alert').getAttribute('data-alert-id');
            acknowledgeAlert(alertId);
        }
        
        if (e.target.closest('.investigate-alert')) {
            const alertId = e.target.closest('.investigate-alert').getAttribute('data-alert-id');
            investigateAlert(alertId);
        }
        
        if (e.target.closest('.block-source')) {
            const alertId = e.target.closest('.block-source').getAttribute('data-alert-id');
            blockSource(alertId);
        }
    });
    
    // Close modals when clicking outside
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal-overlay')) {
            e.target.classList.remove('active');
        }
    });
}

function toggleRealTimeMode() {
    const button = document.getElementById('realTimeToggle');
    const alertBanner = document.getElementById('realTimeAlert');
    
    if (!realTimeMode) {
        // Enable real-time mode
        realTimeMode = true;
        button.innerHTML = '<i class="fas fa-pause"></i> Pause Live';
        button.classList.remove('btn-primary');
        button.classList.add('btn-warning');
        
        alertBanner.style.display = 'flex';
        
        // Start real-time updates
        realTimeInterval = setInterval(updateRealTimeLogs, 5000);
        showToast('Real-time monitoring enabled', 'success');
    } else {
        // Disable real-time mode
        realTimeMode = false;
        button.innerHTML = '<i class="fas fa-play"></i> Live Mode';
        button.classList.remove('btn-warning');
        button.classList.add('btn-primary');
        
        alertBanner.style.display = 'none';
        
        // Stop real-time updates
        clearInterval(realTimeInterval);
        showToast('Real-time monitoring disabled', 'info');
    }
}

function hideRealTimeAlert() {
    document.getElementById('realTimeAlert').style.display = 'none';
    toggleRealTimeMode(); // This will disable real-time mode
}

function updateRealTimeLogs() {
    if (!realTimeMode) return;
    
    // Simulate new log entries
    const newLogs = generateSampleLogs(Math.floor(Math.random() * 5) + 1);
    const tbody = document.getElementById('auditLogsBody');
    
    // Add new logs at the top
    newLogs.forEach(log => {
        const newRow = document.createElement('tr');
        newRow.className = 'new-log-entry';
        newRow.innerHTML = `
            <td><input type="checkbox" class="log-checkbox" value="${log.id}"></td>
            <td>${log.timestamp}</td>
            <td>
                <div class="user-info-compact">
                    <img src="${log.user.avatar}" alt="${log.user.name}" class="user-avatar-small">
                    <span>${log.user.name}</span>
                </div>
            </td>
            <td>${log.action}</td>
            <td>${log.resource}</td>
            <td>${log.ipAddress}</td>
            <td><span class="severity-badge ${log.severity}">${log.severity}</span></td>
            <td><span class="status-badge ${log.status}">${log.status}</span></td>
            <td>${log.details}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-primary view-log" data-log-id="${log.id}">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn btn-secondary investigate-log" data-log-id="${log.id}">
                        <i class="fas fa-search"></i>
                    </button>
                    <button class="btn btn-danger flag-log" data-log-id="${log.id}">
                        <i class="fas fa-flag"></i>
                    </button>
                </div>
            </td>
        `;
        
        tbody.insertBefore(newRow, tbody.firstChild);
    });
    
    // Remove old rows if we have too many
    const rows = tbody.querySelectorAll('tr');
    if (rows.length > 100) {
        for (let i = 100; i < rows.length; i++) {
            tbody.removeChild(rows[i]);
        }
    }
    
    // Update overview numbers
    updateOverviewNumbers();
    
    // Flash animation for new entries
    document.querySelectorAll('.new-log-entry').forEach(row => {
        row.style.backgroundColor = 'var(--bg-success)';
        setTimeout(() => {
            row.style.backgroundColor = '';
            row.classList.remove('new-log-entry');
        }, 2000);
    });
}

function updateOverviewNumbers() {
    // Update total logs count with random increase
    const totalLogsElement = document.querySelector('.overview-card:nth-child(1) .overview-number');
    const currentTotal = parseInt(totalLogsElement.textContent.replace(',', ''));
    const increase = Math.floor(Math.random() * 5) + 1;
    totalLogsElement.textContent = (currentTotal + increase).toLocaleString();
    
    // Update security events with occasional new events
    if (Math.random() > 0.7) {
        const securityEventsElement = document.querySelector('.overview-card:nth-child(2) .overview-number');
        const currentEvents = parseInt(securityEventsElement.textContent);
        securityEventsElement.textContent = (currentEvents + 1).toLocaleString();
    }
}

function showExportModal() {
    document.getElementById('exportLogsModal').classList.add('active');
}

function showClearLogsModal() {
    document.getElementById('clearLogsModal').classList.add('active');
}

function showCustomDateModal() {
    // Set default dates (last 24 hours)
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - 1);
    
    document.getElementById('startDate').value = startDate.toISOString().slice(0, 16);
    document.getElementById('endDate').value = endDate.toISOString().slice(0, 16);
    
    document.getElementById('customDateModal').classList.add('active');
}

function applyDateFilter(range) {
    showToast(`Applying date filter: ${range}`, 'info');
    // In real implementation, this would filter the logs
    setTimeout(() => {
        loadAuditLogs();
        showToast('Date filter applied successfully', 'success');
    }, 500);
}

function applyCustomDateRange() {
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;
    
    showToast(`Applying custom date range: ${startDate} to ${endDate}`, 'info');
    
    setTimeout(() => {
        document.getElementById('customDateModal').classList.remove('active');
        loadAuditLogs();
        showToast('Custom date range applied successfully!', 'success');
    }, 1000);
}

function filterLogs() {
    const searchTerm = document.getElementById('auditSearch').value.toLowerCase();
    const logType = document.getElementById('logTypeFilter').value;
    const severity = document.getElementById('severityFilter').value;
    
    showToast('Applying filters...', 'info');
    
    // In real implementation, this would filter the logs
    setTimeout(() => {
        loadAuditLogs();
        showToast('Filters applied successfully', 'success');
    }, 500);
}

function goToPrevPage() {
    if (currentPage > 1) {
        currentPage--;
        loadAuditLogs();
        showToast(`Navigated to page ${currentPage}`, 'info');
    }
}

function goToNextPage() {
    currentPage++;
    loadAuditLogs();
    showToast(`Navigated to page ${currentPage}`, 'info');
}

function updateBulkActionsState() {
    // Enable/disable bulk actions based on selection
    const hasSelection = selectedLogs.size > 0;
    // In real implementation, this would enable/disable bulk action buttons
}

function acknowledgeAllAlerts() {
    const alerts = document.querySelectorAll('.alert-card');
    if (alerts.length === 0) {
        showToast('No alerts to acknowledge', 'warning');
        return;
    }
    
    if (confirm(`Acknowledge all ${alerts.length} security alerts?`)) {
        showToast(`Acknowledging ${alerts.length} alerts...`, 'info');
        
        alerts.forEach(alert => {
            alert.remove();
        });
        
        showToast('All alerts acknowledged successfully', 'success');
    }
}

function refreshStatistics() {
    showToast('Refreshing log statistics...', 'info');
    
    setTimeout(() => {
        initializeLogStatistics();
        showToast('Statistics updated successfully', 'success');
    }, 1000);
}

function viewDetailedStatistics() {
    showToast('Opening detailed analytics dashboard...', 'info');
    // In real implementation, this would open a detailed analytics view
}

function clearOldLogs() {
    const olderThan = document.getElementById('clearOlderThan').value;
    const backup = document.getElementById('backupBeforeClear').checked;
    
    showToast(`Clearing logs older than ${olderThan}...`, 'warning');
    
    setTimeout(() => {
        document.getElementById('clearLogsModal').classList.remove('active');
        
        if (backup) {
            showToast('Backup created and old logs cleared successfully', 'success');
        } else {
            showToast('Old logs cleared successfully', 'success');
        }
        
        // Reload logs to reflect changes
        loadAuditLogs();
    }, 2000);
}

function exportSelectedLogs() {
    const format = document.getElementById('exportFormat').value;
    const range = document.getElementById('exportRange').value;
    const fields = Array.from(document.querySelectorAll('input[name="exportFields"]:checked'))
                       .map(input => input.value);
    
    showToast(`Exporting logs in ${format} format...`, 'info');
    
    setTimeout(() => {
        document.getElementById('exportLogsModal').classList.remove('active');
        document.getElementById('exportLogsForm').reset();
        showToast(`Logs exported successfully in ${format} format! Download will start shortly.`, 'success');
        
        // Simulate download
        setTimeout(() => {
            showToast('Export download completed!', 'success');
        }, 2000);
    }, 3000);
}

function generateAuditReport() {
    showToast('Generating comprehensive audit report...', 'info');
    
    // Simulate report generation
    setTimeout(() => {
        showToast('Audit report generated successfully! Preparing download...', 'success');
        
        // Simulate download
        setTimeout(() => {
            showToast('Audit report downloaded successfully!', 'success');
        }, 2000);
    }, 3000);
}

function viewLogDetails(logId) {
    // Simulate fetching log details
    const log = {
        id: logId,
        timestamp: '2024-01-08 14:30:22',
        user: {
            name: 'John Kamau',
            email: 'john.kamau@example.com',
            type: 'user',
            userId: 'USR001'
        },
        action: 'User Login',
        resource: 'Authentication System',
        ipAddress: '192.168.1.100',
        severity: 'info',
        status: 'success',
        details: 'Successful user authentication',
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        sessionId: 'session_a1b2c3d4e5',
        location: 'Nairobi, Kenya',
        additionalData: {
            loginMethod: 'password',
            twoFactor: false,
            device: 'Desktop'
        }
    };
    
    const detailsContent = document.getElementById('logDetailsContent');
    detailsContent.innerHTML = `
        <div class="log-details-grid">
            <div class="detail-section">
                <h4>Basic Information</h4>
                <div class="detail-item">
                    <span class="detail-label">Log ID:</span>
                    <span class="detail-value">${log.id}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Timestamp:</span>
                    <span class="detail-value">${log.timestamp}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Severity:</span>
                    <span class="detail-value"><span class="severity-badge ${log.severity}">${log.severity}</span></span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Status:</span>
                    <span class="detail-value"><span class="status-badge ${log.status}">${log.status}</span></span>
                </div>
            </div>
            
            <div class="detail-section">
                <h4>User Information</h4>
                <div class="detail-item">
                    <span class="detail-label">User Name:</span>
                    <span class="detail-value">${log.user.name}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Email:</span>
                    <span class="detail-value">${log.user.email}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">User Type:</span>
                    <span class="detail-value">${log.user.type}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">User ID:</span>
                    <span class="detail-value">${log.user.userId}</span>
                </div>
            </div>
            
            <div class="detail-section">
                <h4>Action Details</h4>
                <div class="detail-item">
                    <span class="detail-label">Action:</span>
                    <span class="detail-value">${log.action}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Resource:</span>
                    <span class="detail-value">${log.resource}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Details:</span>
                    <span class="detail-value">${log.details}</span>
                </div>
            </div>
            
            <div class="detail-section">
                <h4>Technical Information</h4>
                <div class="detail-item">
                    <span class="detail-label">IP Address:</span>
                    <span class="detail-value">${log.ipAddress}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Location:</span>
                    <span class="detail-value">${log.location}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">User Agent:</span>
                    <span class="detail-value">${log.userAgent}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Session ID:</span>
                    <span class="detail-value">${log.sessionId}</span>
                </div>
            </div>
        </div>
        
        <div class="detail-section">
            <h4>Additional Data</h4>
            <div class="json-viewer">${JSON.stringify(log.additionalData, null, 2)}</div>
        </div>
        
        <div class="log-actions" style="margin-top: 20px; display: flex; gap: 10px; flex-wrap: wrap;">
            <button class="btn btn-primary" onclick="investigateRelatedLogs('${log.id}')">
                <i class="fas fa-search"></i> Investigate Related Logs
            </button>
            <button class="btn btn-secondary" onclick="viewUserActivity('${log.user.userId}')">
                <i class="fas fa-user"></i> View User Activity
            </button>
            <button class="btn btn-danger" onclick="blockIP('${log.ipAddress}')">
                <i class="fas fa-ban"></i> Block IP Address
            </button>
        </div>
    `;
    
    document.getElementById('logDetailsTitle').textContent = `Audit Log Details: ${log.action}`;
    document.getElementById('logDetailsModal').classList.add('active');
}

function investigateLog(logId) {
    showToast(`Investigating log: ${logId}`, 'info');
    viewLogDetails(logId);
}

function flagLog(logId) {
    if (confirm(`Flag log ${logId} for further investigation?`)) {
        showToast(`Log ${logId} flagged successfully`, 'success');
        // In real implementation, this would mark the log for investigation
    }
}

function acknowledgeAlert(alertId) {
    const alert = document.querySelector(`[data-alert-id="${alertId}"]`);
    if (alert) {
        alert.remove();
        showToast(`Alert ${alertId} acknowledged`, 'success');
    }
}

function investigateAlert(alertId) {
    showToast(`Investigating alert: ${alertId}`, 'info');
    // In real implementation, this would open investigation tools
}

function blockSource(alertId) {
    const alert = document.querySelector(`[data-alert-id="${alertId}"]`);
    const source = alert.querySelector('.alert-meta span:nth-child(2)').textContent.replace('Source: ', '');
    
    if (confirm(`Block source: ${source}?`)) {
        showToast(`Source ${source} blocked successfully`, 'success');
        alert.remove();
    }
}

function copyLogDetails() {
    // Simulate copying log details to clipboard
    showToast('Log details copied to clipboard', 'success');
}

function exportSingleLog() {
    showToast('Exporting single log entry...', 'info');
    
    setTimeout(() => {
        showToast('Log entry exported successfully', 'success');
    }, 1000);
}

// Additional action functions for log details
function investigateRelatedLogs(logId) {
    showToast(`Investigating logs related to: ${logId}`, 'info');
}

function viewUserActivity(userId) {
    showToast(`Viewing activity for user: ${userId}`, 'info');
}

function blockIP(ipAddress) {
    if (confirm(`Block IP address: ${ipAddress}?`)) {
        showToast(`IP address ${ipAddress} blocked successfully`, 'success');
    }
}

function showToast(message, type = 'info') {
    if (typeof window.showToast === 'function') {
        window.showToast(message, type);
    } else {
        // Fallback implementation
        const toast = document.getElementById('toast');
        const toastMessage = toast.querySelector('.toast-message');
        const toastIcon = toast.querySelector('.toast-icon');
        
        toastMessage.textContent = message;
        toast.className = `toast ${type}`;
        
        let iconClass = 'fas fa-info-circle';
        if (type === 'success') iconClass = 'fas fa-check-circle';
        if (type === 'error') iconClass = 'fas fa-exclamation-circle';
        if (type === 'warning') iconClass = 'fas fa-exclamation-triangle';
        
        toastIcon.className = `toast-icon ${iconClass}`;
        toast.classList.add('show');
        
        setTimeout(() => {
            toast.classList.remove('show');
        }, 5000);
    }
}

// Add CSS for new log entries animation
const animationStyles = document.createElement('style');
animationStyles.textContent = `
    .new-log-entry {
        animation: highlight 2s ease-in-out;
    }
    
    @keyframes highlight {
        0% { background-color: var(--bg-success); }
        100% { background-color: transparent; }
    }
    
    .btn-warning {
        background: linear-gradient(135deg, #FF9800, #FF5722);
        color: white;
    }
    
    .btn-warning:hover {
        background: linear-gradient(135deg, #F57C00, #E64A19);
        transform: translateY(-2px);
    }
`;
document.head.appendChild(animationStyles);