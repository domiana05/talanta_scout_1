// Platform Analysis JavaScript
document.addEventListener('DOMContentLoaded', function() {
    initializePlatformAnalysis();
});

let realtimeInterval = null;
let isRealtimeActive = false;
let currentChartData = {};
let chartZoomLevel = 1;

function initializePlatformAnalysis() {
    initializeCharts();
    initializeEventListeners();
    loadInitialData();
    updateRealtimeMetrics();
}

function initializeCharts() {
    renderMainChart();
    renderDemographicsChart();
    renderContentPerformanceChart();
    renderRevenueSourcesChart();
}

function renderMainChart() {
    const chart = document.getElementById('mainAnalyticsChart');
    const data = generateChartData(30, 100, 500);
    
    chart.innerHTML = `
        <div class="chart-visualization">
            <div class="chart-bars">
                ${data.map((value, index) => `
                    <div class="chart-bar" style="height: ${value}px;" title="Day ${index + 1}: ${value}"></div>
                `).join('')}
            </div>
            <div class="chart-labels">
                ${Array.from({length: 6}, (_, i) => `
                    <span>Day ${i * 5 + 1}</span>
                `).join('')}
            </div>
        </div>
    `;
}

function renderDemographicsChart() {
    const chart = document.getElementById('demographicsChart');
    chart.innerHTML = `
        <div class="pie-chart">
            <div class="pie-segment" title="Players: 65%"></div>
            <div class="pie-segment" title="Coaches: 20%"></div>
            <div class="pie-segment" title="Scouts: 15%"></div>
            <div class="chart-legend" style="position: absolute; bottom: 10px; left: 10px; font-size: 0.8rem;">
                <div style="color: var(--primary-color);">● Players: 65%</div>
                <div style="color: var(--primary-light);">● Coaches: 20%</div>
                <div style="color: var(--accent-color);">● Scouts: 15%</div>
            </div>
        </div>
    `;
}

function renderContentPerformanceChart() {
    const chart = document.getElementById('contentPerformanceChart');
    const data = [
        { label: 'Videos', value: 75 },
        { label: 'Articles', value: 60 },
        { label: 'Training', value: 85 },
        { label: 'Matches', value: 45 }
    ];
    
    chart.innerHTML = `
        <div class="chart-visualization">
            <div class="chart-bars">
                ${data.map(item => `
                    <div class="chart-bar" style="height: ${item.value}%; background: var(--accent-color);" title="${item.label}: ${item.value}%"></div>
                `).join('')}
            </div>
            <div class="chart-labels">
                ${data.map(item => `<span>${item.label}</span>`).join('')}
            </div>
        </div>
    `;
}

function renderRevenueSourcesChart() {
    const chart = document.getElementById('revenueSourcesChart');
    const data = [
        { label: 'Subscriptions', value: 65, color: 'var(--primary-color)' },
        { label: 'Training', value: 20, color: 'var(--primary-light)' },
        { label: 'Consulting', value: 10, color: 'var(--accent-color)' },
        { label: 'Other', value: 5, color: 'var(--success-color)' }
    ];
    
    chart.innerHTML = `
        <div class="chart-visualization">
            <div class="chart-bars">
                ${data.map(item => `
                    <div class="chart-bar" style="height: ${item.value}%; background: ${item.color};" title="${item.label}: ${item.value}%"></div>
                `).join('')}
            </div>
            <div class="chart-labels">
                ${data.map(item => `<span>${item.label}</span>`).join('')}
            </div>
        </div>
    `;
}

function generateChartData(count, min, max) {
    return Array.from({length: count}, () => 
        Math.floor(Math.random() * (max - min + 1)) + min
    );
}

