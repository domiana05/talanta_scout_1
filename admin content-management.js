// Content Management JavaScript
document.addEventListener('DOMContentLoaded', function() {
    initializeContentManagement();
});

let selectedContent = new Set();
let currentUploadType = 'video';

function initializeContentManagement() {
    loadVideos();
    loadArticles();
    loadTrainingPlans();
    loadPendingContent();
    initializeEventListeners();
    initializeContentFilters();
}

function loadVideos() {
    const videos = generateSampleVideos(8);
    const grid = document.getElementById('videosGrid');
    
    grid.innerHTML = videos.map(video => `
        <div class="video-card" data-content-id="${video.id}" data-type="video">
            <div class="video-thumbnail">
                <i class="fas fa-play-circle"></i>
                <div class="video-duration">${video.duration}</div>
            </div>
            <div class="video-content">
                <div class="video-title">${video.title}</div>
                <div class="video-meta">
                    <div class="video-author">
                        <img src="${video.author.avatar}" alt="${video.author.name}" class="author-avatar">
                        <span>${video.author.name}</span>
                    </div>
                    <div class="video-stats">
                        <span><i class="fas fa-eye"></i> ${video.views}</span>
                        <span><i class="fas fa-heart"></i> ${video.likes}</span>
                    </div>
                </div>
                <div class="video-actions">
                    <button class="btn btn-primary view-content" data-content-id="${video.id}">
                        <i class="fas fa-eye"></i> View
                    </button>
                    <button class="btn btn-secondary edit-content" data-content-id="${video.id}">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                    <button class="btn btn-danger delete-content" data-content-id="${video.id}">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                    <input type="checkbox" class="content-checkbox" data-content-id="${video.id}" style="margin-left: auto;">
                </div>
            </div>
        </div>
    `).join('');
}

function generateSampleVideos(count) {
    const videos = [];
    const categories = ['technical', 'tactical', 'fitness', 'match'];
    const durations = ['2:30', '5:15', '8:45', '12:20', '15:00', '20:30'];
    const firstNames = ['John', 'Sarah', 'David', 'Grace', 'Michael', 'Lucy'];
    const lastNames = ['Kamau', 'Wanjiku', 'Ochieng', 'Akinyi', 'Odhiambo', 'Muthoni'];
    
    for (let i = 1; i <= count; i++) {
        const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
        const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
        const category = categories[Math.floor(Math.random() * categories.length)];
        
        videos.push({
            id: `vid_${String(i).padStart(3, '0')}`,
            title: `Football Training Video ${i} - ${category.charAt(0).toUpperCase() + category.slice(1)} Skills`,
            description: `This video demonstrates advanced ${category} techniques for football players looking to improve their game.`,
            category: category,
            duration: durations[Math.floor(Math.random() * durations.length)],
            author: {
                name: `${firstName} ${lastName}`,
                avatar: `https://via.placeholder.com/24x24/1B5E20/FFFFFF?text=${firstName[0]}${lastName[0]}`
            },
            views: Math.floor(Math.random() * 1000) + 100,
            likes: Math.floor(Math.random() * 100) + 10,
            status: 'published',
            uploadDate: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
        });
    }
    
    return videos;
}

function loadArticles() {
    const articles = generateSampleArticles(6);
    const list = document.getElementById('articlesList');
    
    list.innerHTML = articles.map(article => `
        <div class="article-card" data-content-id="${article.id}" data-type="article">
            <div class="article-image">
                <i class="fas fa-file-alt"></i>
            </div>
            <div class="article-content">
                <div class="article-title">${article.title}</div>
                <div class="article-excerpt">${article.excerpt}</div>
                <div class="article-meta">
                    <div class="article-info">
                        <span>By ${article.author.name}</span>
                        <span>•</span>
                        <span>${article.readTime} min read</span>
                        <span>•</span>
                        <span>${article.publishDate}</span>
                    </div>
                    <div class="article-actions">
                        <button class="btn btn-primary view-content" data-content-id="${article.id}">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button class="btn btn-secondary edit-content" data-content-id="${article.id}">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn btn-danger delete-content" data-content-id="${article.id}">
                            <i class="fas fa-trash"></i>
                        </button>
                        <input type="checkbox" class="content-checkbox" data-content-id="${article.id}">
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

function generateSampleArticles(count) {
    const articles = [];
    const categories = ['technical', 'tactical', 'fitness', 'mental'];
    const firstNames = ['Coach', 'Dr.', 'Prof.', 'Expert'];
    const lastNames = ['Mwangi', 'Kipchoge', 'Nyong\'o', 'Wambua'];
    
    for (let i = 1; i <= count; i++) {
        const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
        const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
        const category = categories[Math.floor(Math.random() * categories.length)];
        
        articles.push({
            id: `art_${String(i).padStart(3, '0')}`,
            title: `Advanced ${category.charAt(0).toUpperCase() + category.slice(1)} Training Methods for Modern Football`,
            excerpt: `Discover the latest techniques and strategies for improving your ${category} skills in football. This comprehensive guide covers everything from basic principles to advanced concepts.`,
            content: `Full article content would go here...`,
            category: category,
            author: {
                name: `${firstName} ${lastName}`,
                avatar: `https://via.placeholder.com/24x24/1B5E20/FFFFFF?text=${firstName[0]}${lastName[0]}`
            },
            readTime: Math.floor(Math.random() * 10) + 5,
            publishDate: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            status: 'published',
            views: Math.floor(Math.random() * 500) + 50
        });
    }
    
    return articles;
}

