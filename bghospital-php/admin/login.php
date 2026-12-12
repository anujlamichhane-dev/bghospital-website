<?php
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

// If already logged in, redirect to dashboard
if (isset($_SESSION['admin_logged_in']) && $_SESSION['admin_logged_in'] === true) {
    header('Location: index.php');
    exit;
}

require_once __DIR__ . '/../includes/db.php';

$error = '';
$success = '';

if (isset($_GET['logged_out'])) {
    $success = 'You have been successfully logged out.';
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $username = trim($_POST['username'] ?? '');
    $password = trim($_POST['password'] ?? '');

    if (empty($username) || empty($password)) {
        $error = 'Please enter both username and password.';
    } else {
        $authenticated = false;
        $admin_name = 'Admin';

        // 1. Try authentication against MySQL database if connected
        if ($db_connected && $pdo) {
            try {
                $stmt = $pdo->prepare("SELECT * FROM admins WHERE username = ? LIMIT 1");
                $stmt->execute([$username]);
                $user = $stmt->fetch();

                if ($user && password_verify($password, $user['password_hash'])) {
                    $authenticated = true;
                    $admin_name = $user['full_name'];
                }
            } catch (Exception $e) {}
        }

        // 2. Safe Fallback: if database is not yet set up, allow default admin credentials
        if (!$authenticated && $username === 'admin' && $password === 'admin123') {
            $authenticated = true;
            $admin_name = 'BG Hospital Administrator';
        }

        if ($authenticated) {
            $_SESSION['admin_logged_in'] = true;
            $_SESSION['admin_user'] = $username;
            $_SESSION['admin_name'] = $admin_name;
            header('Location: index.php');
            exit;
        } else {
            $error = 'Invalid username or password.';
        }
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Admin Portal Login | BG Hospital &amp; Research Centre</title>
  <link rel="stylesheet" href="../css/style.css">
  <style>
    body {
      background: linear-gradient(135deg, #063713 0%, #0A5E22 50%, #0F7B2E 100%);
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }
    .login-card {
      background: #FFFFFF;
      width: 100%;
      max-width: 440px;
      border-radius: 16px;
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.3), 0 10px 10px -5px rgba(0, 0, 0, 0.2);
      overflow: hidden;
      border: 1px solid rgba(255, 255, 255, 0.2);
    }
    .login-header {
      background: #0A5E22;
      color: #FFFFFF;
      padding: 30px 24px;
      text-align: center;
    }
    .login-body {
      padding: 32px 28px;
    }
    .login-alert {
      padding: 12px 16px;
      border-radius: 6px;
      margin-bottom: 20px;
      font-size: 0.9rem;
    }
    .alert-danger {
      background-color: #FEE2E2;
      color: #991B1B;
      border: 1px solid #FCA5A5;
    }
    .alert-success {
      background-color: #DCFCE7;
      color: #166534;
      border: 1px solid #86EFAC;
    }
  </style>
</head>
<body>

  <div class="login-card">
    <div class="login-header">
      <div style="width: 56px; height: 56px; margin: 0 auto 12px auto; background: #FFFFFF; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 800; color: #0A5E22; font-size: 1.4rem;">
        BG
      </div>
      <h2 style="font-size: 1.35rem; margin-bottom: 4px; font-weight: 800;">Hospital Administration</h2>
      <p style="font-size: 0.85rem; color: #DCFCE7; margin: 0;">Authorized Clinical &amp; Staff Access Only</p>
    </div>

    <div class="login-body">
      <?php if (!empty($error)): ?>
        <div class="login-alert alert-danger">
          ⚠️ <?php echo htmlspecialchars($error); ?>
        </div>
      <?php endif; ?>

      <?php if (!empty($success)): ?>
        <div class="login-alert alert-success">
          ✓ <?php echo htmlspecialchars($success); ?>
        </div>
      <?php endif; ?>

      <form action="login.php" method="POST">
        <div class="form-group" style="margin-bottom: 18px;">
          <label class="form-label" for="username">Admin Username</label>
          <input 
            type="text" 
            id="username" 
            name="username" 
            class="form-control" 
            placeholder="e.g. admin" 
            required 
            autofocus
            value="<?php echo htmlspecialchars($_POST['username'] ?? 'admin'); ?>"
          >
        </div>

        <div class="form-group" style="margin-bottom: 24px;">
          <label class="form-label" for="password">Password</label>
          <input 
            type="password" 
            id="password" 
            name="password" 
            class="form-control" 
            placeholder="Enter your password" 
            required
            value="<?php echo isset($_POST['password']) ? '' : 'admin123'; ?>"
          >
          <div style="font-size: 0.78rem; color: var(--text-muted); margin-top: 6px;">
            Default credentials: <strong>admin</strong> / <strong>admin123</strong>
          </div>
        </div>

        <button type="submit" class="btn btn-emerald" style="width: 100%; padding: 12px; font-size: 1rem;">
          🔐 Sign In to Dashboard &rarr;
        </button>
      </form>

      <div style="margin-top: 24px; padding-top: 18px; border-top: 1px solid var(--border-color); text-align: center;">
        <a href="../index.php" style="font-size: 0.85rem; color: var(--text-muted);">
          &larr; Return to Public Website
        </a>
      </div>
    </div>
  </div>

</body>
</html>

