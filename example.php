<?php
session_start();
if (empty($_SESSION['user_id'])) {
  header('Location: /emergency_dashboard/login.html?err=1');
  exit;
}
?>
<!DOCTYPE html>
<html lang="ja">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>横浜市消防局 - 救急出動データ分析ダッシュボード</title>
    <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="stylesheet" href="./css/example.css">
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/luxon@3.3.0/build/global/luxon.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/chartjs-adapter-luxon@1.3.1/dist/chartjs-adapter-luxon.min.js"></script>
</head>
<body>
    <header>
        <div class="container">
            <div class="header-content">
                <div class="logo">
                    <div class="logo-icon"><i class="fas fa-fire-extinguisher"></i></div>
                    <div class="logo-text">横浜市消防局<br><span>救急出動データ分析</span></div>
                </div>
                <h1>救急出動データ分析ダッシュボード</h1>
                <div class="user-info">
                    <button class="logout-btn" onclick="location.href='logout.php'"><i class="fas fa-sign-out-alt"></i> ログアウト</button>
                </div>
            </div>
        </div>
    </header>
    
    <div class="container">
        <section class="controls">
            <div class="control-group">
                <label for="year-range">期間選択</label>
                <select id="year-range">
                    <option value="all">全期間 (2014-2024)</option>
                    <option value="5">過去5年</option>
                    <option value="3">過去3年</option>
                    <option value="1">過去1年</option>
                    <option value="custom">カスタム範囲</option>
                </select>
            </div>
            
            <div class="control-group" id="custom-range" style="display: none;">
                <label for="start-year">開始年</label>
                <select id="start-year">
                    <!-- JavaScriptで生成 -->
                </select>
            </div>
            
            <div class="control-group" id="custom-range-end" style="display: none;">
                <label for="end-year">終了年</label>
                <select id="end-year">
                    <!-- JavaScriptで生成 -->
                </select>
            </div>
            
            <div class="control-group">
                <label for="data-type">データ種類</label>
                <select id="data-type">
                    <option value="all">全てのデータ</option>
                    <option value="weekday">平日のみ</option>
                    <option value="weekend">週末のみ</option>
                    <option value="rainy">雨の日のみ</option>
                </select>
            </div>
            
            <div class="control-group">
                <label style="visibility: hidden;">更新</label>
                <button id="update-btn"><i class="fas fa-sync-alt"></i> 分析を更新</button>
            </div>
        </section>
        
        <section class="stats-cards">
            <div class="stat-card">
                <div class="stat-label">総出動件数</div>
                <div class="stat-value" id="total-incidents">12,458</div>
                <div class="stat-label">選択期間中</div>
            </div>
            
            <div class="stat-card">
                <div class="stat-label">平均日次件数</div>
                <div class="stat-value" id="daily-avg">34.2</div>
                <div class="stat-label">1日あたり</div>
            </div>
            
            <div class="stat-card">
                <div class="stat-label">最多出動時間帯</div>
                <div class="stat-value" id="peak-time">18-19時</div>
                <div class="stat-label">平均145件</div>
            </div>
            
            <div class="stat-card">
                <div class="stat-label">重症度比率</div>
                <div class="stat-value" id="severity-ratio">15%</div>
                <div class="stat-label">重症事例</div>
            </div>
        </section>
        
        <section class="charts-container">
            <div class="chart-card">
                <h3><i class="fas fa-clock"></i> 時間帯別出動件数</h3>
                <div class="chart-container">
                    <canvas id="timeChart"></canvas>
                </div>
            </div>
            
            <div class="chart-card">
                <h3><i class="fas fa-chart-line"></i> 月別出動件数推移</h3>
                <div class="chart-container">
                    <canvas id="monthlyChart"></canvas>
                </div>
            </div>
            
            <div class="chart-card">
                <h3><i class="fas fa-heartbeat"></i> 傷病程度割合</h3>
                <div class="chart-container">
                    <canvas id="severityChart"></canvas>
                </div>
            </div>
            
            <div class="chart-card">
                <h3><i class="fas fa-stethoscope"></i> 病気名別件数</h3>
                <div class="chart-container">
                    <canvas id="diseaseChart"></canvas>
                </div>
            </div>
        </section>
    </div>
    
    <footer>
        <div class="container">
            <p>横浜市消防局 - 救急出動データ分析システム</p>
            <p>© 2025 横浜市消防局 すべての権利予約</p>
        </div>
    </footer>

    <script src="./js/example.js"></script>
</body>
</html>