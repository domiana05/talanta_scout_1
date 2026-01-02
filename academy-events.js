// Academy Events JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize events page
    initEventsPage();
    
    // Set up event listeners
    setupEventListeners();
});

function initEventsPage() {
    console.log('Initializing Events & Matches page...');
    
    // Generate calendar for current month
    generateCalendar(2025, 0); // January 2025
    
    // Load saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
        const themeIcon = document.querySelector('.theme-icon');
        if (themeIcon) {
            themeIcon.className = savedTheme === 'light' ? 'fas fa-moon theme-icon' : 'fas fa-sun theme-icon';
        }
    }
    
    // Hide loading overlay
    setTimeout(() => {
        const morphOverlay = document.getElementById('morphOverlay');
        if (morphOverlay) {
            morphOverlay.classList.add('hidden');
            setTimeout(() => {
                morphOverlay.style.display = 'none';
            }, 500);
        }
    }, 1000);
}

function setupEventListeners() {
    // Calendar navigation
    const prevMonthBtn = document.getElementById('prevMonth');
    const nextMonthBtn = document.getElementById('nextMonth');
    const todayBtn = document.getElementById('todayBtn');
    
    if (prevMonthBtn) {
        prevMonthBtn.addEventListener('click', previousMonth);
    }
    
    if (nextMonthBtn) {
        nextMonthBtn.addEventListener('click', nextMonth);
    }
    
    if (todayBtn) {
        todayBtn.addEventListener('click', goToToday);
    }
    
    // Filter tabs
    const filterTabs = document.querySelectorAll('.filter-tab');
    filterTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            filterTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            filterEvents(this.dataset.filter);
        });
    });
    
    // Add event button
    const addEventBtn = document.getElementById('addEventBtn');
    const eventModal = document.getElementById('eventModal');
    const closeModal = document.getElementById('closeModal');
    const cancelBtn = document.getElementById('cancelBtn');
    
    if (addEventBtn && eventModal) {
        addEventBtn.addEventListener('click', function() {
            eventModal.classList.add('active');
        });
    }
    
    if (closeModal) {
        closeModal.addEventListener('click', function() {
            eventModal.classList.remove('active');
        });
    }
    
    if (cancelBtn) {
        cancelBtn.addEventListener('click', function() {
            eventModal.classList.remove('active');
            document.getElementById('eventForm').reset();
        });
    }
    
    // Event form submission
    const eventForm = document.getElementById('eventForm');
    if (eventForm) {
        eventForm.addEventListener('submit', function(e) {
            e.preventDefault();
            addNewEvent();
        });
    }
    
    // Close modal when clicking outside
    if (eventModal) {
        eventModal.addEventListener('click', function(e) {
            if (e.target === eventModal) {
                eventModal.classList.remove('active');
                document.getElementById('eventForm').reset();
            }
        });
    }
}

let currentYear = 2025;
let currentMonth = 0; // January

function generateCalendar(year, month) {
    const calendarGrid = document.getElementById('calendarGrid');
    if (!calendarGrid) return;
    
    // Clear existing calendar
    calendarGrid.innerHTML = '';
    
    // Day headers
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    days.forEach(day => {
        const dayElement = document.createElement('div');
        dayElement.className = 'calendar-day';
        dayElement.textContent = day;
        calendarGrid.appendChild(dayElement);
    });
    
    // Get first day of month
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDay = firstDay.getDay();
    
    // Previous month days
    const prevMonthLastDay = new Date(year, month, 0).getDate();
    for (let i = startingDay - 1; i >= 0; i--) {
        const dateElement = createDateElement(prevMonthLastDay - i, true);
        calendarGrid.appendChild(dateElement);
    }
    
    // Current month days
    const today = new Date();
    const isToday = (day) => 
        day === today.getDate() && 
        month === today.getMonth() && 
        year === today.getFullYear();
    
    for (let day = 1; day <= daysInMonth; day++) {
        const dateElement = createDateElement(day, false);
        
        if (isToday(day)) {
            dateElement.classList.add('today');
        }
        
        // Add event indicators (demo data)
        if ([8, 15, 18, 22].includes(day)) {
            dateElement.classList.add('has-event');
            dateElement.addEventListener('click', () => showDayEvents(day));
        }
        
        calendarGrid.appendChild(dateElement);
    }
    
    // Next month days
    const totalCells = 42; // 6 rows * 7 days
    const remainingCells = totalCells - (startingDay + daysInMonth);
    for (let i = 1; i <= remainingCells; i++) {
        const dateElement = createDateElement(i, true);
        calendarGrid.appendChild(dateElement);
    }
    
    // Update calendar header
    const monthNames = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];
    const calendarHeader = document.querySelector('.calendar-header h4');
    if (calendarHeader) {
        calendarHeader.textContent = `${monthNames[month]} ${year}`;
    }
}