function loadTrainingPlans() {
    const plans = generateSampleTrainingPlans(6);
    const grid = document.getElementById('trainingGrid');
    
    grid.innerHTML = plans.map(plan => `
        <div class="training-card" data-content-id="${plan.id}" data-type="training">
            <div class="training-header">
                <div>
                    <div class="training-title">${plan.title}</div>
                    <span class="training-level ${plan.level}">${plan.level}</span>
                </div>
                <div class="training-duration">${plan.duration} weeks</div>
            </div>
            <div class="training-description">${plan.description}</div>
            <div class="training-meta">
                <span class="training-focus">Focus: ${plan.focus}</span>
                <span>By ${plan.coach.name}</span>
            </div>
            <div class="training-actions">
                <button class="btn btn-primary view-content" data-content-id="${plan.id}">
                    <i class="fas fa-eye"></i> View
                </button>
                <button class="btn btn-secondary edit-content" data-content-id="${plan.id}">
                    <i class="fas fa-edit"></i> Edit
                </button>
                <button class="btn btn-danger delete-content" data-content-id="${plan.id}">
                    <i class="fas fa-trash"></i> Delete
                </button>
                <input type="checkbox" class="content-checkbox" data-content-id="${plan.id}" style="margin-left: auto;">
            </div>
        </div>
    `).join('');
}

function generateSampleTrainingPlans(count) {
    const plans = [];
    const levels = ['beginner', 'intermediate', 'advanced', 'professional'];
    const focuses = ['technical', 'tactical', 'physical', 'mental'];
    const firstNames = ['Coach', 'Trainer', 'Expert'];
    const lastNames = ['Kamau', 'Akinyi', 'Odhiambo', 'Wanjiku'];
    
    for (let i = 1; i <= count; i++) {
        const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
        const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
        const level = levels[Math.floor(Math.random() * levels.length)];
        const focus = focuses[Math.floor(Math.random() * focuses.length)];
        
        plans.push({
            id: `trn_${String(i).padStart(3, '0')}`,
            title: `${level.charAt(0).toUpperCase() + level.slice(1)} ${focus} Training Program`,
            description: `A comprehensive ${level} training program focused on developing ${focus} skills through structured exercises and drills.`,
            level: level,
            focus: focus,
            duration: Math.floor(Math.random() * 8) + 4,
            coach: {
                name: `${firstName} ${lastName}`,
                avatar: `https://via.placeholder.com/24x24/1B5E20/FFFFFF?text=${firstName[0]}${lastName[0]}`
            },
            exercises: ['Warm-up drills', 'Skill development', 'Tactical exercises', 'Cool down'],
            status: 'published',
            createdDate: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
        });
    }
    
    return plans;
}

function loadPendingContent() {
    const pendingContent = generateSamplePendingContent(4);
    const list = document.getElementById('pendingContentList');
    
    list.innerHTML = pendingContent.map(item => `
        <div class="pending-item" data-content-id="${item.id}" data-type="${item.type}">
            <div class="pending-type ${item.type}">
                <i class="fas ${item.type === 'video' ? 'fa-video' : item.type === 'article' ? 'fa-file-alt' : 'fa-dumbbell'}"></i>
            </div>
            <div class="pending-content">
                <div class="pending-title">${item.title}</div>
                <div class="pending-meta">
                    <span>By ${item.author.name}</span>
                    <span>Submitted: ${item.submitDate}</span>
                    <span>Type: ${item.type}</span>
                </div>
            </div>
            <div class="pending-actions">
                <button class="btn btn-success approve-content" data-content-id="${item.id}">
                    <i class="fas fa-check"></i> Approve
                </button>
                <button class="btn btn-danger reject-content" data-content-id="${item.id}">
                    <i class="fas fa-times"></i> Reject
                </button>
                <button class="btn btn-primary review-content" data-content-id="${item.id}">
                    <i class="fas fa-eye"></i> Review
                </button>
                <input type="checkbox" class="content-checkbox" data-content-id="${item.id}">
            </div>
        </div>
    `).join('');
}

