<?php
session_start();

// DB接続設定
$DB_HOST = '127.0.0.1';
$DB_NAME = 'emergency_db';
$DB_USER = 'root';      // ← 実際のユーザー名に合わせてください
$DB_PASS = '';          // ← パスワードがあれば設定

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $username = $_POST['username'] ?? '';
    $password = $_POST['password'] ?? '';

    try {
        $pdo = new PDO("mysql:host=$DB_HOST;dbname=$DB_NAME;charset=utf8mb4",
                        $DB_USER, $DB_PASS,
                        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]);

        // ユーザー検索
        $stmt = $pdo->prepare("SELECT id, username, password FROM users WHERE username = :username LIMIT 1");
        $stmt->execute([':username' => $username]);
        $user = $stmt->fetch();

        if ($user && password_verify($password, $user['password'])) {
            // ログイン成功
            session_regenerate_id(true);
            $_SESSION['user_id'] = $user['id'];
            $_SESSION['username'] = $user['username'];

            header("Location: /emergency_dashboard/example.php");
            exit;
        } else {
            // 失敗
            header("Location: /emergency_dashboard/login.html?err=1");
            exit;
        }
    } catch (PDOException $e) {
        error_log("DB Error: " . $e->getMessage());
        header("Location: /emergency_dashboard/login.html?err=1");
        exit;
    }
} else {
    header("Location: /emergency_dashboard/login.html");
    exit;
}