function initializeEventListeners() {
    // Date Range Picker
    document.getElementById('dateRange').addEventListener('change', function() {
        if (this.value === 'custom') {
            showCustomDateModal();
        } else {
            updateChartsWithDateRange(this.value);
        }
    });
    
    // Custom Date Modal
    document.getElementById('closeCustomDateModal').addEventListener('click', function() {
        document.getElementById('customDateModal').classList.remove('active');
    });
    
    document.getElementById('cancelCustomDate').addEventListener('click', function() {
        document.getElementById('customDateModal').classList.remove('active');
        document.getElementById('dateRange').value = '30d';
    });
    
    document.getElementById('customDateForm').addEventListener('submit', function(e) {
        e.preventDefault();
        applyCustomDateRange();
    });
    
    // Analysis Tools
    document.getElementById('primaryMetric').addEventListener('change', updateMainChart);
    document.getElementById('chartType').addEventListener('change', updateChartType);
    document.getElementById('refreshData').addEventListener('click', refreshAllData);
    document.getElementById('generateReport').addEventListener('click', showReportModal);
    document.getElementById('exportData').addEventListener('click', exportAnalyticsData);
    document.getElementById('comparePeriods').addEventListener('click', comparePeriods);
    
    // Chart Controls
    document.querySelectorAll('.chart-zoom').forEach(btn => {
        btn.addEventListener('click', function() {
            const zoom = this.getAttribute('data-zoom');
            zoomChart(zoom);
        });
    });
    
    document.getElementById('resetZoom').addEventListener('click', resetChartZoom);
    document.getElementById('fullscreenChart').addEventListener('click', showFullscreenChart);
    
    // Refresh Chart Buttons
    document.getElementById('refreshDemographics').addEventListener('click', () => refreshChart('demographics'));
    document.getElementById('refreshContentPerformance').addEventListener('click', () => refreshChart('content-performance'));
    document.getElementById('refreshRevenueSources').addEventListener('click', () => refreshChart('revenue-sources'));
    
    // Insights Section
    document.getElementById('refreshInsights').addEventListener('click', refreshInsights);
    document.getElementById('generateInsights').addEventListener('click', generateNewInsights);
    
    // Insight Action Buttons
    document.addEventListener('click', function(e) {
        if (e.target.closest('.apply-insight')) {
            const insightId = e.target.closest('.apply-insight').getAttribute('data-insight');
            applyInsight(insightId);
        }
        
        if (e.target.closest('.investigate-insight')) {
            const insightId = e.target.closest('.investigate-insight').getAttribute('data-insight');
            investigateInsight(insightId);
        }
        
        if (e.target.closest('.implement-insight')) {
            const insightId = e.target.closest('.implement-insight').getAttribute('data-insight');
            implementInsight(insightId);
        }
        
        if (e.target.closest('.analyze-trend')) {
            const insightId = e.target.closest('.analyze-trend').getAttribute('data-insight');
            analyzeTrend(insightId);
        }
    });
    
    // KPI Detail Buttons
    document.querySelectorAll('.kpi-detail-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const metric = this.getAttribute('data-metric');
            showMetricDetails(metric);
        });
    });
    
    // Real-time Metrics
    document.getElementById('toggleRealtime').addEventListener('click', toggleRealtimeUpdates);
    document.getElementById('downloadMetrics').addEventListener('click', downloadMetricsSnapshot);
    
    // Report Modal
    document.getElementById('closeReportModal').addEventListener('click', function() {
        document.getElementById('reportModal').classList.remove('active');
    });
    
    document.getElementById('cancelReport').addEventListener('click', function() {
        document.getElementById('reportModal').classList.remove('active');
    });
    
    document.getElementById('reportForm').addEventListener('submit', function(e) {
        e.preventDefault();
        generateReport();
    });
    
    // Fullscreen Chart Modal
    document.getElementById('closeFullscreenChart').addEventListener('click', function() {
        document.getElementById('fullscreenChartModal').classList.remove('active');
    });
    
    document.getElementById('printChart').addEventListener('click', printChart);
    document.getElementById('downloadChart').addEventListener('click', downloadChartImage);
    
    // Close modals when clicking outside
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal-overlay')) {
            e.target.classList.remove('active');
        }
    });
}

function loadInitialData() {
    showToast('Loading platform analytics data...', 'info');
    
    // Simulate data loading
    setTimeout(() => {
        updateKPIValues();
        showToast('Analytics data loaded successfully!', 'success');
    }, 1500);
}