function generateSamplePendingContent(count) {
    const pending = [];
    const types = ['video', 'article', 'training'];
    const firstNames = ['User', 'Player', 'Coach'];
    const lastNames = ['One', 'Two', 'Three', 'Four'];
    
    for (let i = 1; i <= count; i++) {
        const type = types[Math.floor(Math.random() * types.length)];
        const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
        const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
        
        pending.push({
            id: `pend_${String(i).padStart(3, '0')}`,
            title: `User Submitted ${type.charAt(0).toUpperCase() + type.slice(1)} Content ${i}`,
            type: type,
            author: {
                name: `${firstName} ${lastName}`,
                avatar: `https://via.placeholder.com/24x24/1B5E20/FFFFFF?text=${firstName[0]}${lastName[0]}`
            },
            submitDate: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            status: 'pending'
        });
    }
    
    return pending;
}

function initializeEventListeners() {
    // Upload Content Modal
    document.getElementById('uploadContentBtn').addEventListener('click', function() {
        showUploadModal('video');
    });
    
    document.getElementById('closeUploadModal').addEventListener('click', function() {
        document.getElementById('uploadContentModal').classList.remove('active');
    });
    
    document.getElementById('cancelUpload').addEventListener('click', function() {
        document.getElementById('uploadContentModal').classList.remove('active');
    });
    
    // Upload Form Tabs
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const tab = this.getAttribute('data-tab');
            switchTab(tab);
        });
    });
    
    // Upload Form Submission
    document.getElementById('uploadContentForm').addEventListener('submit', function(e) {
        e.preventDefault();
        uploadContent();
    });
    
    // Add Content Buttons
    document.getElementById('addVideoBtn').addEventListener('click', function() {
        showUploadModal('video');
    });
    
    document.getElementById('addArticleBtn').addEventListener('click', function() {
        showUploadModal('article');
    });
    
    document.getElementById('addTrainingBtn').addEventListener('click', function() {
        showUploadModal('training');
    });
    
    // Refresh Buttons
    document.getElementById('refreshVideos').addEventListener('click', loadVideos);
    document.getElementById('refreshArticles').addEventListener('click', loadArticles);
    document.getElementById('refreshTraining').addEventListener('click', loadTrainingPlans);
    document.getElementById('refreshPending').addEventListener('click', loadPendingContent);
    
    // Export Content
    document.getElementById('exportContentBtn').addEventListener('click', exportContent);
    
    // Bulk Actions
    document.getElementById('bulkActionsBtn').addEventListener('click', showBulkActionsMenu);
    document.getElementById('closeBulkMenu').addEventListener('click', hideBulkActionsMenu);
    document.getElementById('bulkRejectBtn').addEventListener('click', bulkRejectPending);
    
    // Bulk Action Menu Items
    document.getElementById('bulkPublish').addEventListener('click', () => performBulkAction('publish'));
    document.getElementById('bulkReject').addEventListener('click', () => performBulkAction('reject'));
    document.getElementById('bulkDelete').addEventListener('click', () => performBulkAction('delete'));
    document.getElementById('bulkFeature').addEventListener('click', () => performBulkAction('feature'));
    document.getElementById('bulkArchive').addEventListener('click', () => performBulkAction('archive'));
    
    // Content Details Modal
    document.getElementById('closeContentDetailsModal').addEventListener('click', function() {
        document.getElementById('contentDetailsModal').classList.remove('active');
    });
    
    // Checkbox selection
    document.addEventListener('change', function(e) {
        if (e.target.classList.contains('content-checkbox')) {
            const contentId = e.target.getAttribute('data-content-id');
            if (e.target.checked) {
                selectedContent.add(contentId);
            } else {
                selectedContent.delete(contentId);
            }
            updateBulkActionsState();
        }
    });
    
    // Delegated event listeners for content actions
    document.addEventListener('click', function(e) {
        // View Content
        if (e.target.closest('.view-content')) {
            const contentId = e.target.closest('.view-content').getAttribute('data-content-id');
            viewContentDetails(contentId);
        }
        
        // Edit Content
        if (e.target.closest('.edit-content')) {
            const contentId = e.target.closest('.edit-content').getAttribute('data-content-id');
            editContent(contentId);
        }
        
        // Delete Content
        if (e.target.closest('.delete-content')) {
            const contentId = e.target.closest('.delete-content').getAttribute('data-content-id');
            deleteContent(contentId);
        }
        
        // Approve Content
        if (e.target.closest('.approve-content')) {
            const contentId = e.target.closest('.approve-content').getAttribute('data-content-id');
            approveContent(contentId);
        }
        
        // Reject Content
        if (e.target.closest('.reject-content')) {
            const contentId = e.target.closest('.reject-content').getAttribute('data-content-id');
            rejectContent(contentId);
        }
        
        // Review Content
        if (e.target.closest('.review-content')) {
            const contentId = e.target.closest('.review-content').getAttribute('data-content-id');
            reviewContent(contentId);
        }
    });
    
    // Close bulk menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('#bulkActionsBtn') && !e.target.closest('#bulkActionsMenu')) {
            hideBulkActionsMenu();
        }
    });
}

