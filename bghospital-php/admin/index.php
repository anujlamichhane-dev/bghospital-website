<?php
$admin_active = 'dashboard';
$admin_title = 'Dashboard Overview';
require_once __DIR__ . '/header.php';

// Fetch metrics
$total_inquiries = 0;
$unread_inquiries = 0;
$total_doctors = 0;
$active_slides = 0;
$recent_inquiries = [];

if ($db_connected && $pdo) {
    try {
        $total_inquiries = (int)$pdo->query("SELECT COUNT(*) FROM contact_inquiries")->fetchColumn();
        $unread_inquiries = (int)$pdo->query("SELECT COUNT(*) FROM contact_inquiries WHERE status = 'new'")->fetchColumn();
        $total_doctors = (int)$pdo->query("SELECT COUNT(*) FROM doctors")->fetchColumn();
        $active_slides = (int)$pdo->query("SELECT COUNT(*) FROM slider_images WHERE is_active = 1")->fetchColumn();

        $stmt = $pdo->query("SELECT * FROM contact_inquiries ORDER BY created_at DESC LIMIT 5");
        $recent_inquiries = $stmt->fetchAll();
    } catch (Exception $e) {}
} else {
    // Fallback seed metrics
    $total_doctors = count(get_doctors());
    $active_slides = count(get_slider_images());
}
?>