function updateKPIValues() {
    // Simulate dynamic KPI updates
    const kpis = [
        { id: 'active-users', base: 2847, variation: 0.125 },
        { id: 'content-views', base: 45231, variation: 0.231 },
        { id: 'revenue', base: 356420, variation: 0.187 },
        { id: 'engagement', base: 68.3, variation: -0.021 }
    ];
    
    kpis.forEach(kpi => {
        const element = document.querySelector(`[data-metric="${kpi.id}"]`).closest('.kpi-card');
        const numberElement = element.querySelector('.kpi-number');
        const changeElement = element.querySelector('.kpi-change');
        
        // Add some random variation to make it dynamic
        const randomVariation = (Math.random() - 0.5) * 0.1;
        const newValue = kpi.base * (1 + randomVariation);
        
        if (kpi.id === 'engagement') {
            numberElement.textContent = `${newValue.toFixed(1)}%`;
        } else if (kpi.id === 'revenue') {
            numberElement.textContent = `KSh ${Math.round(newValue).toLocaleString()}`;
        } else {
            numberElement.textContent = Math.round(newValue).toLocaleString();
        }
    });
}

function showCustomDateModal() {
    // Set default dates (last 30 days)
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - 30);
    
    document.getElementById('startDate').value = startDate.toISOString().split('T')[0];
    document.getElementById('endDate').value = endDate.toISOString().split('T')[0];
    
    document.getElementById('customDateModal').classList.add('active');
}

function applyCustomDateRange() {
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;
    
    showToast(`Applying custom date range: ${startDate} to ${endDate}`, 'info');
    
    // Simulate data update
    setTimeout(() => {
        document.getElementById('customDateModal').classList.remove('active');
        updateChartsWithDateRange('custom');
        showToast('Custom date range applied successfully!', 'success');
    }, 1000);
}

function updateChartsWithDateRange(range) {
    showToast(`Updating charts for ${range} period...`, 'info');
    
    // Simulate chart updates
    setTimeout(() => {
        renderMainChart();
        renderDemographicsChart();
        renderContentPerformanceChart();
        renderRevenueSourcesChart();
        showToast('Charts updated with new date range!', 'success');
    }, 800);
}

function updateMainChart() {
    const metric = document.getElementById('primaryMetric').value;
    const chartTitle = document.getElementById('mainChartTitle');
    
    const titles = {
        'users': 'User Activity Overview',
        'content': 'Content Performance Trends',
        'revenue': 'Revenue Growth Analysis',
        'engagement': 'Engagement Metrics'
    };
    
    chartTitle.textContent = titles[metric] || 'Analytics Overview';
    showToast(`Switched to ${metric} analysis`, 'info');
    renderMainChart();
}

function updateChartType() {
    const chartType = document.getElementById('chartType').value;
    showToast(`Changed to ${chartType} visualization`, 'info');
    // In real implementation, this would change the chart rendering
}

function refreshAllData() {
    showToast('Refreshing all analytics data...', 'info');
    
    // Simulate data refresh
    setTimeout(() => {
        updateKPIValues();
        initializeCharts();
        updateRealtimeMetrics();
        showToast('All data refreshed successfully!', 'success');
    }, 2000);
}

function refreshChart(chartType) {
    showToast(`Refreshing ${chartType.replace('-', ' ')} data...`, 'info');
    
    setTimeout(() => {
        switch(chartType) {
            case 'demographics':
                renderDemographicsChart();
                break;
            case 'content-performance':
                renderContentPerformanceChart();
                break;
            case 'revenue-sources':
                renderRevenueSourcesChart();
                break;
        }
        showToast(`${chartType.replace('-', ' ')} chart updated!`, 'success');
    }, 1000);
}

function zoomChart(direction) {
    const chart = document.getElementById('mainAnalyticsChart');
    
    if (direction === 'in' && chartZoomLevel < 2) {
        chartZoomLevel += 0.1;
    } else if (direction === 'out' && chartZoomLevel > 0.5) {
        chartZoomLevel -= 0.1;
    }
    
    chart.style.transform = `scale(${chartZoomLevel})`;
    chart.style.transformOrigin = 'center center';
    
    showToast(`Chart zoom: ${Math.round(chartZoomLevel * 100)}%`, 'info');
}

function resetChartZoom() {
    chartZoomLevel = 1;
    const chart = document.getElementById('mainAnalyticsChart');
    chart.style.transform = 'scale(1)';
    showToast('Chart zoom reset', 'info');
}

