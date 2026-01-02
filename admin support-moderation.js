// Support & Moderation JavaScript
document.addEventListener('DOMContentLoaded', function() {
    initializeSupportModeration();
});

let selectedTickets = new Set();
let currentView = 'list';
let aiChatHistory = [];

function initializeSupportModeration() {
    loadSupportTickets();
    loadModerationQueue();
    loadUserReports();
    initializeEventListeners();
    initializeQuickActions();
}

function loadSupportTickets() {
    const tickets = generateSampleTickets(45);
    
    if (currentView === 'list') {
        renderTicketsList(tickets);
    } else {
        renderTicketsKanban(tickets);
    }
}

function generateSampleTickets(count) {
    const tickets = [];
    const priorities = ['urgent', 'high', 'medium', 'low'];
    const types = ['technical', 'billing', 'feature', 'bug'];
    const statuses = ['open', 'pending', 'resolved', 'closed'];
    const subjects = [
        'Cannot upload training videos',
        'Payment not processing',
        'Feature request: Video annotations',
        'App crashing on login',
        'Subscription renewal issue',
        'Profile picture not updating',
        'Video playback quality poor',
        'Forgot password reset not working'
    ];
    const firstNames = ['John', 'Sarah', 'David', 'Grace', 'Michael', 'Lucy'];
    const lastNames = ['Kamau', 'Wanjiku', 'Ochieng', 'Akinyi', 'Odhiambo', 'Muthoni'];
    
    for (let i = 1; i <= count; i++) {
        const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
        const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
        const priority = priorities[Math.floor(Math.random() * priorities.length)];
        const type = types[Math.floor(Math.random() * types.length)];
        const status = statuses[Math.floor(Math.random() * statuses.length)];
        const subject = subjects[Math.floor(Math.random() * subjects.length)];
        
        // Generate random timestamp within last 7 days
        const created = new Date();
        created.setDate(created.getDate() - Math.floor(Math.random() * 7));
        created.setHours(Math.floor(Math.random() * 24));
        created.setMinutes(Math.floor(Math.random() * 60));
        
        const updated = new Date(created);
        updated.setHours(updated.getHours() + Math.floor(Math.random() * 48));
        
        tickets.push({
            id: `TKT${String(i).padStart(4, '0')}`,
            subject: subject,
            description: `User is experiencing issues with: ${subject.toLowerCase()}. They have tried basic troubleshooting steps but the issue persists.`,
            priority: priority,
            type: type,
            status: status,
            created: created.toISOString().replace('T', ' ').substring(0, 16),
            updated: updated.toISOString().replace('T', ' ').substring(0, 16),
            user: {
                name: `${firstName} ${lastName}`,
                email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@example.com`,
                avatar: `https://via.placeholder.com/40x40/1B5E20/FFFFFF?text=${firstName[0]}${lastName[0]}`,
                subscription: Math.random() > 0.3 ? 'premium' : 'basic'
            },
            assignedTo: Math.random() > 0.5 ? 'Admin User' : null,
            messages: Math.floor(Math.random() * 10) + 1,
            lastMessage: updated.toISOString().replace('T', ' ').substring(0, 16)
        });
    }
    
    return tickets.sort((a, b) => new Date(b.updated) - new Date(a.updated));
}