<div class="admin-container">

  <!-- Welcome Banner -->
  <div style="margin-bottom: 24px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 14px;">
    <div>
      <h1 style="color: var(--dark-green); font-size: 1.8rem; margin-bottom: 4px; font-weight: 800;">
        Welcome, <?php echo htmlspecialchars($_SESSION['admin_name'] ?? 'Administrator'); ?> 👋
      </h1>
      <p style="color: var(--text-muted); font-size: 0.95rem; margin: 0;">
        Manage BG Hospital patient inquiries, doctors roster, hero images, and contact hotlines.
      </p>
    </div>
    <div style="display: flex; gap: 10px;">
      <a href="doctors.php?action=add" class="btn btn-emerald" style="padding: 10px 18px; font-size: 0.88rem;">
        + Add New Doctor
      </a>
      <a href="slider.php" class="btn btn-primary" style="padding: 10px 18px; font-size: 0.88rem; border: 1px solid var(--border-color);">
        Upload Slide Image
      </a>
    </div>
  </div>

  <!-- Database Connection Banner -->
  <?php if (!$db_connected): ?>
    <div style="background-color: #FEF3C7; border-left: 4px solid #D97706; padding: 18px 20px; border-radius: 8px; margin-bottom: 24px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
      <div>
        <strong style="color: #92400E; font-size: 1rem; display: block;">Database Notice: MySQL is not connected yet</strong>
        <span style="color: #B45309; font-size: 0.875rem;">
          Your public website is running smoothly using default seed data. To connect your local MySQL database, start MySQL in XAMPP and import <code>database/schema.sql</code>.
        </span>
      </div>
      <a href="#db-instructions" style="background: #D97706; color: #FFFFFF; padding: 8px 16px; border-radius: 6px; font-size: 0.85rem; font-weight: 600; text-decoration: none;">
        See Setup Guide &darr;
      </a>
    </div>
  <?php else: ?>
    <div style="background-color: var(--mint-bg); border-left: 4px solid var(--primary-green); padding: 14px 20px; border-radius: 8px; margin-bottom: 24px; font-size: 0.9rem; color: var(--dark-green);">
      ✅ <strong>Database Connected:</strong> MySQL database <code>bghospital_db</code> is active and synchronizing live with the public website.
    </div>
  <?php endif; ?>

  <!-- Metric Statistics Cards Grid -->
  <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 20px; margin-bottom: 30px;">
    
    <!-- Card 1: Inquiries -->
    <div class="admin-card" style="margin-bottom: 0; padding: 22px;">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
        <span style="font-size: 0.85rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase;">Patient Inquiries</span>
        <span style="font-size: 1.5rem;">📬</span>
      </div>
      <div style="font-size: 2.2rem; font-weight: 800; color: var(--dark-green); line-height: 1.2;">
        <?php echo $total_inquiries; ?>
      </div>
      <div style="font-size: 0.825rem; color: var(--text-muted); margin-top: 6px;">
        <span style="color: var(--emergency-red); font-weight: 700;"><?php echo $unread_inquiries; ?> unread</span> &bull; 
        <a href="inquiries.php" style="color: var(--primary-green); font-weight: 600;">View all &rarr;</a>
      </div>
    </div>

    <!-- Card 2: Doctors -->
    <div class="admin-card" style="margin-bottom: 0; padding: 22px;">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
        <span style="font-size: 0.85rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase;">Medical Staff</span>
        <span style="font-size: 1.5rem;">👨‍⚕️</span>
      </div>
      <div style="font-size: 2.2rem; font-weight: 800; color: var(--primary-green); line-height: 1.2;">
        <?php echo $total_doctors; ?>
      </div>
      <div style="font-size: 0.825rem; color: var(--text-muted); margin-top: 6px;">
        Specialists, surgeons &amp; duty doctors &bull; 
        <a href="doctors.php" style="color: var(--primary-green); font-weight: 600;">Manage &rarr;</a>
      </div>
    </div>

    <!-- Card 3: Slider Images -->
    <div class="admin-card" style="margin-bottom: 0; padding: 22px;">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
        <span style="font-size: 0.85rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase;">Hero Slides</span>
        <span style="font-size: 1.5rem;">🖼️</span>
      </div>
      <div style="font-size: 2.2rem; font-weight: 800; color: var(--dark-green); line-height: 1.2;">
        <?php echo $active_slides; ?>
      </div>
      <div style="font-size: 0.825rem; color: var(--text-muted); margin-top: 6px;">
        Active homepage slides &bull; 
        <a href="slider.php" style="color: var(--primary-green); font-weight: 600;">Edit &rarr;</a>
      </div>
    </div>

    <!-- Card 4: 24/7 Hotline -->
    <div class="admin-card" style="margin-bottom: 0; padding: 22px; border-left: 4px solid var(--emergency-red);">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
        <span style="font-size: 0.85rem; font-weight: 700; color: var(--emergency-red); text-transform: uppercase;">Emergency Status</span>
        <span style="font-size: 1.5rem;">🚨</span>
      </div>
      <div style="font-size: 1.3rem; font-weight: 800; color: var(--emergency-red); line-height: 1.4;">
        +977-61-538975
      </div>
      <div style="font-size: 0.825rem; color: var(--text-muted); margin-top: 6px;">
        Reception: +977-61-526016 &bull; 
        <a href="settings.php" style="color: var(--primary-green); font-weight: 600;">Change &rarr;</a>
      </div>
    </div>

  </div>

  <!-- Recent Inquiries Section -->
  <div class="admin-card">
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; flex-wrap: wrap; gap: 10px;">
      <div>
        <h3 style="color: var(--dark-green); font-size: 1.25rem; margin: 0;">Latest Patient &amp; Visitor Inquiries</h3>
        <span style="font-size: 0.85rem; color: var(--text-muted);">Incoming messages submitted via the website contact form</span>
      </div>
      <a href="inquiries.php" class="btn btn-outline" style="color: var(--primary-green); border-color: var(--primary-green); padding: 8px 16px; font-size: 0.85rem;">
        View All Inquiries &rarr;
      </a>
    </div>

    <?php if (empty($recent_inquiries)): ?>
      <div style="text-align: center; padding: 40px 20px; background-color: var(--bg-light); border-radius: var(--radius-md);">
        <span style="font-size: 2.2rem; display: block; margin-bottom: 8px;">📭</span>
        <h4 style="color: var(--text-dark); margin-bottom: 4px;">No new patient inquiries yet</h4>
        <p style="color: var(--text-muted); font-size: 0.9rem; margin: 0;">
          When visitors fill out the form on <code>contact.php</code>, their messages will appear here.
        </p>
      </div>
    <?php else: ?>
      <div style="overflow-x: auto;">
        <table class="admin-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Name</th>
              <th>Phone</th>
              <th>Department</th>
              <th>Message Snippet</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <?php foreach ($recent_inquiries as $inq): ?>
              <tr>
                <td style="white-space: nowrap; color: var(--text-muted); font-size: 0.825rem;">
                  <?php echo date('M j, Y g:i A', strtotime($inq['created_at'])); ?>
                </td>
                <td><strong><?php echo htmlspecialchars($inq['name']); ?></strong></td>
                <td><a href="tel:<?php echo htmlspecialchars($inq['phone']); ?>"><?php echo htmlspecialchars($inq['phone']); ?></a></td>
                <td><span class="service-badge" style="margin: 0;"><?php echo htmlspecialchars($inq['department']); ?></span></td>
                <td style="color: var(--text-muted); max-width: 280px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                  <?php echo htmlspecialchars($inq['message']); ?>
                </td>
                <td>
                  <span class="status-badge <?php echo htmlspecialchars($inq['status']); ?>">
                    <?php echo htmlspecialchars($inq['status']); ?>
                  </span>
                </td>
                <td>
                  <a href="inquiries.php?view=<?php echo (int)$inq['id']; ?>" style="color: var(--primary-green); font-weight: 700;">
                    View &rarr;
                  </a>
                </td>
              </tr>
            <?php endforeach; ?>
          </tbody>
        </table>
      </div>
    <?php endif; ?>
  </div>

  <!-- Local Database Setup Guide Box -->
  <div class="admin-card" id="db-instructions" style="background: linear-gradient(135deg, var(--mint-bg), #FFFFFF); border: 1px solid var(--mint-border);">
    <h3 style="color: var(--dark-green); font-size: 1.25rem; margin-bottom: 10px; display: flex; align-items: center; gap: 8px;">
      🗄️ How to Connect MySQL on Your Local Server
    </h3>
    <p style="font-size: 0.95rem; color: var(--text-dark); line-height: 1.6; margin-bottom: 16px;">
      To make form submissions, doctor additions, and slider changes persist into your local MySQL database:
    </p>

    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 16px;">
      <div style="background: #FFFFFF; padding: 16px; border-radius: var(--radius-sm); border: 1px solid var(--border-color);">
        <strong style="color: var(--dark-green); display: block; margin-bottom: 4px;">Step 1: Start MySQL</strong>
        <p style="font-size: 0.85rem; color: var(--text-muted); margin: 0;">
          Open your <strong>XAMPP Control Panel</strong> and click the <strong>Start</strong> button next to <strong>MySQL</strong>.
        </p>
      </div>

      <div style="background: #FFFFFF; padding: 16px; border-radius: var(--radius-sm); border: 1px solid var(--border-color);">
        <strong style="color: var(--dark-green); display: block; margin-bottom: 4px;">Step 2: Open phpMyAdmin</strong>
        <p style="font-size: 0.85rem; color: var(--text-muted); margin: 0;">
          Open your browser and navigate to <a href="http://localhost/phpmyadmin" target="_blank" style="font-weight: 700; text-decoration: underline;">http://localhost/phpmyadmin</a>.
        </p>
      </div>

      <div style="background: #FFFFFF; padding: 16px; border-radius: var(--radius-sm); border: 1px solid var(--border-color);">
        <strong style="color: var(--dark-green); display: block; margin-bottom: 4px;">Step 3: Import Schema</strong>
        <p style="font-size: 0.85rem; color: var(--text-muted); margin: 0;">
          Click the <strong>Import</strong> tab in phpMyAdmin, choose the file <code>bghospital-php/database/schema.sql</code>, and click <strong>Go</strong>.
        </p>
      </div>
    </div>
  </div>

</div>

<?php
require_once __DIR__ . '/footer.php';
?>

