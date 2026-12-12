<?php
$admin_active = 'inquiries';
$admin_title = 'Patient & Visitor Inquiries';
require_once __DIR__ . '/header.php';

$msg = '';
$error = '';

// Handle Actions (mark as read, delete)
if ($db_connected && $pdo && isset($_GET['action'])) {
    $action = $_GET['action'];
    $id = (int)($_GET['id'] ?? 0);

    if ($action === 'read' && $id > 0) {
        $stmt = $pdo->prepare("UPDATE contact_inquiries SET status = 'read' WHERE id = ?");
        $stmt->execute([$id]);
        $msg = 'Inquiry marked as read.';
    } elseif ($action === 'delete' && $id > 0) {
        $stmt = $pdo->prepare("DELETE FROM contact_inquiries WHERE id = ?");
        $stmt->execute([$id]);
        $msg = 'Inquiry deleted successfully.';
    }
}

// Fetch all inquiries
$inquiries = [];
$volunteer_apps = [];

if ($db_connected && $pdo) {
    try {
        $inquiries = $pdo->query("SELECT * FROM contact_inquiries ORDER BY created_at DESC")->fetchAll();
        $volunteer_apps = $pdo->query("SELECT * FROM volunteer_applications ORDER BY created_at DESC")->fetchAll();
    } catch (Exception $e) {}
}

// Check if viewing a specific inquiry
$view_inq = null;
if ($db_connected && $pdo && isset($_GET['view'])) {
    $view_id = (int)$_GET['view'];
    $stmt = $pdo->prepare("SELECT * FROM contact_inquiries WHERE id = ? LIMIT 1");
    $stmt->execute([$view_id]);
    $view_inq = $stmt->fetch();
    if ($view_inq && $view_inq['status'] === 'new') {
        $pdo->prepare("UPDATE contact_inquiries SET status = 'read' WHERE id = ?")->execute([$view_id]);
        $view_inq['status'] = 'read';
    }
}
?>

<div class="admin-container">

  <div style="margin-bottom: 24px;">
    <h1 style="color: var(--dark-green); font-size: 1.8rem; margin-bottom: 4px; font-weight: 800;">
      Patient Inquiries &amp; Volunteer Requests
    </h1>
    <p style="color: var(--text-muted); font-size: 0.95rem; margin: 0;">
      Real-time messages and consultation requests submitted by visitors on the website.
    </p>
  </div>

  <?php if (!empty($msg)): ?>
    <div style="background-color: var(--mint-bg); border-left: 4px solid var(--primary-green); padding: 12px 18px; border-radius: 6px; margin-bottom: 20px; color: var(--dark-green); font-size: 0.9rem;">
      ✓ <?php echo htmlspecialchars($msg); ?>
    </div>
  <?php endif; ?>

  <!-- Detailed View Modal/Box if ?view=ID is clicked -->
  <?php if ($view_inq): ?>
    <div class="admin-card" style="border: 2px solid var(--primary-green); background-color: #FFFFFF;">
      <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 16px;">
        <div>
          <span class="service-badge" style="margin-bottom: 6px;"><?php echo htmlspecialchars($view_inq['department']); ?></span>
          <h2 style="color: var(--dark-green); font-size: 1.4rem; margin: 0;">
            From: <?php echo htmlspecialchars($view_inq['name']); ?>
          </h2>
          <span style="font-size: 0.85rem; color: var(--text-muted);">
            Received on <?php echo date('F j, Y, g:i a', strtotime($view_inq['created_at'])); ?>
          </span>
        </div>
        <a href="inquiries.php" style="background: var(--bg-light); padding: 6px 12px; border-radius: 6px; text-decoration: none; color: var(--text-dark); font-size: 0.85rem; border: 1px solid var(--border-color);">
          ✕ Close Detail
        </a>
      </div>

      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; background-color: var(--bg-light); padding: 16px; border-radius: var(--radius-sm); margin-bottom: 20px;">
        <div>
          <strong style="font-size: 0.8rem; color: var(--text-muted); display: block; text-transform: uppercase;">Phone Number</strong>
          <a href="tel:<?php echo htmlspecialchars($view_inq['phone']); ?>" style="font-size: 1.05rem; font-weight: 700;">
            <?php echo htmlspecialchars($view_inq['phone']); ?>
          </a>
        </div>
        <div>
          <strong style="font-size: 0.8rem; color: var(--text-muted); display: block; text-transform: uppercase;">Email Address</strong>
          <span style="font-size: 0.95rem;">
            <?php echo htmlspecialchars($view_inq['email'] ? $view_inq['email'] : 'Not provided'); ?>
          </span>
        </div>
        <div>
          <strong style="font-size: 0.8rem; color: var(--text-muted); display: block; text-transform: uppercase;">Inquiry Status</strong>
          <span class="status-badge <?php echo htmlspecialchars($view_inq['status']); ?>">
            <?php echo htmlspecialchars($view_inq['status']); ?>
          </span>
        </div>
      </div>

      <div style="margin-bottom: 24px;">
        <strong style="font-size: 0.9rem; color: var(--dark-green); display: block; margin-bottom: 8px;">Message Content:</strong>
        <div style="background-color: var(--mint-bg); border-left: 3px solid var(--primary-green); padding: 16px; border-radius: 0 var(--radius-sm) var(--radius-sm) 0; font-size: 0.95rem; line-height: 1.6; white-space: pre-wrap;">