function renderTicketsList(tickets) {
    const list = document.getElementById('ticketsList');
    const kanban = document.getElementById('ticketsKanban');
    
    list.style.display = 'block';
    kanban.style.display = 'none';
    
    list.innerHTML = tickets.map(ticket => `
        <div class="ticket-item ${ticket.priority}" data-ticket-id="${ticket.id}">
            <div class="ticket-priority"></div>
            <div class="ticket-content">
                <div class="ticket-header">
                    <div>
                        <div class="ticket-title">${ticket.subject}</div>
                        <div class="ticket-meta">
                            <span>By ${ticket.user.name}</span>
                            <span>•</span>
                            <span>${ticket.created}</span>
                            <span>•</span>
                            <span>${ticket.messages} messages</span>
                        </div>
                    </div>
                    <div class="ticket-status">
                        <span class="status-badge ${ticket.status}">${ticket.status}</span>
                    </div>
                </div>
                <div class="ticket-description">${ticket.description}</div>
                <div class="ticket-footer">
                    <div class="ticket-tags">
                        <span class="ticket-tag ${ticket.type}">${ticket.type}</span>
                        <span class="ticket-tag ${ticket.priority}">${ticket.priority}</span>
                        ${ticket.assignedTo ? `<span class="ticket-tag assigned">Assigned: ${ticket.assignedTo}</span>` : ''}
                    </div>
                    <div class="ticket-actions">
                        <button class="btn btn-primary view-ticket" data-ticket-id="${ticket.id}">
                            <i class="fas fa-eye"></i> View
                        </button>
                        <button class="btn btn-secondary assign-ticket" data-ticket-id="${ticket.id}">
                            <i class="fas fa-user"></i> Assign
                        </button>
                        <button class="btn btn-danger close-ticket" data-ticket-id="${ticket.id}">
                            <i class="fas fa-times"></i> Close
                        </button>
                        <input type="checkbox" class="ticket-checkbox" data-ticket-id="${ticket.id}">
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

function renderTicketsKanban(tickets) {
    const list = document.getElementById('ticketsList');
    const kanban = document.getElementById('ticketsKanban');
    
    list.style.display = 'none';
    kanban.style.display = 'grid';
    
    const columns = {
        open: tickets.filter(t => t.status === 'open'),
        pending: tickets.filter(t => t.status === 'pending'),
        resolved: tickets.filter(t => t.status === 'resolved'),
        closed: tickets.filter(t => t.status === 'closed')
    };
    
    kanban.innerHTML = `
        <div class="kanban-column">
            <div class="kanban-header">
                <div class="kanban-title">Open</div>
                <div class="kanban-count">${columns.open.length}</div>
            </div>
            <div class="kanban-items">
                ${columns.open.map(ticket => `
                    <div class="kanban-item" data-ticket-id="${ticket.id}">
                        <div class="kanban-item-title">${ticket.subject}</div>
                        <div class="kanban-item-meta">
                            <span>${ticket.user.name}</span>
                            <span>${ticket.priority}</span>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
        <div class="kanban-column">
            <div class="kanban-header">
                <div class="kanban-title">Pending</div>
                <div class="kanban-count">${columns.pending.length}</div>
            </div>
            <div class="kanban-items">
                ${columns.pending.map(ticket => `
                    <div class="kanban-item" data-ticket-id="${ticket.id}">
                        <div class="kanban-item-title">${ticket.subject}</div>
                        <div class="kanban-item-meta">
                            <span>${ticket.user.name}</span>
                            <span>${ticket.priority}</span>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
        <div class="kanban-column">
            <div class="kanban-header">
                <div class="kanban-title">Resolved</div>
                <div class="kanban-count">${columns.resolved.length}</div>
            </div>
            <div class="kanban-items">
                ${columns.resolved.map(ticket => `
                    <div class="kanban-item" data-ticket-id="${ticket.id}">
                        <div class="kanban-item-title">${ticket.subject}</div>
                        <div class="kanban-item-meta">
                            <span>${ticket.user.name}</span>
                            <span>${ticket.priority}</span>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
        <div class="kanban-column">
            <div class="kanban-header">
                <div class="kanban-title">Closed</div>
                <div class="kanban-count">${columns.closed.length}</div>
            </div>
            <div class="kanban-items">
                ${columns.closed.map(ticket => `
                    <div class="kanban-item" data-ticket-id="${ticket.id}">
                        <div class="kanban-item-title">${ticket.subject}</div>
                        <div class="kanban-item-meta">
                            <span>${ticket.user.name}</span>
                            <span>${ticket.priority}</span>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

function loadModerationQueue() {
    const items = generateSampleModerationItems(18);
    const grid = document.getElementById('moderationGrid');
    
    grid.innerHTML = items.map(item => `
        <div class="moderation-item" data-item-id="${item.id}">
            <div class="moderation-header">
                <div>
                    <div class="moderation-title">${item.title}</div>
                    <span class="moderation-type ${item.type}">${item.type}</span>
                </div>
                <div class="moderation-severity">
                    <span class="severity-badge ${item.severity}">${item.severity}</span>
                </div>
            </div>
            <div class="moderation-content">
                <div class="moderation-preview">${item.content}</div>
                <div class="moderation-reason">
                    <strong>Reported for:</strong> ${item.reason}
                </div>
                <div class="moderation-meta">
                    <span>Reported by: ${item.reporter.name}</span>
                    <span>•</span>
                    <span>${item.reported}</span>
                </div>
            </div>
            <div class="moderation-actions">
                <button class="btn btn-success approve-content" data-item-id="${item.id}">
                    <i class="fas fa-check"></i> Approve
                </button>
                <button class="btn btn-warning warn-user" data-item-id="${item.id}">
                    <i class="fas fa-exclamation-triangle"></i> Warn
                </button>
                <button class="btn btn-danger remove-content" data-item-id="${item.id}">
                    <i class="fas fa-trash"></i> Remove
                </button>
                <button class="btn btn-secondary investigate" data-item-id="${item.id}">
                    <i class="fas fa-search"></i> Investigate
                </button>
            </div>
        </div>
    `).join('');
}

function generateSampleModerationItems(count) {
    const items = [];
    const types = ['video', 'comment', 'profile', 'other'];
    const severities = ['info', 'warning', 'error', 'critical'];
    const reasons = [
        'Inappropriate content',
        'Spam or advertising',
        'Harassment or bullying',
        'Copyright violation',
        'False information',
        'Impersonation'
    ];
    const firstNames = ['User', 'Member', 'Visitor'];
    const lastNames = ['One', 'Two', 'Three', 'Four'];
    
    for (let i = 1; i <= count; i++) {
        const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
        const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
        const type = types[Math.floor(Math.random() * types.length)];
        const severity = severities[Math.floor(Math.random() * severities.length)];
        const reason = reasons[Math.floor(Math.random() * reasons.length)];
        
        const reported = new Date();
        reported.setHours(reported.getHours() - Math.floor(Math.random() * 24));
        
        items.push({
            id: `MOD${String(i).padStart(4, '0')}`,
            title: `${type.charAt(0).toUpperCase() + type.slice(1)} requiring moderation`,
            type: type,
            severity: severity,
            content: type === 'video' ? 'Training video showing inappropriate behavior' :
                    type === 'comment' ? 'This user is spreading false information about the platform...' :
                    type === 'profile' ? 'User profile with offensive content and images' :
                    'Content that violates platform guidelines',
            reason: reason,
            reporter: {
                name: `${firstName} ${lastName}`,
                avatar: `https://via.placeholder.com/40x40/1B5E20/FFFFFF?text=${firstName[0]}${lastName[0]}`
            },
            reported: reported.toISOString().replace('T', ' ').substring(0, 16)
        });
    }
    
    return items;
}

function loadUserReports() {
    const reports = generateSampleReports(12);
    const list = document.getElementById('reportsList');
    
    list.innerHTML = reports.map(report => `
        <div class="report-item" data-report-id="${report.id}">
            <img src="${report.reporter.avatar}" alt="${report.reporter.name}" class="reporter-avatar">
            <div class="report-content">
                <div class="report-title">${report.title}</div>
                <div class="report-description">${report.description}</div>
                <div class="report-meta">
                    <span>Reported by: ${report.reporter.name}</span>
                    <span>•</span>
                    <span>Type: ${report.type}</span>
                    <span>•</span>
                    <span>${report.date}</span>
                </div>
            </div>
            <div class="report-actions">
                <button class="btn btn-primary view-report" data-report-id="${report.id}">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="btn btn-success resolve-report" data-report-id="${report.id}">
                    <i class="fas fa-check"></i>
                </button>
                <button class="btn btn-danger escalate-report" data-report-id="${report.id}">
                    <i class="fas fa-arrow-up"></i>
                </button>
            </div>
        </div>
    `).join('');
}

function generateSampleReports(count) {
    const reports = [];
    const types = ['user_behavior', 'technical_issue', 'content_concern', 'payment_problem'];
    const firstNames = ['User', 'Member', 'Customer'];
    const lastNames = ['A', 'B', 'C', 'D'];
    
    for (let i = 1; i <= count; i++) {
        const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
        const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
        const type = types[Math.floor(Math.random() * types.length)];
        
        const date = new Date();
        date.setDate(date.getDate() - Math.floor(Math.random() * 7));
        
        reports.push({
            id: `REP${String(i).padStart(4, '0')}`,
            title: type === 'user_behavior' ? 'User harassment report' :
                   type === 'technical_issue' ? 'Platform performance issue' :
                   type === 'content_concern' ? 'Inappropriate content concern' :
                   'Payment processing problem',
            description: type === 'user_behavior' ? 'User has been sending inappropriate messages and content to other members' :
                        type === 'technical_issue' ? 'Platform is running very slow and videos are not loading properly' :
                        type === 'content_concern' ? 'Found content that violates community guidelines and terms of service' :
                        'Unable to process subscription payment, getting error messages',
            type: type,
            reporter: {
                name: `${firstName} ${lastName}`,
                avatar: `https://via.placeholder.com/50x50/1B5E20/FFFFFF?text=${firstName[0]}${lastName[0]}`
            },
            date: date.toISOString().replace('T', ' ').substring(0, 16),
            status: Math.random() > 0.7 ? 'resolved' : 'open'
        });
    }
    
    return reports;
}

function initializeQuickActions() {
    // Quick actions are already in the HTML, just need to add event listeners
}

function initializeEventListeners() {
    // New Ticket Modal
    document.getElementById('newTicketBtn').addEventListener('click', function() {
        document.getElementById('newTicketModal').classList.add('active');
    });
    
    document.getElementById('closeNewTicketModal').addEventListener('click', function() {
        document.getElementById('newTicketModal').classList.remove('active');
    });
    
    document.getElementById('cancelNewTicket').addEventListener('click', function() {
        document.getElementById('newTicketModal').classList.remove('active');
    });
    
    document.getElementById('newTicketForm').addEventListener('submit', function(e) {
        e.preventDefault();
        createNewTicket();
    });
    
    // Ticket Details Modal
    document.getElementById('closeTicketDetailsModal').addEventListener('click', function() {
        document.getElementById('ticketDetailsModal').classList.remove('active');
    });
    
    document.getElementById('assignToMe').addEventListener('click', assignTicketToMe);
    document.getElementById('closeTicket').addEventListener('click', closeCurrentTicket);
    
    // AI Assist Modal
    document.getElementById('aiAssistBtn').addEventListener('click', function() {
        document.getElementById('aiAssistModal').classList.add('active');
    });
    
    document.getElementById('closeAIAssistModal').addEventListener('click', function() {
        document.getElementById('aiAssistModal').classList.remove('active');
    });
    
    document.getElementById('sendAIMessage').addEventListener('click', sendAIMessage);
    document.getElementById('aiChatInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendAIMessage();
        }
    });
    
    // Bulk Actions
    document.getElementById('bulkActionsBtn').addEventListener('click', showBulkActionsMenu);
    document.getElementById('closeBulkMenu').addEventListener('click', hideBulkActionsMenu);
    
    // Bulk Action Menu Items
    document.getElementById('bulkAssign').addEventListener('click', () => performBulkAction('assign'));
    document.getElementById('bulkClose').addEventListener('click', () => performBulkAction('close'));
    document.getElementById('bulkPriority').addEventListener('click', () => performBulkAction('priority'));
    document.getElementById('bulkDelete').addEventListener('click', () => performBulkAction('delete'));
    document.getElementById('bulkMerge').addEventListener('click', () => performBulkAction('merge'));
    
    // Export Tickets
    document.getElementById('exportTickets').addEventListener('click', exportTicketsData);
    
    // View Controls
    document.querySelectorAll('[data-view]').forEach(btn => {
        btn.addEventListener('click', function() {
            const view = this.getAttribute('data-view');
            switchView(view);
        });
    });
    
    // Search and Filters
    document.getElementById('supportSearch').addEventListener('input', filterSupportContent);
    document.getElementById('ticketStatusFilter').addEventListener('change', filterSupportContent);
    document.getElementById('ticketPriorityFilter').addEventListener('change', filterSupportContent);
    document.getElementById('ticketTypeFilter').addEventListener('change', filterSupportContent);
    
    // Refresh Buttons
    document.getElementById('refreshModeration').addEventListener('click', loadModerationQueue);
    document.getElementById('refreshReports').addEventListener('click', loadUserReports);
    document.getElementById('refreshQuickActions').addEventListener('click', refreshQuickActions);
    
    // Bulk Moderate
    document.getElementById('bulkModerate').addEventListener('click', bulkModerateContent);
    
    // Generate Report
    document.getElementById('generateReport').addEventListener('click', generateSupportReport);
    
    // Quick Action Buttons
    document.querySelectorAll('.action-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const action = this.closest('.action-card').getAttribute('data-action');
            executeQuickAction(action);
        });
    });
    
    // AI Suggestion Buttons
    document.querySelectorAll('.suggestion-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const action = this.getAttribute('data-action');
            handleAISuggestion(action);
        });
    });
    
    // Ticket Checkboxes
    document.addEventListener('change', function(e) {
        if (e.target.classList.contains('ticket-checkbox')) {
            const ticketId = e.target.getAttribute('data-ticket-id');
            if (e.target.checked) {
                selectedTickets.add(ticketId);
            } else {
                selectedTickets.delete(ticketId);
            }
            updateBulkActionsState();
        }
    });
    
    // Delegated event listeners for ticket actions
    document.addEventListener('click', function(e) {
        // View Ticket
        if (e.target.closest('.view-ticket')) {
            const ticketId = e.target.closest('.view-ticket').getAttribute('data-ticket-id');
            viewTicketDetails(ticketId);
        }
        
        // Assign Ticket
        if (e.target.closest('.assign-ticket')) {
            const ticketId = e.target.closest('.assign-ticket').getAttribute('data-ticket-id');
            assignTicket(ticketId);
        }
        
        // Close Ticket
        if (e.target.closest('.close-ticket')) {
            const ticketId = e.target.closest('.close-ticket').getAttribute('data-ticket-id');
            closeTicket(ticketId);
        }
        
        // Moderation Actions
        if (e.target.closest('.approve-content')) {
            const itemId = e.target.closest('.approve-content').getAttribute('data-item-id');
            approveContent(itemId);
        }
        
        if (e.target.closest('.warn-user')) {
            const itemId = e.target.closest('.warn-user').getAttribute('data-item-id');
            warnUser(itemId);
        }
        
        if (e.target.closest('.remove-content')) {
            const itemId = e.target.closest('.remove-content').getAttribute('data-item-id');
            removeContent(itemId);
        }
        
        if (e.target.closest('.investigate')) {
            const itemId = e.target.closest('.investigate').getAttribute('data-item-id');
            investigateContent(itemId);
        }
        
        // Report Actions
        if (e.target.closest('.view-report')) {
            const reportId = e.target.closest('.view-report').getAttribute('data-report-id');
            viewReportDetails(reportId);
        }
        
        if (e.target.closest('.resolve-report')) {
            const reportId = e.target.closest('.resolve-report').getAttribute('data-report-id');
            resolveReport(reportId);
        }
        
        if (e.target.closest('.escalate-report')) {
            const reportId = e.target.closest('.escalate-report').getAttribute('data-report-id');
            escalateReport(reportId);
        }
    });
    
    // Close modals when clicking outside
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal-overlay')) {
            e.target.classList.remove('active');
        }
        
        if (!e.target.closest('#bulkActionsBtn') && !e.target.closest('#bulkActionsMenu')) {
            hideBulkActionsMenu();
        }
    });
}

