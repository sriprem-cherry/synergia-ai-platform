document.addEventListener('DOMContentLoaded', () => {
    
    // ---- Mobile Nav Toggle ----
    const mobileNavToggle = document.getElementById('mobileNavToggle');
    const sidebar = document.getElementById('sidebar');

    if (mobileNavToggle && sidebar) {
        mobileNavToggle.addEventListener('click', () => {
            sidebar.classList.toggle('open');
        });
    }

    // ---- Chart.js Setup ----
    const ctx = document.getElementById('performanceChart');
    if (ctx) {
        // Theme colors for checking dark mode
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        updateChartTheme(isDark);
    }
});

let myChart = null;

function updateChartTheme(isDark) {
    const ctx = document.getElementById('performanceChart');
    if (!ctx) return;

    const textColor = isDark ? '#94a3b8' : '#475569';
    const gridColor = isDark ? '#334155' : '#e2e8f0';

    if (myChart) {
        myChart.destroy();
    }

    myChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6', 'Week 7'],
            datasets: [
                {
                    label: 'Average Marks (%)',
                    data: [75, 78, 80, 79, 85, 88, 92],
                    borderColor: '#3b82f6', // primary-color
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    borderWidth: 3,
                    tension: 0.4,
                    fill: true,
                    yAxisID: 'y'
                },
                {
                    label: 'Attendance (%)',
                    data: [100, 95, 90, 85, 90, 95, 85],
                    borderColor: '#10b981', // success-color
                    backgroundColor: 'transparent',
                    borderWidth: 2,
                    borderDash: [5, 5],
                    tension: 0.2,
                    yAxisID: 'y1'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                mode: 'index',
                intersect: false,
            },
            plugins: {
                legend: {
                    position: 'top',
                    labels: { color: textColor, font: { family: "'Inter', sans-serif" } }
                },
                tooltip: {
                    backgroundColor: isDark ? '#1e293b' : '#ffffff',
                    titleColor: isDark ? '#ffffff' : '#0f172a',
                    bodyColor: isDark ? '#94a3b8' : '#475569',
                    borderColor: gridColor,
                    borderWidth: 1,
                    padding: 10,
                    boxPadding: 4,
                }
            },
            scales: {
                x: {
                    grid: { color: gridColor, drawBorder: false },
                    ticks: { color: textColor, font: { family: "'Inter', sans-serif" } }
                },
                y: {
                    type: 'linear',
                    display: true,
                    position: 'left',
                    grid: { color: gridColor, drawBorder: false },
                    ticks: { color: textColor, font: { family: "'Inter', sans-serif" } },
                    title: { display: true, text: 'Marks', color: textColor }
                },
                y1: {
                    type: 'linear',
                    display: true,
                    position: 'right',
                    grid: { drawOnChartArea: false }, 
                    ticks: { color: textColor, font: { family: "'Inter', sans-serif" } },
                    title: { display: true, text: 'Attendance', color: textColor },
                    min: 0, max: 100
                }
            }
        }
    });
}

// Re-render chart when theme is toggled
const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
        if (mutation.attributeName === 'data-theme') {
            const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
            updateChartTheme(isDark);
        }
    });
});

observer.observe(document.documentElement, { attributes: true });
