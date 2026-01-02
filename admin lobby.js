// Lobby Management JavaScript
document.addEventListener('DOMContentLoaded', function() {
    initializeLobby();
});

function initializeLobby() {
    loadOnlineUsers();
    loadActiveConversations();
    loadLiveSessions();
    loadModerationAlerts();
    initializeEventListeners();
    startRealTimeUpdates();
}

function loadOnlineUsers() {
    const onlineUsers = generateSampleOnlineUsers(12);
    const grid = document.getElementById('onlineUsersGrid');
    
    grid.innerHTML = onlineUsers.map(user => `
        <div class="online-user-card" data-user-id="${user.id}">
            <img src="${user.avatar}" alt="${user.name}" class="user-avatar-medium">
            <div class="user-details">
                <div class="user-name">${user.name}</div>
                <div class="user-meta">
                    <span class="user-type">${user.type}</span>
                    <span class="user-package">${user.package}</span>
                    <div class="user-status">
                        <div class="status-indicator ${user.status}"></div>
                        <span>${user.status}</span>
                    </div>
                </div>
            </div>
            <div class="user-actions">
                <button class="btn btn-primary view-user" data-user-id="${user.id}">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="btn btn-secondary message-user" data-user-id="${user.id}">
                    <i class="fas fa-comment"></i>
                </button>
            </div>
        </div>
    `).join('');
    
    document.getElementById('onlineUsersCount').textContent = onlineUsers.length;
}

function generateSampleOnlineUsers(count) {
    const users = [];
    const types = ['player', 'scout', 'coach'];
    const packages = ['basic', 'bronze', 'silver', 'gold'];
    const statuses = ['online', 'away', 'busy'];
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
            type: type,
            package: pkg,
            status: status,
            avatar: `https://via.placeholder.com/50x50/1B5E20/FFFFFF?text=${firstName[0]}${lastName[0]}`,
            lastActivity: `${Math.floor(Math.random() * 60)} minutes ago`
        });
    }
    
    return users;
}

function loadActiveConversations() {
    const conversations = generateSampleConversations(8);
    const list = document.getElementById('conversationsList');
    
    list.innerHTML = conversations.map(conv => `
        <div class="conversation-item" data-conversation-id="${conv.id}">
            <div class="conversation-avatars">
                ${conv.participants.map((p, index) => `
                    <img src="${p.avatar}" alt="${p.name}" class="conversation-avatar" style="z-index: ${conv.participants.length - index};">
                `).join('')}
            </div>
            <div class="conversation-info">
                <div class="conversation-participants">
                    ${conv.participants.map(p => p.name).join(', ')}
                </div>
                <div class="conversation-preview">${conv.lastMessage}</div>
            </div>
            <div class="conversation-meta">
                <div class="conversation-time">${conv.lastActivity}</div>
                ${conv.unread > 0 ? `<div class="conversation-unread">${conv.unread}</div>` : ''}
            </div>
        </div>
    `).join('');
    
    document.getElementById('activeConversations').textContent = conversations.length;
}

function generateSampleConversations(count) {
    const conversations = [];
    const messages = [
        "Hello! I'm interested in your training program.",
        "Can we schedule a video call to discuss?",
        "The match footage looks great!",
        "What are your availability for trials?",
        "I've reviewed your profile and I'm impressed.",
        "Let me know when you're available for assessment."
    ];
    
    for (let i = 1; i <= count; i++) {
        const participants = [
            {
                name: `User ${i}A`,
                avatar: `https://via.placeholder.com/40x40/1B5E20/FFFFFF?text=U${i}A`
            },
            {
                name: `User ${i}B`,
                avatar: `https://via.placeholder.com/40x40/1B5E20/FFFFFF?text=U${i}B`
            }
        ];
        
        conversations.push({
            id: `CONV${String(i).padStart(3, '0')}`,
            participants: participants,
            lastMessage: messages[Math.floor(Math.random() * messages.length)],
            lastActivity: `${Math.floor(Math.random() * 60)}m ago`,
            unread: Math.random() > 0.7 ? Math.floor(Math.random() * 5) + 1 : 0
        });
    }
    
    return conversations;
}