function createNewTicket() {
    const form = document.getElementById('newTicketForm');
    const formData = new FormData(form);
    
    const ticketData = {
        subject: formData.get('ticketSubject'),
        priority: formData.get('ticketPriority'),
        type: formData.get('ticketType'),
        assignedTo: formData.get('assignedTo'),
        description: formData.get('ticketDescription')
    };
    
    showToast('Creating new support ticket...', 'info');
    
    setTimeout(() => {
        document.getElementById('newTicketModal').classList.remove('active');
        form.reset();
        showToast('Support ticket created successfully!', 'success');
        
        // Refresh tickets list
        loadSupportTickets();
    }, 1500);
}

function viewTicketDetails(ticketId) {
    // Simulate fetching ticket details
    const ticket = {
        id: ticketId,
        subject: 'Cannot upload training videos',
        description: 'User is unable to upload training videos. The upload progress gets stuck at 50% and then fails with an error message.',
        priority: 'high',
        type: 'technical',
        status: 'open',
        created: '2024-01-08 14:30',
        updated: '2024-01-08 15:45',
        user: {
            name: 'John Kamau',
            email: 'john.kamau@example.com',
            subscription: 'premium',
            joinDate: '2023-11-15'
        },
        messages: [
            {
                sender: 'user',
                message: 'I keep getting upload errors when trying to add my training videos. The progress bar stops halfway.',
                timestamp: '2024-01-08 14:30'
            },
            {
                sender: 'support',
                message: 'We\'re looking into this issue. Can you tell us what file format and size you\'re trying to upload?',
                timestamp: '2024-01-08 15:00'
            },
            {
                sender: 'user',
                message: 'It\'s an MP4 file, about 250MB. I\'ve tried multiple times with the same result.',
                timestamp: '2024-01-08 15:45'
            }
        ]
    };
    
    const detailsContent = document.getElementById('ticketDetailsContent');
    detailsContent.innerHTML = `
        <div class="ticket-details">
            <div class="detail-section">
                <h4>Ticket Information</h4>
                <div class="detail-grid">
                    <div class="detail-item">
                        <span class="detail-label">Subject:</span>
                        <span class="detail-value">${ticket.subject}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Priority:</span>
                        <span class="detail-value"><span class="ticket-tag ${ticket.priority}">${ticket.priority}</span></span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Type:</span>
                        <span class="detail-value"><span class="ticket-tag ${ticket.type}">${ticket.type}</span></span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Status:</span>
                        <span class="detail-value"><span class="status-badge ${ticket.status}">${ticket.status}</span></span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Created:</span>
                        <span class="detail-value">${ticket.created}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Last Updated:</span>
                        <span class="detail-value">${ticket.updated}</span>
                    </div>
                </div>
            </div>
            
            <div class="detail-section">
                <h4>User Information</h4>
                <div class="user-info">
                    <img src="${ticket.user.avatar || 'https://via.placeholder.com/50x50/1B5E20/FFFFFF?text=JK'}" alt="${ticket.user.name}" class="user-avatar">
                    <div class="user-details">
                        <div class="user-name">${ticket.user.name}</div>
                        <div class="user-email">${ticket.user.email}</div>
                        <div class="user-meta">
                            <span>Subscription: ${ticket.user.subscription}</span>
                            <span>•</span>
                            <span>Member since: ${ticket.user.joinDate}</span>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="detail-section">
                <h4>Conversation</h4>
                <div class="conversation-thread">
                    ${ticket.messages.map(msg => `
                        <div class="message ${msg.sender === 'user' ? 'user-message' : 'support-message'}">
                            <div class="message-sender">${msg.sender === 'user' ? ticket.user.name : 'Support Agent'}</div>
                            <div class="message-content">${msg.message}</div>
                            <div class="message-time">${msg.timestamp}</div>
                        </div>
                    `).join('')}
                </div>
                <div class="reply-section">
                    <textarea placeholder="Type your response..." rows="3"></textarea>
                    <button class="btn btn-primary send-reply">
                        <i class="fas fa-paper-plane"></i> Send Reply
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('ticketDetailsTitle').textContent = `Ticket: ${ticket.subject}`;
    document.getElementById('ticketDetailsModal').classList.add('active');
}

function assignTicketToMe() {
    showToast('Ticket assigned to you successfully', 'success');
    // In real implementation, this would update the ticket assignment
}

function closeCurrentTicket() {
    if (confirm('Are you sure you want to close this ticket?')) {
        showToast('Ticket closed successfully', 'success');
        document.getElementById('ticketDetailsModal').classList.remove('active');
        // In real implementation, this would update the ticket status
    }
}

function assignTicket(ticketId) {
    showToast(`Assigning ticket ${ticketId}...`, 'info');
    // In real implementation, this would assign the ticket
}

function closeTicket(ticketId) {
    if (confirm(`Close ticket ${ticketId}?`)) {
        showToast(`Ticket ${ticketId} closed successfully`, 'success');
        // Remove from UI
        document.querySelector(`[data-ticket-id="${ticketId}"]`).remove();
    }
}

function switchView(view) {
    currentView = view;
    
    // Update active button
    document.querySelectorAll('[data-view]').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-view="${view}"]`).classList.add('active');
    
    // Reload tickets in the new view
    loadSupportTickets();
}