<?php echo htmlspecialchars($view_inq['message']); ?>
        </div>
      </div>

      <div style="display: flex; gap: 12px;">
        <a href="tel:<?php echo htmlspecialchars($view_inq['phone']); ?>" class="btn btn-emerald" style="padding: 8px 18px; font-size: 0.88rem;">
          📞 Call Patient Now
        </a>
        <a href="inquiries.php?action=delete&id=<?php echo (int)$view_inq['id']; ?>" onclick="return confirm('Are you sure you want to delete this inquiry?');" class="btn btn-emergency" style="padding: 8px 18px; font-size: 0.88rem;">
          🗑️ Delete Message
        </a>
      </div>
    </div>
  <?php endif; ?>

  <!-- Contact Messages Table -->
  <div class="admin-card">
    <h3 style="color: var(--dark-green); font-size: 1.25rem; margin-bottom: 16px;">
      Direct Patient Form Submissions (<?php echo count($inquiries); ?>)
    </h3>

    <?php if (empty($inquiries)): ?>
      <div style="text-align: center; padding: 40px; background-color: var(--bg-light); border-radius: var(--radius-md);">
        <p style="color: var(--text-muted); margin: 0;">
          No inquiry messages in the database yet. When a user submits the form on <code>contact.php</code>, it will be listed here.
        </p>
      </div>
    <?php else: ?>
      <div style="overflow-x: auto;">
        <table class="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Date</th>
              <th>Full Name</th>
              <th>Phone</th>
              <th>Department</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <?php foreach ($inquiries as $inq): ?>
              <tr style="<?php echo ($inq['status'] === 'new') ? 'background-color: #FEF9C3; font-weight: 600;' : ''; ?>">
                <td>#<?php echo (int)$inq['id']; ?></td>
                <td style="white-space: nowrap; color: var(--text-muted); font-size: 0.825rem;">
                  <?php echo date('M j, Y g:i A', strtotime($inq['created_at'])); ?>
                </td>
                <td><?php echo htmlspecialchars($inq['name']); ?></td>
                <td><a href="tel:<?php echo htmlspecialchars($inq['phone']); ?>"><?php echo htmlspecialchars($inq['phone']); ?></a></td>
                <td><span class="service-badge" style="margin: 0;"><?php echo htmlspecialchars($inq['department']); ?></span></td>
                <td>
                  <span class="status-badge <?php echo htmlspecialchars($inq['status']); ?>">
                    <?php echo htmlspecialchars($inq['status']); ?>
                  </span>
                </td>
                <td style="white-space: nowrap;">
                  <a href="inquiries.php?view=<?php echo (int)$inq['id']; ?>" style="color: var(--primary-green); font-weight: 700; margin-right: 10px;">
                    Read &rarr;
                  </a>
                  <a href="inquiries.php?action=delete&id=<?php echo (int)$inq['id']; ?>" onclick="return confirm('Delete this inquiry?');" style="color: var(--emergency-red); font-size: 0.85rem;">
                    Delete
                  </a>
                </td>
              </tr>
            <?php endforeach; ?>
          </tbody>
        </table>
      </div>
    <?php endif; ?>
  </div>

  <!-- Volunteer Applications Table -->
  <div class="admin-card">
    <h3 style="color: var(--dark-green); font-size: 1.25rem; margin-bottom: 16px;">
      Volunteer &amp; Fellowship Applications (<?php echo count($volunteer_apps); ?>)
    </h3>

    <?php if (empty($volunteer_apps)): ?>
      <div style="text-align: center; padding: 30px; background-color: var(--bg-light); border-radius: var(--radius-md);">
        <p style="color: var(--text-muted); margin: 0;">
          No volunteer applications received yet. Submissions from <code>help.php</code> appear here.
        </p>
      </div>
    <?php else: ?>
      <div style="overflow-x: auto;">
        <table class="admin-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Applicant</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Area of Interest</th>
              <th>Background &amp; Notes</th>
            </tr>
          </thead>
          <tbody>
            <?php foreach ($volunteer_apps as $v): ?>
              <tr>
                <td style="white-space: nowrap; font-size: 0.825rem; color: var(--text-muted);">
                  <?php echo date('M j, Y', strtotime($v['created_at'])); ?>
                </td>
                <td><strong><?php echo htmlspecialchars($v['name']); ?></strong></td>
                <td><a href="tel:<?php echo htmlspecialchars($v['phone']); ?>"><?php echo htmlspecialchars($v['phone']); ?></a></td>
                <td><?php echo htmlspecialchars($v['email']); ?></td>
                <td><span class="service-badge" style="margin: 0;"><?php echo htmlspecialchars($v['area']); ?></span></td>
                <td style="font-size: 0.85rem; color: var(--text-muted); max-width: 300px;">
                  <?php echo htmlspecialchars($v['experience']); ?>
                </td>
              </tr>
            <?php endforeach; ?>
          </tbody>
        </table>
      </div>
    <?php endif; ?>
  </div>

</div>

<?php
require_once __DIR__ . '/footer.php';
?>