function initializeContentFilters() {
    const searchInput = document.getElementById('contentSearch');
    const typeFilter = document.getElementById('contentTypeFilter');
    const statusFilter = document.getElementById('contentStatusFilter');
    const categoryFilter = document.getElementById('contentCategoryFilter');
    
    [searchInput, typeFilter, statusFilter, categoryFilter].forEach(element => {
        element.addEventListener('change', filterContent);
        element.addEventListener('input', filterContent);
    });
}

function filterContent() {
    const searchTerm = document.getElementById('contentSearch').value.toLowerCase();
    const typeFilter = document.getElementById('contentTypeFilter').value;
    const statusFilter = document.getElementById('contentStatusFilter').value;
    const categoryFilter = document.getElementById('contentCategoryFilter').value;
    
    // This would filter all content sections in a real application
    showToast('Applying filters...', 'info');
}

function showUploadModal(type) {
    currentUploadType = type;
    document.getElementById('uploadModalTitle').textContent = `Upload ${type.charAt(0).toUpperCase() + type.slice(1)}`;
    switchTab(type);
    document.getElementById('uploadContentModal').classList.add('active');
}

function switchTab(tab) {
    // Update tab buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-tab="${tab}"]`).classList.add('active');
    
    // Update tab content
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    document.getElementById(`${tab}Tab`).classList.add('active');
}

function uploadContent() {
    const form = document.getElementById('uploadContentForm');
    const formData = new FormData(form);
    
    showToast(`Uploading ${currentUploadType}...`, 'info');
    
    setTimeout(() => {
        document.getElementById('uploadContentModal').classList.remove('active');
        form.reset();
        showToast(`${currentUploadType.charAt(0).toUpperCase() + currentUploadType.slice(1)} uploaded successfully!`, 'success');
        
        // Refresh the relevant section
        switch(currentUploadType) {
            case 'video':
                loadVideos();
                break;
            case 'article':
                loadArticles();
                break;
            case 'training':
                loadTrainingPlans();
                break;
        }
    }, 2000);
}

function viewContentDetails(contentId) {
    // Simulate fetching content details
    const content = {
        id: contentId,
        title: 'Sample Content Details',
        type: 'video',
        description: 'This is a detailed view of the content with all relevant information.',
        author: 'Admin User',
        uploadDate: '2024-01-08',
        status: 'published',
        stats: {
            views: 1245,
            likes: 89,
            shares: 23
        }
    };
    
    const detailsContent = document.getElementById('contentDetailsContent');
    detailsContent.innerHTML = `
        <div class="content-details">
            <div class="detail-section">
                <h4>Content Information</h4>
                <div class="detail-grid">
                    <div class="detail-item">
                        <span class="detail-label">Title:</span>
                        <span class="detail-value">${content.title}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Type:</span>
                        <span class="detail-value">${content.type}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Author:</span>
                        <span class="detail-value">${content.author}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Upload Date:</span>
                        <span class="detail-value">${content.uploadDate}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Status:</span>
                        <span class="detail-value"><span class="status-badge ${content.status}">${content.status}</span></span>
                    </div>
                </div>
            </div>
            
            <div class="detail-section">
                <h4>Statistics</h4>
                <div class="stats-grid">
                    <div class="stat-item">
                        <span class="stat-number">${content.stats.views}</span>
                        <span class="stat-label">Views</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-number">${content.stats.likes}</span>
                        <span class="stat-label">Likes</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-number">${content.stats.shares}</span>
                        <span class="stat-label">Shares</span>
                    </div>
                </div>
            </div>
            
            <div class="detail-section">
                <h4>Description</h4>
                <p>${content.description}</p>
            </div>
            
            <div class="content-actions" style="margin-top: 20px; display: flex; gap: 10px; flex-wrap: wrap;">
                <button class="btn btn-primary">Edit Content</button>
                <button class="btn btn-secondary">Download</button>
                <button class="btn btn-success">Feature</button>
                <button class="btn btn-danger">Delete</button>
            </div>
        </div>
    `;
    
    document.getElementById('contentDetailsTitle').textContent = `Content Details: ${content.title}`;
    document.getElementById('contentDetailsModal').classList.add('active');
}