function showBulkActionsMenu() {
    if (selectedTickets.size === 0) {
        showToast('Please select at least one ticket', 'warning');
        return;
    }
    document.getElementById('bulkActionsMenu').classList.add('active');
}

function hideBulkActionsMenu() {
    document.getElementById('bulkActionsMenu').classList.remove('active');
}

function updateBulkActionsState() {
    const hasSelection = selectedTickets.size > 0;
    document.getElementById('bulkActionsBtn').disabled = !hasSelection;
}

function performBulkAction(action) {
    const ticketIds = Array.from(selectedTickets);
    const actionName = action.charAt(0).toUpperCase() + action.slice(1);
    
    if (confirm(`${actionName} ${ticketIds.length} selected tickets?`)) {
        showToast(`${actionName}ing ${ticketIds.length} tickets...`, 'info');
        
        // In real implementation, make bulk API call
        ticketIds.forEach(ticketId => {
            if (action === 'delete') {
                document.querySelector(`[data-ticket-id="${ticketId}"]`).remove();
            }
        });
        
        selectedTickets.clear();
        updateBulkActionsState();
        hideBulkActionsMenu();
        
        setTimeout(() => {
            showToast(`${actionName} action completed successfully!`, 'success');
        }, 1000);
    }
}

function exportTicketsData() {
    showToast('Exporting tickets data...', 'info');
    
    setTimeout(() => {
        showToast('Tickets data exported successfully!', 'success');
    }, 2000);
}

