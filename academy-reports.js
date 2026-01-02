// Academy Reports JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize reports page
    initReportsPage();
    
    // Set up event listeners
    setupReportsEventListeners();
    
    // Initialize charts
    initializeCharts();
});

function initReportsPage() {
    console.log('Initializing Reports & Analytics page...');
    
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

function setupReportsEventListeners() {
    // Filter select changes
    const periodSelect = document.getElementById('periodSelect');
    const ageGroupSelect = document.getElementById('ageGroupSelect');
    const programSelect = document.getElementById('programSelect');
    
    if (periodSelect) {
        periodSelect.addEventListener('change', updateReports);
    }
    
    if (ageGroupSelect) {
        ageGroupSelect.addEventListener('change', updateReports);
    }
    
    if (programSelect) {
        programSelect.addEventListener('change', updateReports);
    }
    
    // Export buttons
    const exportPDF = document.getElementById('exportPDF');
    const exportExcel = document.getElementById('exportExcel');
    const exportPresentation = document.getElementById('exportPresentation');
    
    if (exportPDF) {
        exportPDF.addEventListener('click', () => exportReport('pdf'));
    }
    
    if (exportExcel) {
        exportExcel.addEventListener('click', () => exportReport('excel'));
    }
    
    if (exportPresentation) {
        exportPresentation.addEventListener('click', () => exportReport('presentation'));
    }
}

function initializeCharts() {
    // Skill Development Chart
    const skillCtx = document.getElementById('skillChart');
    if (skillCtx) {
        new Chart(skillCtx, {
            type: 'line',
            data: {
                labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                datasets: [
                    {
                        label: 'Technical Skills',
                        data: [65, 70, 72, 78, 82, 85],
                        borderColor: '#1B5E20',
                        backgroundColor: 'rgba(27, 94, 32, 0.1)',
                        tension: 0.4,
                        fill: true
                    },
                    {
                        label: 'Tactical Awareness',
                        data: [60, 65, 68, 72, 76, 79],
                        borderColor: '#4CAF50',
                        backgroundColor: 'rgba(76, 175, 80, 0.1)',
                        tension: 0.4,
                        fill: true
                    },
                    {
                        label: 'Physical Fitness',
                        data: [70, 72, 75, 78, 81, 83],
                        borderColor: '#FFC107',
                        backgroundColor: 'rgba(255, 193, 7, 0.1)',
                        tension: 0.4,
                        fill: true
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                        labels: {
                            color: getComputedStyle(document.documentElement).getPropertyValue('--text-color'),
                            font: {
                                family: 'Poppins'
                            }
                        }
                    },
                    tooltip: {
                        mode: 'index',
                        intersect: false
                    }
                },
                scales: {
                    x: {
                        grid: {
                            color: getComputedStyle(document.documentElement).getPropertyValue('--border-color')
                        },
                        ticks: {
                            color: getComputedStyle(document.documentElement).getPropertyValue('--text-color')
                        }
                    },
                    y: {
                        min: 50,
                        max: 100,
                        grid: {
                            color: getComputedStyle(document.documentElement).getPropertyValue('--border-color')
                        },
                        ticks: {
                            color: getComputedStyle(document.documentElement).getPropertyValue('--text-color'),
                            callback: function(value) {
                                return value + '%';
                            }
                        }
                    }
                }
            }
        });
    }
    
    // Performance Distribution Chart
    const performanceCtx = document.getElementById('performanceChart');
    if (performanceCtx) {
        new Chart(performanceCtx, {
            type: 'bar',
            data: {
                labels: ['U-12', 'U-14', 'U-16', 'U-18'],
                datasets: [
                    {
                        label: 'Below Average',
                        data: [2, 3, 1, 0],
                        backgroundColor: '#FF9800',
                        stack: 'Stack 0'
                    },
                    {
                        label: 'Average',
                        data: [8, 12, 10, 6],
                        backgroundColor: '#4CAF50',
                        stack: 'Stack 0'
                    },
                    {
                        label: 'Above Average',
                        data: [5, 8, 12, 10],
                        backgroundColor: '#1B5E20',
                        stack: 'Stack 0'
                    },
                    {
                        label: 'Exceptional',
                        data: [1, 2, 4, 3],
                        backgroundColor: '#FFC107',
                        stack: 'Stack 0'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                        labels: {
                            color: getComputedStyle(document.documentElement).getPropertyValue('--text-color'),
                            font: {
                                family: 'Poppins'
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        grid: {
                            color: getComputedStyle(document.documentElement).getPropertyValue('--border-color')
                        },
                        ticks: {
                            color: getComputedStyle(document.documentElement).getPropertyValue('--text-color')
                        },
                        stacked: true
                    },
                    y: {
                        grid: {
                            color: getComputedStyle(document.documentElement).getPropertyValue('--border-color')
                        },
                        ticks: {
                            color: getComputedStyle(document.documentElement).getPropertyValue('--text-color')
                        },
                        stacked: true
                    }
                }
            }
        });
    }
    
    // Benchmark Comparison Chart
    const benchmarkCtx = document.getElementById('benchmarkChart');
    if (benchmarkCtx) {
        new Chart(benchmarkCtx, {
            type: 'radar',
            data: {
                labels: ['Technical Skills', 'Tactical Awareness', 'Physical Fitness', 'Game Intelligence', 'Mental Toughness', 'Teamwork'],
                datasets: [
                    {
                        label: 'Talanta Academy',
                        data: [85, 82, 88, 80, 78, 85],
                        borderColor: '#1B5E20',
                        backgroundColor: 'rgba(27, 94, 32, 0.2)',
                        pointBackgroundColor: '#1B5E20'
                    },
                    {
                        label: 'National Average',
                        data: [72, 70, 75, 68, 65, 70],
                        borderColor: '#757575',
                        backgroundColor: 'rgba(117, 117, 117, 0.2)',
                        pointBackgroundColor: '#757575'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                        labels: {
                            color: getComputedStyle(document.documentElement).getPropertyValue('--text-color'),
                            font: {
                                family: 'Poppins'
                            }
                        }
                    }
                },
                scales: {
                    r: {
                        angleLines: {
                            color: getComputedStyle(document.documentElement).getPropertyValue('--border-color')
                        },
                        grid: {
                            color: getComputedStyle(document.documentElement).getPropertyValue('--border-color')
                        },
                        pointLabels: {
                            color: getComputedStyle(document.documentElement).getPropertyValue('--text-color'),
                            font: {
                                family: 'Poppins'
                            }
                        },
                        ticks: {
                            color: getComputedStyle(document.documentElement).getPropertyValue('--text-color'),
                            backdropColor: 'transparent'
                        }
                    }
                }
            }
        });
    }
}

function updateReports() {
    const period = document.getElementById('periodSelect').value;
    const ageGroup = document.getElementById('ageGroupSelect').value;
    const program = document.getElementById('programSelect').value;
    
    console.log('Updating reports with filters:', { period, ageGroup, program });
    
    // Show loading state
    showToast('Updating reports...', 'info');
    
    // In a real application, this would fetch new data from the server
    // For now, simulate an API call
    setTimeout(() => {
        showToast('Reports updated successfully', 'success');
        
        // Update metrics based on filters (demo data)
        updateMetrics(period, ageGroup, program);
    }, 1000);
}

function updateMetrics(period, ageGroup, program) {
    // Update metric cards based on filters
    const metrics = {
        'weekly': { retention: 93.2, improvement: 16.8, performance: 74.5, injury: 2.5 },
        'monthly': { retention: 94.7, improvement: 18.3, performance: 76.5, injury: 2.3 },
        'quarterly': { retention: 95.1, improvement: 20.5, performance: 78.2, injury: 2.1 },
        'yearly': { retention: 96.3, improvement: 22.8, performance: 80.1, injury: 1.8 }
    };
    
    const selectedMetrics = metrics[period] || metrics.monthly;
    
    // Update metric values in the DOM
    const retentionElement = document.querySelector('.comparison-card:nth-child(1) .comparison-value');
    const improvementElement = document.querySelector('.comparison-card:nth-child(2) .comparison-value');
    const performanceElement = document.querySelector('.comparison-card:nth-child(3) .comparison-value');
    const injuryElement = document.querySelector('.comparison-card:nth-child(4) .comparison-value');
    
    if (retentionElement) retentionElement.textContent = selectedMetrics.retention + '%';
    if (improvementElement) improvementElement.textContent = '+' + selectedMetrics.improvement + '%';
    if (performanceElement) performanceElement.textContent = selectedMetrics.performance + '%';
    if (injuryElement) injuryElement.textContent = selectedMetrics.injury + '%';
}

function exportReport(format) {
    console.log(`Exporting report as ${format}`);
    
    showToast(`Generating ${format.toUpperCase()} report...`, 'info');
    
    // Simulate report generation
    setTimeout(() => {
        showToast(`${format.toUpperCase()} report generated successfully!`, 'success');
        
        // In a real application, this would trigger a download
        // For demo purposes, show a download link
        const downloadLink = document.createElement('a');
        downloadLink.href = '#';
        downloadLink.download = `talantascout-report-${new Date().toISOString().split('T')[0]}.${format}`;
        downloadLink.click();
    }, 2000);
}

function showToast(message, type = 'info') {
    // Reuse the same toast function from events.js
    // You might want to move this to a shared utility file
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
        
        // Add styles if not already present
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
                }
            `;
            document.head.appendChild(style);
        }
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