function editContent(contentId) {
    showToast(`Editing content: ${contentId}`, 'info');
    // In real application, open edit form with content data
}

function deleteContent(contentId) {
    if (confirm(`Are you sure you want to delete content ${contentId}? This action cannot be undone.`)) {
        showToast(`Content ${contentId} deleted successfully`, 'success');
        // In real application, make API call to delete content
        // Remove from UI
        document.querySelector(`[data-content-id="${contentId}"]`).remove();
    }
}

function approveContent(contentId) {
    if (confirm(`Approve content ${contentId}?`)) {
        showToast(`Content ${contentId} approved successfully`, 'success');
        // In real application, make API call to approve content
        document.querySelector(`[data-content-id="${contentId}"]`).remove();
    }
}

function rejectContent(contentId) {
    const reason = prompt('Please enter reason for rejection:');
    if (reason !== null) {
        showToast(`Content ${contentId} rejected: ${reason}`, 'warning');
        // In real application, make API call to reject content
        document.querySelector(`[data-content-id="${contentId}"]`).remove();
    }
}

function reviewContent(contentId) {
    showToast(`Reviewing content: ${contentId}`, 'info');
    viewContentDetails(contentId);
}

function exportContent() {
    showToast('Exporting content data...', 'info');
    // In real application, generate and download CSV/Excel file
    setTimeout(() => {
        showToast('Content data exported successfully!', 'success');
    }, 2000);
}

function showBulkActionsMenu() {
    if (selectedContent.size === 0) {
        showToast('Please select at least one content item', 'warning');
        return;
    }
    document.getElementById('bulkActionsMenu').classList.add('active');
}

function hideBulkActionsMenu() {
    document.getElementById('bulkActionsMenu').classList.remove('active');
}

function updateBulkActionsState() {
    const hasSelection = selectedContent.size > 0;
    document.getElementById('bulkActionsBtn').disabled = !hasSelection;
    document.getElementById('bulkRejectBtn').disabled = !hasSelection;
}

function performBulkAction(action) {
    const contentIds = Array.from(selectedContent);
    const actionName = action.charAt(0).toUpperCase() + action.slice(1);
    
    if (confirm(`${actionName} ${contentIds.length} selected content items?`)) {
        showToast(`${actionName}ing ${contentIds.length} content items...`, 'info');
        
        // In real application, make bulk API call
        contentIds.forEach(contentId => {
            document.querySelector(`[data-content-id="${contentId}"]`).remove();
        });
        
        selectedContent.clear();
        updateBulkActionsState();
        hideBulkActionsMenu();
        
        setTimeout(() => {
            showToast(`${actionName} action completed successfully!`, 'success');
        }, 1000);
    }
}

function bulkRejectPending() {
    const pendingItems = document.querySelectorAll('.pending-item .content-checkbox:checked');
    if (pendingItems.length === 0) {
        showToast('Please select at least one pending item', 'warning');
        return;
    }
    
    const reason = prompt('Enter reason for bulk rejection:');
    if (reason !== null) {
        showToast(`Rejecting ${pendingItems.length} items...`, 'info');
        
        pendingItems.forEach(checkbox => {
            const contentId = checkbox.getAttribute('data-content-id');
            document.querySelector(`[data-content-id="${contentId}"]`).remove();
        });
        
        showToast(`${pendingItems.length} items rejected successfully`, 'success');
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

// Add some CSS for the content details
const style = document.createElement('style');
style.textContent = `
    .content-details {
        padding: var(--spacing-md);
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
    
    .detail-grid {
        display: grid;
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
    
    .stats-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
        gap: var(--spacing-md);
    }
    
    .stat-item {
        text-align: center;
        padding: var(--spacing-md);
        background: var(--background-color);
        border-radius: var(--border-radius);
        border: 1px solid var(--border-light);
    }
    
    .stat-number {
        display: block;
        font-size: 1.5rem;
        font-weight: 700;
        color: var(--primary-color);
        margin-bottom: var(--spacing-xs);
    }
    
    .stat-label {
        font-size: 0.8rem;
        color: var(--text-light);
        text-transform: uppercase;
        letter-spacing: 0.5px;
    }
`;
document.head.appendChild(style);