function filterSupportContent() {
    showToast('Applying filters...', 'info');
    
    // In real implementation, this would filter the content
    setTimeout(() => {
        loadSupportTickets();
        showToast('Filters applied successfully', 'success');
    }, 500);
}

function bulkModerateContent() {
    showToast('Opening bulk moderation tool...', 'info');
    // In real implementation, this would open bulk moderation interface
}

function generateSupportReport() {
    showToast('Generating support report...', 'info');
    
    setTimeout(() => {
        showToast('Support report generated successfully!', 'success');
    }, 3000);
}

function refreshQuickActions() {
    showToast('Refreshing quick actions...', 'info');
    // In real implementation, this would update quick actions status
}

function executeQuickAction(action) {
    showToast(`Executing: ${action.replace('-', ' ')}`, 'info');
    
    // Simulate action execution
    setTimeout(() => {
        showToast(`${action.replace('-', ' ')} executed successfully!`, 'success');
    }, 2000);
}

function approveContent(itemId) {
    if (confirm('Approve this content?')) {
        showToast('Content approved successfully', 'success');
        document.querySelector(`[data-item-id="${itemId}"]`).remove();
    }
}

function warnUser(itemId) {
    const item = document.querySelector(`[data-item-id="${itemId}"]`);
    const user = item.querySelector('.moderation-meta span').textContent.replace('Reported by: ', '');
    
    if (confirm(`Send warning to user: ${user}?`)) {
        showToast(`Warning sent to ${user}`, 'success');
    }
}

