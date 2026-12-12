<?php
require_once __DIR__ . '/auth_check.php';
require_once __DIR__ . '/../includes/db.php';
require_once __DIR__ . '/../includes/icons.php';

if (!isset($admin_active)) {
    $admin_active = 'dashboard';
}

// Get count of unread inquiries if connected
$new_inquiries_count = 0;
if ($db_connected && $pdo) {
    try {
        $stmt = $pdo->query("SELECT COUNT(*) FROM contact_inquiries WHERE status = 'new'");
        $new_inquiries_count = (int)$stmt->fetchColumn();
    } catch (Exception $e) {}
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title><?php echo isset($admin_title) ? htmlspecialchars($admin_title) : 'Hospital Admin Portal'; ?> | BG Hospital</title>
  <link rel="stylesheet" href="../css/style.css">
  <style>
    /* Admin Specific Styling */
    .admin-body {
      background-color: #F8FAFC;
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }
    .admin-topbar {
      background-color: #063713;
      color: #DCFCE7;
      padding: 10px 24px;
      font-size: 0.85rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }
    .admin-nav-bar {
      background-color: #FFFFFF;
      border-bottom: 2px solid var(--mint-border);
      padding: 0 24px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      box-shadow: var(--shadow-sm);
      position: sticky;
      top: 0;
      z-index: 999;
    }
    .admin-brand {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 14px 0;
      text-decoration: none;
    }
    .admin-brand-badge {
      background: var(--dark-green);
      color: #FFFFFF;
      font-weight: 800;
      font-size: 1rem;
      width: 38px;
      height: 38px;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .admin-menu-tabs {
      display: flex;
      list-style: none;
      gap: 4px;
      margin: 0;
      padding: 0;
    }
    .admin-tab-link {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 18px 14px;
      color: var(--text-dark);
      font-weight: 600;
      font-size: 0.9rem;
      border-bottom: 3px solid transparent;
      text-decoration: none;
      transition: var(--transition);
      white-space: nowrap;
    }
    .admin-tab-link:hover {
      color: var(--primary-green);
      background-color: var(--mint-bg);
    }
    .admin-tab-link.active {
      color: var(--dark-green);
      border-bottom-color: var(--primary-green);
      background-color: var(--mint-bg);
    }
    .admin-badge-count {
      background-color: var(--emergency-red);
      color: #FFFFFF;
      font-size: 0.7rem;
      font-weight: 800;
      padding: 2px 6px;
      border-radius: 9999px;
    }
    .admin-container {
      max-width: 1400px;
      width: 100%;
      margin: 30px auto;
      padding: 0 24px;
      flex-grow: 1;
    }
    .admin-card {
      background: #FFFFFF;
      border: 1px solid var(--border-color);
      border-radius: var(--radius-lg);
      padding: 28px;
      box-shadow: var(--shadow-sm);
      margin-bottom: 28px;
    }
    .admin-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.9rem;
    }
    .admin-table th {
      background-color: #F1F5F9;
      color: var(--text-dark);
      font-weight: 700;
      padding: 12px 14px;
      text-align: left;
      border-bottom: 2px solid var(--border-color);
    }
    .admin-table td {
      padding: 12px 14px;
      border-bottom: 1px solid var(--border-color);
      vertical-align: middle;
    }
    .admin-table tr:hover {
      background-color: #F8FAFC;
    }
    .status-badge {
      display: inline-block;
      font-size: 0.75rem;
      font-weight: 700;
      padding: 3px 8px;
      border-radius: 9999px;
      text-transform: uppercase;
    }
    .status-badge.new {
      background-color: #FEE2E2;
      color: var(--emergency-red);
    }
    .status-badge.read {
      background-color: var(--mint-bg);
      color: var(--primary-green);
    }
    .status-badge.active {
      background-color: var(--mint-bg);
      color: var(--primary-green);
    }
    .status-badge.inactive {
      background-color: #F1F5F9;
      color: var(--text-muted);
    }
  </style>
</head>
<body class="admin-body">

  <!-- Admin Top Status Bar -->
  <aside class="admin-topbar">
    <div>
      <span>🏥 <strong>BG Hospital &amp; Research Centre</strong> &bull; Administration Console</span>
    </div>
    <div style="display: flex; gap: 18px; align-items: center;">
      <span>👤 Logged in as: <strong><?php echo htmlspecialchars($_SESSION['admin_name'] ?? 'Admin'); ?></strong></span>
      <?php if ($db_connected): ?>
        <span style="color: #86EFAC;">● MySQL: Connected (<?php echo htmlspecialchars(DB_NAME); ?>)</span>
      <?php else: ?>
        <span style="color: #FCA5A5;">○ MySQL: Not Connected (Using Seed Data)</span>
      <?php endif; ?>
      <a href="../index.php" target="_blank" style="color: #FFFFFF; font-weight: 600; text-decoration: underline;">
        Open Live Website ↗
      </a>
      <a href="logout.php" style="color: #FCA5A5; font-weight: 600;">Sign Out</a>
    </div>
  </aside>

  <!-- Admin Navigation Tabs -->
  <header class="admin-nav-bar">
    <a href="index.php" class="admin-brand">
      <div class="admin-brand-badge">BG</div>
      <div>
        <strong style="font-size: 1.05rem; color: var(--dark-green); display: block;">BG Admin Portal</strong>
        <span style="font-size: 0.75rem; color: var(--text-muted);">Manage Doctors, Slides, &amp; Inquiries</span>
      </div>
    </a>

    <nav>
      <ul class="admin-menu-tabs">
        <li>
          <a href="index.php" class="admin-tab-link <?php echo ($admin_active === 'dashboard') ? 'active' : ''; ?>">
            <?php echo bgh_icon('activity', 16); ?> Dashboard
          </a>
        </li>
        <li>
          <a href="inquiries.php" class="admin-tab-link <?php echo ($admin_active === 'inquiries') ? 'active' : ''; ?>">
            <?php echo bgh_icon('mail', 16); ?> Patient Inquiries
            <?php if ($new_inquiries_count > 0): ?>
              <span class="admin-badge-count"><?php echo $new_inquiries_count; ?></span>
            <?php endif; ?>
          </a>
        </li>
        <li>
          <a href="doctors.php" class="admin-tab-link <?php echo ($admin_active === 'doctors') ? 'active' : ''; ?>">
            <?php echo bgh_icon('stethoscope', 16); ?> Doctors Roster
          </a>
        </li>
        <li>
          <a href="slider.php" class="admin-tab-link <?php echo ($admin_active === 'slider') ? 'active' : ''; ?>">
            <?php echo bgh_icon('sun', 16); ?> Hero Slider &amp; Images
          </a>
        </li>
        <li>
          <a href="settings.php" class="admin-tab-link <?php echo ($admin_active === 'settings') ? 'active' : ''; ?>">
            <?php echo bgh_icon('shield', 16); ?> Hospital Info
          </a>
        </li>
      </ul>
    </nav>
  </header>

