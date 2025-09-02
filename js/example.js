// データ生成関数（実際のアプリではAPIから取得）
function generateData(yearRange) {
    // 時間帯別データ
    const hourlyData = Array.from({length: 24}, (_, i) => {
        const baseValue = i >= 8 && i <= 18 ? 
            Math.floor(Math.random() * 30) + 100 : 
            Math.floor(Math.random() * 20) + 30;
        return baseValue * (1 + (2024 - yearRange[0]) * 0.05);
    });
    
    // 月別データ
    const monthlyData = Array.from({length: 12}, (_, i) => {
        const baseValue = i >= 5 && i <= 8 ? 
            Math.floor(Math.random() * 100) + 400 : 
            Math.floor(Math.random() * 80) + 300;
        return baseValue * (1 + (2024 - yearRange[0]) * 0.05);
    });
    
    // 傷病程度データ
    const severityData = [
        Math.floor(Math.random() * 5) + 10, // 重症
        Math.floor(Math.random() * 10) + 30, // 中等症
        Math.floor(Math.random() * 10) + 55  // 軽症
    ];
    
    // 病気名別データ
    const diseases = ['心疾患', '脳血管障害', '呼吸器疾患', '外傷', '中毒', '熱中症', 'その他'];
    const diseaseData = diseases.map(() => Math.floor(Math.random() * 200) + 100);
    
    return {
        hourly: hourlyData,
        monthly: monthlyData,
        severity: severityData,
        diseases: diseaseData,
        total: Math.floor(hourlyData.reduce((a, b) => a + b, 0) * 365 * (yearRange[1] - yearRange[0] + 1) / 10),
        dailyAvg: Math.floor(hourlyData.reduce((a, b) => a + b, 0) / 10),
        peakTime: `${hourlyData.indexOf(Math.max(...hourlyData))}:00-${hourlyData.indexOf(Math.max(...hourlyData)) + 1}:00`,
        severityRatio: severityData[0]
    };
}

// 年選択オプションの生成
const startYearSelect = document.getElementById('start-year');
const endYearSelect = document.getElementById('end-year');

for (let year = 2014; year <= 2024; year++) {
    const option1 = document.createElement('option');
    option1.value = year;
    option1.textContent = `${year}年`;
    
    const option2 = document.createElement('option');
    option2.value = year;
    option2.textContent = `${year}年`;
    
    if (year === 2014) {
        option1.selected = true;
    }
    if (year === 2024) {
        option2.selected = true;
    }
    
    startYearSelect.appendChild(option1);
    endYearSelect.appendChild(option2);
}

// 期間選択の表示切り替え
document.getElementById('year-range').addEventListener('change', function() {
    const customRange = document.getElementById('custom-range');
    const customRangeEnd = document.getElementById('custom-range-end');
    
    if (this.value === 'custom') {
        customRange.style.display = 'flex';
        customRangeEnd.style.display = 'flex';
    } else {
        customRange.style.display = 'none';
        customRangeEnd.style.display = 'none';
    }
});

// 初期データ生成
let currentData = generateData([2014, 2024]);

// グラフの初期化
const timeCtx = document.getElementById('timeChart').getContext('2d');
const timeChart = new Chart(timeCtx, {
    type: 'line',
    data: {
        labels: Array.from({length: 24}, (_, i) => `${i}時`),
        datasets: [{
            label: '出動件数',
            data: currentData.hourly,
            borderColor: '#0d4a89',
            backgroundColor: 'rgba(13, 74, 137, 0.1)',
            borderWidth: 2,
            fill: true,
            tension: 0.3
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            y: {
                beginAtZero: true,
                title: {
                    display: true,
                    text: '件数'
                }
            }
        }
    }
});

const monthlyCtx = document.getElementById('monthlyChart').getContext('2d');
const monthlyChart = new Chart(monthlyCtx, {
    type: 'bar',
    data: {
        labels: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
        datasets: [{
            label: '月別件数',
            data: currentData.monthly,
            backgroundColor: 'rgba(13, 74, 137, 0.7)',
            borderWidth: 1
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            y: {
                beginAtZero: true,
                title: {
                    display: true,
                    text: '件数'
                }
            }
        }
    }
});

const severityCtx = document.getElementById('severityChart').getContext('2d');
const severityChart = new Chart(severityCtx, {
    type: 'doughnut',
    data: {
        labels: ['重症', '中等症', '軽症'],
        datasets: [{
            data: currentData.severity,
            backgroundColor: [
                'rgba(220, 53, 69, 0.7)',
                'rgba(255, 193, 7, 0.7)',
                'rgba(40, 167, 69, 0.7)'
            ],
            borderWidth: 1
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom'
            }
        }
    }
});

const diseaseCtx = document.getElementById('diseaseChart').getContext('2d');
const diseaseChart = new Chart(diseaseCtx, {
    type: 'bar',
    data: {
        labels: ['心疾患', '脳血管障害', '呼吸器疾患', '外傷', '中毒', '熱中症', 'その他'],
        datasets: [{
            label: '件数',
            data: currentData.diseases,
            backgroundColor: [
                'rgba(220, 53, 69, 0.7)',
                'rgba(111, 66, 193, 0.7)',
                'rgba(32, 201, 151, 0.7)',
                'rgba(253, 126, 20, 0.7)',
                'rgba(13, 74, 137, 0.7)',
                'rgba(255, 193, 7, 0.7)',
                'rgba(108, 117, 125, 0.7)'
            ],
            borderWidth: 1
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            y: {
                beginAtZero: true,
                title: {
                    display: true,
                    text: '件数'
                }
            }
        }
    }
});

// 更新ボタンの処理
document.getElementById('update-btn').addEventListener('click', function() {
    const yearRange = document.getElementById('year-range').value;
    let range;
    
    if (yearRange === 'custom') {
        const startYear = parseInt(document.getElementById('start-year').value);
        const endYear = parseInt(document.getElementById('end-year').value);
        range = [startYear, endYear];
    } else if (yearRange === 'all') {
        range = [2014, 2024];
    } else {
        const years = parseInt(yearRange);
        range = [2024 - years + 1, 2024];
    }
    
    // データ更新
    currentData = generateData(range);
    
    // 統計情報更新
    document.getElementById('total-incidents').textContent = currentData.total.toLocaleString();
    document.getElementById('daily-avg').textContent = currentData.dailyAvg;
    document.getElementById('peak-time').textContent = currentData.peakTime;
    document.getElementById('severity-ratio').textContent = `${currentData.severityRatio}%`;
    
    // グラフ更新
    timeChart.data.datasets[0].data = currentData.hourly;
    timeChart.update();
    
    monthlyChart.data.datasets[0].data = currentData.monthly;
    monthlyChart.update();
    
    severityChart.data.datasets[0].data = currentData.severity;
    severityChart.update();
    
    diseaseChart.data.datasets[0].data = currentData.diseases;
    diseaseChart.update();
});