function removeContent(itemId) {
    if (confirm('Remove this content?')) {
        showToast('Content removed successfully', 'success');
        document.querySelector(`[data-item-id="${itemId}"]`).remove();
    }
}

function investigateContent(itemId) {
    showToast(`Investigating content: ${itemId}`, 'info');
    // In real implementation, this would open investigation tools
}

function viewReportDetails(reportId) {
    showToast(`Viewing report: ${reportId}`, 'info');
    // In real implementation, this would show report details
}

function resolveReport(reportId) {
    if (confirm('Mark this report as resolved?')) {
        showToast('Report resolved successfully', 'success');
        document.querySelector(`[data-report-id="${reportId}"]`).remove();
    }
}

function escalateReport(reportId) {
    showToast(`Escalating report: ${reportId}`, 'info');
    // In real implementation, this would escalate the report
}

function sendAIMessage() {
    const input = document.getElementById('aiChatInput');
    const message = input.value.trim();
    
    if (!message) return;
    
    // Add user message
    addAIChatMessage('user', message);
    input.value = '';
    
    // Simulate AI response
    setTimeout(() => {
        const responses = [
            "I can help you analyze support ticket trends. Based on current data, technical issues make up 45% of all tickets.",
            "For moderation tasks, I recommend focusing on video content first as it has the highest violation rate.",
            "I've detected a pattern: most billing issues occur during weekend subscription renewals.",
            "Based on user feedback, the mobile app performance is the most common technical concern."
        ];
        const response = responses[Math.floor(Math.random() * responses.length)];
        addAIChatMessage('ai', response);
    }, 1000);
}