function loadLiveSessions() {
    const sessions = generateSampleSessions(4);
    const grid = document.getElementById('sessionsGrid');
    
    grid.innerHTML = sessions.map(session => `
        <div class="session-card" data-session-id="${session.id}">
            <div class="session-header">
                <div class="session-host">
                    <img src="${session.host.avatar}" alt="${session.host.name}" class="session-host-avatar">
                    <div class="session-title">${session.title}</div>
                </div>
                <div class="session-participants">
                    ${session.participants} participants
                </div>
                <div class="session-live-badge">LIVE</div>
            </div>
            <div class="session-content">
                <div class="session-description">${session.description}</div>
                <div class="session-actions">
                    <button class="btn btn-primary join-session" data-session-id="${session.id}">
                        <i class="fas fa-play"></i> Join
                    </button>
                    <button class="btn btn-secondary monitor-session" data-session-id="${session.id}">
                        <i class="fas fa-eye"></i> Monitor
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    document.getElementById('liveSessions').textContent = sessions.length;
}

function generateSampleSessions(count) {
    const sessions = [];
    const titles = [
        "Technical Skills Training",
        "Match Analysis Session",
        "Scouting Assessment",
        "Fitness Coaching",
        "Tactical Discussion",
        "Recruitment Meeting"
    ];
    
    const descriptions = [
        "Live training session focusing on ball control and passing accuracy",
        "Analyzing recent match footage and player performance",
        "Scouting new talent and reviewing player profiles",
        "Fitness assessment and training program discussion",
        "Team tactics and strategy planning session"
    ];
    
    for (let i = 1; i <= count; i++) {
        sessions.push({
            id: `SESS${String(i).padStart(3, '0')}`,
            title: titles[Math.floor(Math.random() * titles.length)],
            description: descriptions[Math.floor(Math.random() * descriptions.length)],
            host: {
                name: `Coach ${i}`,
                avatar: `https://via.placeholder.com/32x32/1B5E20/FFFFFF?text=C${i}`
            },
            participants: Math.floor(Math.random() * 20) + 1,
            duration: `${Math.floor(Math.random() * 120)} minutes`
        });
    }
    
    return sessions;
}

function loadModerationAlerts() {
    const alerts = generateSampleAlerts(6);
    const list = document.getElementById('alertsList');
    
    list.innerHTML = alerts.map(alert => `
        <div class="alert-item ${alert.type}" data-alert-id="${alert.id}">
            <div class="alert-icon">
                <i class="fas ${alert.icon}"></i>
            </div>
            <div class="alert-content">
                <div class="alert-title">${alert.title}</div>
                <div class="alert-description">${alert.description}</div>
                <div class="alert-meta">
                    <span>Reported by: ${alert.reportedBy}</span>
                    <span>Time: ${alert.time}</span>
                </div>
            </div>
            <div class="alert-actions">
                <button class="btn btn-primary resolve-alert" data-alert-id="${alert.id}">
                    Resolve
                </button>
                <button class="btn btn-secondary investigate-alert" data-alert-id="${alert.id}">
                    Investigate
                </button>
            </div>
        </div>
    `).join('');
    
    document.getElementById('moderationAlerts').textContent = alerts.length;
}

function generateSampleAlerts(count) {
    const alerts = [];
    const types = ['warning', 'danger', 'info'];
    const icons = {
        'warning': 'fa-exclamation-triangle',
        'danger': 'fa-skull-crossbones',
        'info': 'fa-info-circle'
    };
    
    const alertTitles = [
        "Inappropriate Language",
        "Spam Detection",
        "Suspicious Activity",
        "Content Violation",
        "Harassment Report",
        "Fake Profile Suspected"
    ];
    
    const descriptions = [
        "User reported for using offensive language in chat",
        "Multiple spam messages detected from this user",
        "Unusual login patterns detected",
        "Uploaded content violates platform guidelines",
        "User reported for harassment behavior",
        "Profile information appears to be fabricated"
    ];
    
    for (let i = 1; i <= count; i++) {
        const type = types[Math.floor(Math.random() * types.length)];
        const titleIndex = Math.floor(Math.random() * alertTitles.length);
        
        alerts.push({
            id: `ALERT${String(i).padStart(3, '0')}`,
            type: type,
            icon: icons[type],
            title: alertTitles[titleIndex],
            description: descriptions[titleIndex],
            reportedBy: `User${Math.floor(Math.random() * 1000)}`,
            time: `${Math.floor(Math.random() * 60)} minutes ago`,
            severity: type === 'danger' ? 'High' : type === 'warning' ? 'Medium' : 'Low'
        });
    }
    
    return alerts;
}