function createDateElement(day, isOtherMonth) {
    const dateElement = document.createElement('div');
    dateElement.className = 'calendar-date';
    dateElement.textContent = day;
    
    if (isOtherMonth) {
        dateElement.classList.add('other-month');
    }
    
    return dateElement;
}

function previousMonth() {
    currentMonth--;
    if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
    }
    generateCalendar(currentYear, currentMonth);
}

function nextMonth() {
    currentMonth++;
    if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
    }
    generateCalendar(currentYear, currentMonth);
}

function goToToday() {
    const today = new Date();
    currentYear = today.getFullYear();
    currentMonth = today.getMonth();
    generateCalendar(currentYear, currentMonth);
}

function filterEvents(filter) {
    console.log(`Filtering events by: ${filter}`);
    
    // Get all event items
    const events = document.querySelectorAll('.event-item, .timeline-event, .match-card');
    
    events.forEach(event => {
        const type = event.dataset.type || 'all';
        
        if (filter === 'all' || type === filter) {
            event.style.display = 'flex';
        } else {
            event.style.display = 'none';
        }
    });
    
    showToast(`Showing ${filter} events`, 'info');
}

function showDayEvents(day) {
    console.log(`Showing events for day ${day}`);
    
    // In a real application, this would fetch events for the selected day
    // For now, show a toast notification
    showToast(`Events for January ${day}, 2025`, 'info');
    
    // You could also open a modal with day-specific events here
}

function addNewEvent() {
    const title = document.getElementById('eventTitle').value;
    const type = document.getElementById('eventType').value;
    const dateTime = document.getElementById('eventDateTime').value;
    const location = document.getElementById('eventLocation').value;
    
    if (!title || !type || !dateTime || !location) {
        showToast('Please fill in all required fields', 'error');
        return;
    }
    
    console.log('Adding new event:', { title, type, dateTime, location });
    
    // Here you would typically send data to a server
    // For demo purposes, just show a success message
    showToast('Event added successfully!', 'success');
    
    // Close modal and reset form
    document.getElementById('eventModal').classList.remove('active');
    document.getElementById('eventForm').reset();
    
    // In a real app, you would update the calendar and events list
    setTimeout(() => {
        // Refresh calendar to show new event
        generateCalendar(currentYear, currentMonth);
    }, 500);
}

function showToast(message, type = 'info') {
    // Create toast if it doesn't exist
    let toast = document.getElementById('toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast';
        toast.className = 'toast';
        toast.innerHTML = `
            <div class="toast-content">
                <i class="fas fa-info-circle toast-icon"></i>
                <span class="toast-message">${message}</span>
                <button class="toast-close" id="toastClose">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
        document.body.appendChild(toast);
        
        // Add styles
        const style = document.createElement('style');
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
            }
        `;
        document.head.appendChild(style);
    }
    
    // Update toast content
    const toastMessage = toast.querySelector('.toast-message');
    const toastIcon = toast.querySelector('.toast-icon');
    
    toastMessage.textContent = message;
    
    let iconClass = '';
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
        default:
            iconClass = 'fas fa-info-circle';
    }
    
    toastIcon.className = `toast-icon ${iconClass}`;
    toast.className = `toast ${type}`;
    
    // Show toast
    toast.classList.add('show');
    
    // Auto hide after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
    
    // Close button
    const toastClose = document.getElementById('toastClose');
    if (toastClose) {
        toastClose.addEventListener('click', function() {
            toast.classList.remove('show');
        });
    }
}