function addAIChatMessage(sender, message) {
    const messagesContainer = document.getElementById('aiChatMessages');
    const messageElement = document.createElement('div');
    messageElement.className = `message ${sender}-message`;
    messageElement.innerHTML = `<p>${message}</p>`;
    messagesContainer.appendChild(messageElement);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    
    // Add to history
    aiChatHistory.push({ sender, message, timestamp: new Date() });
}

function handleAISuggestion(action) {
    const suggestions = {
        'analyze-tickets': 'Analyzing ticket trends... Technical issues (45%), Billing (25%), Feature requests (20%), Bug reports (10%)',
        'suggest-responses': 'Here are suggested responses for common issues...',
        'detect-patterns': 'Pattern detected: Most support tickets are submitted between 6-9 PM local time',
        'generate-report': 'Generating comprehensive support report...'
    };
    
    addAIChatMessage('ai', suggestions[action]);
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

// Add CSS for additional styles
const additionalStyles = document.createElement('style');
additionalStyles.textContent = `
    .user-info {
        display: flex;
        align-items: center;
        gap: var(--spacing-md);
        margin-bottom: var(--spacing-md);
    }
    
    .user-avatar {
        width: 50px;
        height: 50px;
        border-radius: 50%;
        object-fit: cover;
    }
    
    .user-details .user-name {
        font-weight: 600;
        color: var(--text-color);
        margin-bottom: var(--spacing-xs);
    }
    
    .user-details .user-email {
        color: var(--text-light);
        font-size: 0.9rem;
        margin-bottom: var(--spacing-xs);
    }
    
    .user-meta {
        font-size: 0.8rem;
        color: var(--text-light);
    }
    
    .conversation-thread {
        max-height: 300px;
        overflow-y: auto;
        margin-bottom: var(--spacing-lg);
        padding: var(--spacing-md);
        background: var(--background-color);
        border-radius: var(--border-radius);
        border: 1px solid var(--border-light);
    }
    
    .message {
        margin-bottom: var(--spacing-md);
        padding: var(--spacing-md);
        border-radius: var(--border-radius);
    }
    
    .user-message {
        background: var(--background-light);
        border-left: 3px solid var(--primary-color);
        margin-right: 20%;
    }
    
    .support-message {
        background: var(--primary-color);
        color: var(--text-white);
        margin-left: 20%;
    }
    
    .message-sender {
        font-weight: 600;
        font-size: 0.8rem;
        margin-bottom: var(--spacing-xs);
    }
    
    .message-content {
        font-size: 0.9rem;
        line-height: 1.4;
        margin-bottom: var(--spacing-xs);
    }
    
    .message-time {
        font-size: 0.7rem;
        opacity: 0.7;
        text-align: right;
    }
    
    .reply-section {
        display: flex;
        gap: var(--spacing-md);
    }
    
    .reply-section textarea {
        flex: 1;
        padding: var(--spacing-md);
        border: 1px solid var(--border-color);
        border-radius: var(--border-radius);
        background: var(--background-color);
        color: var(--text-color);
        font-family: inherit;
        resize: vertical;
    }
    
    .reply-section textarea:focus {
        outline: none;
        border-color: var(--primary-color);
    }
    
    .detail-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: var(--spacing-md);
    }
    
    .detail-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: var(--spacing-sm) 0;
        border-bottom: 1px solid var(--border-light);
    }
    
    .detail-label {
        font-weight: 500;
        color: var(--text-color);
    }
    
    .detail-value {
        color: var(--text-light);
    }
    
    .detail-section {
        margin-bottom: var(--spacing-lg);
    }
    
    .detail-section h4 {
        color: var(--text-color);
        margin-bottom: var(--spacing-md);
        font-weight: 600;
        border-bottom: 2px solid var(--border-color);
        padding-bottom: var(--spacing-sm);
    }
`;
document.head.appendChild(additionalStyles);