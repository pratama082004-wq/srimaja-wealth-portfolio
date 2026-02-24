function animateValue(obj, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const currentValue = Math.floor(progress * (end - start) + start);
        obj.innerHTML = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(currentValue);
        if (progress < 1) window.requestAnimationFrame(step);
    };
    window.requestAnimationFrame(step);
}

let myChart;

document.addEventListener("DOMContentLoaded", () => {
    // Animasi Angka
    const totalBalanceEl = document.getElementById("total-balance");
    const goldPriceEl = document.getElementById("gold-price");
    const btcPriceEl = document.getElementById("btc-price");

    if(totalBalanceEl) animateValue(totalBalanceEl, 0, 150000000, 2000);
    if(goldPriceEl) animateValue(goldPriceEl, 0, 1350000, 1500);
    if(btcPriceEl) animateValue(btcPriceEl, 0, 950000000, 2500);

    // Inisialisasi Chart Dashboard (Gaya Biru Google)
    const chartCanvas = document.getElementById('portfolioChart');
    if (chartCanvas) {
        const ctx = chartCanvas.getContext('2d');
        
        let gradient = ctx.createLinearGradient(0, 0, 0, 300);
        gradient.addColorStop(0, 'rgba(66, 133, 244, 0.6)'); // Biru Google
        gradient.addColorStop(1, 'rgba(66, 133, 244, 0)');

        myChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
                datasets: [{
                    data: [120000000, 125000000, 140000000, 150000000],
                    borderColor: '#4285F4', // Garis Biru Google
                    backgroundColor: gradient,
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 0,
                    pointHoverRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false, 
                plugins: { legend: { display: false }, tooltip: { mode: 'index', intersect: false } },
                scales: {
                    x: { grid: { display: false }, ticks: { color: 'rgba(255,255,255,0.6)' } },
                    y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { display: false } }
                }
            }
        });
    }
});

function updateChart(timeframe) {
    document.querySelectorAll('.timeframe-controls button').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    const dataSets = {
        '1W': { labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], data: [145, 146, 142, 148, 149, 150, 150] },
        '1M': { labels: ['W1', 'W2', 'W3', 'W4'], data: [120, 125, 140, 150] },
        '1Y': { labels: ['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov'], data: [90, 105, 115, 130, 145, 150] }
    };

    if(myChart) {
        myChart.data.labels = dataSets[timeframe].labels;
        myChart.data.datasets[0].data = dataSets[timeframe].data;
        myChart.update();
    }
}

// --- KHUSUS HALAMAN PORTFOLIO (Doughnut Chart Tema Google) ---
document.addEventListener("DOMContentLoaded", () => {
    const allocationCanvas = document.getElementById('allocationChart');
    if (allocationCanvas) {
        const ctxAlloc = allocationCanvas.getContext('2d');
        new Chart(ctxAlloc, {
            type: 'doughnut',
            data: {
                labels: ['Bitcoin', 'Gold', 'Astra (ASII)'],
                datasets: [{
                    data: [54, 26, 20], 
                    backgroundColor: [
                        'rgba(66, 133, 244, 0.85)', // Biru Google
                        'rgba(251, 188, 5, 0.85)',  // Kuning Google
                        'rgba(234, 67, 53, 0.85)'   // Merah Google
                    ],
                    borderColor: '#202124', // Warna dasar panel gelap Google
                    borderWidth: 4,
                    hoverOffset: 10
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '75%', 
                plugins: {
                    legend: {
                        position: 'right',
                        labels: { color: '#e8eaed', padding: 20, font: { family: 'Poppins' } }
                    }
                }
            }
        });
    }
});

// --- KHUSUS HALAMAN ANALYTICS (Bar Chart Tema Google) ---
document.addEventListener("DOMContentLoaded", () => {
    const barCanvas = document.getElementById('profitBarChart');
    if (barCanvas) {
        const ctxBar = barCanvas.getContext('2d');
        
        // Gradien untuk batang profit (Hijau Google)
        let gradientProfit = ctxBar.createLinearGradient(0, 0, 0, 400);
        gradientProfit.addColorStop(0, 'rgba(52, 168, 83, 0.8)'); 
        gradientProfit.addColorStop(1, 'rgba(52, 168, 83, 0.2)'); 

        // Gradien untuk batang loss (Merah Google)
        let gradientLoss = ctxBar.createLinearGradient(0, 0, 0, 400);
        gradientLoss.addColorStop(0, 'rgba(234, 67, 53, 0.8)'); 
        gradientLoss.addColorStop(1, 'rgba(234, 67, 53, 0.2)');

        new Chart(ctxBar, {
            type: 'bar',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
                datasets: [{
                    label: 'Profit/Loss (Juta Rp)',
                    data: [2.5, 3.1, -1.2, 4.5, 5.2, 1.8, 6.0, 4.2], 
                    backgroundColor: function(context) {
                        const index = context.dataIndex;
                        const value = context.dataset.data[index];
                        return value < 0 ? gradientLoss : gradientProfit; 
                    },
                    borderRadius: 8, 
                    borderSkipped: false
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                let label = context.dataset.label || '';
                                if (label) label += ': ';
                                if (context.parsed.y !== null) {
                                    label += 'Rp ' + context.parsed.y + ' Juta';
                                }
                                return label;
                            }
                        }
                    }
                },
                scales: {
                    x: { grid: { display: false }, ticks: { color: '#9aa0a6' } },
                    y: { 
                        grid: { color: 'rgba(255,255,255,0.05)', drawBorder: false }, 
                        ticks: { color: '#9aa0a6' } 
                    }
                }
            }
        });
    }
});

// --- KHUSUS HALAMAN HISTORY (Logika Filter Tabel) ---
function filterTable(type) {
    const buttons = document.querySelectorAll('#filterControls button');
    if (buttons.length > 0) {
        buttons.forEach(btn => btn.classList.remove('active'));
        event.target.classList.add('active');
    }

    const rows = document.querySelectorAll('#historyTable tbody tr');
    rows.forEach(row => {
        const rowType = row.getAttribute('data-type');
        
        if (type === 'all' || rowType === type) {
            row.style.display = ''; 
            row.style.animation = 'popIn 0.3s ease forwards'; 
        } else {
            row.style.display = 'none'; 
        }
    });
}

// --- KHUSUS HALAMAN SETTINGS (Tombol Toggle Interaktif) ---
function toggleSwitch(element) {
    element.classList.toggle('active');
}