function showFullscreenChart() {
    const mainChart = document.getElementById('mainAnalyticsChart');
    const fullscreenChart = document.getElementById('fullscreenChartContent');
    const title = document.getElementById('mainChartTitle').textContent;
    
    document.getElementById('fullscreenChartTitle').textContent = title;
    fullscreenChart.innerHTML = mainChart.innerHTML;
    
    document.getElementById('fullscreenChartModal').classList.add('active');
}

function printChart() {
    showToast('Preparing chart for printing...', 'info');
    // In real implementation, this would open print dialog
    setTimeout(() => {
        window.print();
    }, 1000);
}

function downloadChartImage() {
    showToast('Downloading chart as image...', 'info');
    // In real implementation, this would generate and download chart image
    setTimeout(() => {
        showToast('Chart downloaded successfully!', 'success');
    }, 1500);
}

function showReportModal() {
    document.getElementById('reportModal').classList.add('active');
}

function generateReport() {
    const reportType = document.getElementById('reportType').value;
    const format = document.getElementById('reportFormat').value;
    const sections = Array.from(document.querySelectorAll('input[name="sections"]:checked'))
                         .map(input => input.value);
    
    showToast(`Generating ${reportType} report in ${format} format...`, 'info');
    
    // Simulate report generation
    setTimeout(() => {
        document.getElementById('reportModal').classList.remove('active');
        document.getElementById('reportForm').reset();
        showToast(`Report generated successfully! Download will start shortly.`, 'success');
        
        // Simulate download
        setTimeout(() => {
            showToast('Report download completed!', 'success');
        }, 2000);
    }, 3000);
}

function exportAnalyticsData() {
    showToast('Exporting analytics data...', 'info');
    
    // Simulate export process
    setTimeout(() => {
        showToast('Analytics data exported successfully!', 'success');
    }, 2000);
}

function comparePeriods() {
    showToast('Opening period comparison tool...', 'info');
    // In real implementation, this would open a comparison interface
    setTimeout(() => {
        showToast('Comparison tool loaded. Select periods to compare.', 'info');
    }, 1000);
}

function refreshInsights() {
    showToast('Refreshing AI insights...', 'info');
    
    // Simulate insights refresh
    setTimeout(() => {
        showToast('Latest insights loaded successfully!', 'success');
    }, 1500);
}

function generateNewInsights() {
    showToast('Generating new AI-powered insights...', 'info');
    
    // Simulate AI analysis
    setTimeout(() => {
        const newInsights = [
            "New trend detected: Video completion rates increased by 15% for mobile users",
            "Opportunity: Users from Nairobi show 40% higher engagement with local content",
            "Alert: Weekend activity shows 25% growth potential for live sessions"
        ];
        
        showToast('New insights generated! ' + newInsights[0], 'success');
    }, 3000);
}

function applyInsight(insightId) {
    showToast(`Applying insight: ${insightId}`, 'info');
    // In real implementation, this would apply the insight
    setTimeout(() => {
        showToast('Insight applied successfully! Changes will take effect shortly.', 'success');
    }, 1500);
}

function investigateInsight(insightId) {
    showToast(`Investigating insight: ${insightId}`, 'info');
    // In real implementation, this would open detailed investigation
    setTimeout(() => {
        showToast('Investigation complete. Check the detailed analysis panel.', 'success');
    }, 2000);
}

function implementInsight(insightId) {
    showToast(`Implementing recommendation: ${insightId}`, 'info');
    // In real implementation, this would implement the recommendation
    setTimeout(() => {
        showToast('Recommendation implemented successfully!', 'success');
    }, 1500);
}

function analyzeTrend(insightId) {
    showToast(`Analyzing trend: ${insightId}`, 'info');
    // In real implementation, this would perform deep trend analysis
    setTimeout(() => {
        showToast('Trend analysis complete. Detailed report available.', 'success');
    }, 2500);
}