function initializeEventListeners() {
    // Refresh buttons
    document.getElementById('refreshOnlineUsers').addEventListener('click', loadOnlineUsers);
    document.getElementById('refreshConversations').addEventListener('click', loadActiveConversations);
    document.getElementById('refreshSessions').addEventListener('click', loadLiveSessions);
    document.getElementById('refreshAlerts').addEventListener('click', loadModerationAlerts);
    
    // Broadcast modal
    document.getElementById('broadcastMessage').addEventListener('click', function() {
        document.getElementById('broadcastModal').classList.add('active');
    });
    
    document.getElementById('closeBroadcastModal').addEventListener('click', function() {
        document.getElementById('broadcastModal').classList.remove('active');
    });
    
    document.getElementById('cancelBroadcast').addEventListener('click', function() {
        document.getElementById('broadcastModal').classList.remove('active');
    });
    
    // Broadcast form
    document.getElementById('broadcastForm').addEventListener('submit', function(e) {
        e.preventDefault();
        sendBroadcast();
    });
    
    // Clear alerts
    document.getElementById('clearAlerts').addEventListener('click', function() {
        if (confirm('Are you sure you want to clear all moderation alerts?')) {
            document.getElementById('alertsList').innerHTML = '';
            document.getElementById('moderationAlerts').textContent = '0';
            showToast('All alerts cleared successfully', 'success');
        }
    });
    
    // Delegated event listeners
    document.addEventListener('click', function(e) {
        // View user details
        if (e.target.closest('.view-user')) {
            const userId = e.target.closest('.view-user').getAttribute('data-user-id');
            showUserDetails(userId);
        }
        
        // Message user
        if (e.target.closest('.message-user')) {
            const userId = e.target.closest('.message-user').getAttribute('data-user-id');
            messageUser(userId);
        }
        
        // Join session
        if (e.target.closest('.join-session')) {
            const sessionId = e.target.closest('.join-session').getAttribute('data-session-id');
            joinSession(sessionId);
        }
        
        // Monitor session
        if (e.target.closest('.monitor-session')) {
            const sessionId = e.target.closest('.monitor-session').getAttribute('data-session-id');
            monitorSession(sessionId);
        }
        
        // Resolve alert
        if (e.target.closest('.resolve-alert')) {
            const alertId = e.target.closest('.resolve-alert').getAttribute('data-alert-id');
            resolveAlert(alertId);
        }
        
        // Investigate alert
        if (e.target.closest('.investigate-alert')) {
            const alertId = e.target.closest('.investigate-alert').getAttribute('data-alert-id');
            investigateAlert(alertId);
        }
    });
}

function sendBroadcast() {
    const form = document.getElementById('broadcastForm');
    const formData = new FormData(form);
    
    const broadcastData = {
        type: formData.get('broadcastType'),
        message: formData.get('broadcastMessage'),
        audience: formData.get('broadcastAudience')
    };
    
    showToast(`Sending broadcast to ${broadcastData.audience}...`, 'info');
    
    setTimeout(() => {
        document.getElementById('broadcastModal').classList.remove('active');
        form.reset();
        showToast('Broadcast sent successfully!', 'success');
    }, 1500);
}

function showUserDetails(userId) {
    // Simulate fetching user details
    showToast(`Loading details for user ${userId}...`, 'info');
    // In real application, open user details modal
}

function messageUser(userId) {
    showToast(`Opening chat with user ${userId}...`, 'info');
    // In real application, open chat interface
}

function joinSession(sessionId) {
    showToast(`Joining session ${sessionId}...`, 'info');
    // In real application, redirect to session
}

function monitorSession(sessionId) {
    showToast(`Monitoring session ${sessionId}...`, 'info');
    // In real application, open monitoring interface
}

function resolveAlert(alertId) {
    const alertElement = document.querySelector(`[data-alert-id="${alertId}"]`);
    if (alertElement) {
        alertElement.remove();
        updateAlertsCount();
        showToast(`Alert ${alertId} resolved successfully`, 'success');
    }
}

function investigateAlert(alertId) {
    showToast(`Investigating alert ${alertId}...`, 'info');
    // In real application, open investigation interface
}

function updateAlertsCount() {
    const alerts = document.querySelectorAll('.alert-item');
    document.getElementById('moderationAlerts').textContent = alerts.length;
}

function startRealTimeUpdates() {
    // Simulate real-time updates
    setInterval(() => {
        // Randomly update online users count
        const currentCount = parseInt(document.getElementById('onlineUsersCount').textContent);
        const change = Math.floor(Math.random() * 5) - 2; // -2 to +2
        const newCount = Math.max(0, currentCount + change);
        document.getElementById('onlineUsersCount').textContent = newCount;
        
        // Occasionally add new alerts
        if (Math.random() < 0.1) { // 10% chance every interval
            addRandomAlert();
        }
    }, 10000); // Update every 10 seconds
}

function addRandomAlert() {
    const alerts = generateSampleAlerts(1);
    const list = document.getElementById('alertsList');
    
    list.insertAdjacentHTML('afterbegin', `
        <div class="alert-item ${alerts[0].type}" data-alert-id="${alerts[0].id}">
            <div class="alert-icon">
                <i class="fas ${alerts[0].icon}"></i>
            </div>
            <div class="alert-content">
                <div class="alert-title">${alerts[0].title}</div>
                <div class="alert-description">${alerts[0].description}</div>
                <div class="alert-meta">
                    <span>Reported by: ${alerts[0].reportedBy}</span>
                    <span>Time: Just now</span>
                </div>
            </div>
            <div class="alert-actions">
                <button class="btn btn-primary resolve-alert" data-alert-id="${alerts[0].id}">
                    Resolve
                </button>
                <button class="btn btn-secondary investigate-alert" data-alert-id="${alerts[0].id}">
                    Investigate
                </button>
            </div>
        </div>
    `);
    
    updateAlertsCount();
    showToast('New moderation alert received', 'warning');
}

function showToast(message, type = 'info') {
    if (typeof window.showToast === 'function') {
        window.showToast(message, type);
    } else {
        alert(`${type.toUpperCase()}: ${message}`);
    }
}