function showMetricDetails(metric) {
    const metricTitles = {
        'active-users': 'Active Users Analysis',
        'content-views': 'Content Views Breakdown',
        'revenue': 'Revenue Analysis',
        'engagement': 'Engagement Metrics'
    };
    
    showToast(`Loading detailed analysis for: ${metricTitles[metric]}`, 'info');
    // In real implementation, this would show detailed metric analysis
}

function toggleRealtimeUpdates() {
    const button = document.getElementById('toggleRealtime');
    
    if (!isRealtimeActive) {
        // Start realtime updates
        isRealtimeActive = true;
        button.innerHTML = '<i class="fas fa-pause"></i> Pause Updates';
        button.classList.remove('btn-secondary');
        button.classList.add('btn-warning');
        
        realtimeInterval = setInterval(updateRealtimeMetrics, 3000);
        showToast('Real-time updates started', 'success');
    } else {
        // Stop realtime updates
        isRealtimeActive = false;
        button.innerHTML = '<i class="fas fa-play"></i> Start Live Updates';
        button.classList.remove('btn-warning');
        button.classList.add('btn-secondary');
        
        clearInterval(realtimeInterval);
        showToast('Real-time updates paused', 'info');
    }
}

function updateRealtimeMetrics() {
    if (!isRealtimeActive) return;
    
    // Update online users with random variation
    const onlineUsers = document.getElementById('currentOnlineUsers');
    const current = parseInt(onlineUsers.textContent);
    const change = Math.floor(Math.random() * 10) - 3; // -3 to +6
    const newValue = Math.max(0, current + change);
    onlineUsers.textContent = newValue;
    
    // Update active sessions
    const activeSessions = document.getElementById('activeSessions');
    const sessionsCurrent = parseInt(activeSessions.textContent);
    const sessionsChange = Math.floor(Math.random() * 8) - 2; // -2 to +5
    const sessionsNew = Math.max(0, sessionsCurrent + sessionsChange);
    activeSessions.textContent = sessionsNew;
    
    // Update today's uploads (only increase during day)
    const todayUploads = document.getElementById('todayUploads');
    const uploadsCurrent = parseInt(todayUploads.textContent);
    if (Math.random() > 0.7) { // 30% chance of new upload
        todayUploads.textContent = uploadsCurrent + 1;
    }
    
    // Update API requests
    const apiRequests = document.getElementById('apiRequests');
    const requestsCurrent = parseInt(apiRequests.textContent.replace(',', ''));
    const requestsChange = Math.floor(Math.random() * 200) - 50; // -50 to +149
    const requestsNew = Math.max(0, requestsCurrent + requestsChange);
    apiRequests.textContent = requestsNew.toLocaleString();
    
    // Update trend indicators
    updateTrendIndicators();
}

function updateTrendIndicators() {
    const trends = document.querySelectorAll('.metric-trend');
    
    trends.forEach(trend => {
        const isPositive = Math.random() > 0.3; // 70% chance positive
        const change = Math.floor(Math.random() * 20) + 1;
        
        if (isPositive) {
            trend.className = 'metric-trend positive';
            trend.innerHTML = `<i class="fas fa-arrow-up"></i> ${change} increase`;
        } else {
            trend.className = 'metric-trend negative';
            trend.innerHTML = `<i class="fas fa-arrow-down"></i> ${change} decrease`;
        }
    });
}

function downloadMetricsSnapshot() {
    showToast('Downloading real-time metrics snapshot...', 'info');
    
    // Simulate download process
    setTimeout(() => {
        showToast('Metrics snapshot downloaded successfully!', 'success');
    }, 1500);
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

// Add some CSS for additional button styles
const additionalStyles = document.createElement('style');
additionalStyles.textContent = `
    .btn-warning {
        background: linear-gradient(135deg, #FF9800, #FF5722);
        color: white;
    }
    
    .btn-warning:hover {
        background: linear-gradient(135deg, #F57C00, #E64A19);
        transform: translateY(-2px);
    }
    
    .chart-legend {
        background: rgba(255, 255, 255, 0.9);
        padding: var(--spacing-sm);
        border-radius: var(--border-radius);
        border: 1px solid var(--border-light);
    }
    
    @media (max-width: 768px) {
        .chart-legend {
            position: static !important;
            margin-top: var(--spacing-md);
        }
    }
`;
document.head.appendChild(additionalStyles);