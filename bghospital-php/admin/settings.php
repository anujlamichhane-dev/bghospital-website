<?php
$admin_active = 'settings';
$admin_title = 'Hospital Information & Hotlines';
require_once __DIR__ . '/header.php';

$msg = '';
$error = '';

// Handle Update
if ($db_connected && $pdo && $_SERVER['REQUEST_METHOD'] === 'POST') {
    $emergency_phone = trim($_POST['emergency_phone'] ?? '');
    $reception_phone = trim($_POST['reception_phone'] ?? '');
    $ambulance_phone = trim($_POST['ambulance_phone'] ?? '');
    $toll_free_phone = trim($_POST['toll_free_phone'] ?? '');
    $email = trim($_POST['email'] ?? '');
    $address = trim($_POST['address'] ?? '');
    $visiting_hours = trim($_POST['visiting_hours'] ?? '');
    $consultant_rounds = trim($_POST['consultant_rounds'] ?? '');

    try {
        $stmt = $pdo->prepare("UPDATE hospital_info SET emergency_phone = ?, reception_phone = ?, ambulance_phone = ?, toll_free_phone = ?, email = ?, address = ?, visiting_hours = ?, consultant_rounds = ? WHERE id = 1");
        $stmt->execute([$emergency_phone, $reception_phone, $ambulance_phone, $toll_free_phone, $email, $address, $visiting_hours, $consultant_rounds]);
        $msg = 'Hospital contact information and visiting hours updated successfully!';
    } catch (Exception $e) {
        $error = 'Failed to update settings in database.';
    }
}

$info = get_hospital_info();
?>

<div class="admin-container">

  <div style="margin-bottom: 24px;">
    <h1 style="color: var(--dark-green); font-size: 1.8rem; margin-bottom: 4px; font-weight: 800;">
      Hospital Directory &amp; Hotlines Settings
    </h1>
    <p style="color: var(--text-muted); font-size: 0.95rem; margin: 0;">
      Updating numbers here automatically updates the top emergency bar, footer, and contact page across the site.
    </p>
  </div>

  <?php if (!empty($msg)): ?>
    <div style="background-color: var(--mint-bg); border-left: 4px solid var(--primary-green); padding: 12px 18px; border-radius: 6px; margin-bottom: 20px; color: var(--dark-green); font-size: 0.9rem;">
      ✓ <?php echo htmlspecialchars($msg); ?>
    </div>
  <?php endif; ?>

  <?php if (!empty($error)): ?>
    <div style="background-color: #FEE2E2; border-left: 4px solid var(--emergency-red); padding: 12px 18px; border-radius: 6px; margin-bottom: 20px; color: #991B1B; font-size: 0.9rem;">
      ⚠️ <?php echo htmlspecialchars($error); ?>
    </div>
  <?php endif; ?>

  <div class="admin-card">
    <form action="settings.php" method="POST">
      
      <h3 style="color: var(--dark-green); font-size: 1.2rem; margin-bottom: 16px; border-bottom: 1px solid var(--border-color); padding-bottom: 8px;">
        🚨 Emergency &amp; Reception Hotlines
      </h3>

      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 16px; margin-bottom: 24px;">
        <div class="form-group" style="margin-bottom: 0;">
          <label class="form-label">24/7 Emergency Phone *</label>
          <input type="text" name="emergency_phone" class="form-control" value="<?php echo htmlspecialchars($info['emergency_phone']); ?>" required>
        </div>

        <div class="form-group" style="margin-bottom: 0;">
          <label class="form-label">Ambulance Dispatch Phone *</label>
          <input type="text" name="ambulance_phone" class="form-control" value="<?php echo htmlspecialchars($info['ambulance_phone']); ?>" required>
        </div>

        <div class="form-group" style="margin-bottom: 0;">
          <label class="form-label">Reception &amp; OPD Booking *</label>
          <input type="text" name="reception_phone" class="form-control" value="<?php echo htmlspecialchars($info['reception_phone']); ?>" required>
        </div>

        <div class="form-group" style="margin-bottom: 0;">
          <label class="form-label">Toll-Free Helpline</label>
          <input type="text" name="toll_free_phone" class="form-control" value="<?php echo htmlspecialchars($info['toll_free_phone']); ?>">
        </div>
      </div>

      <h3 style="color: var(--dark-green); font-size: 1.2rem; margin-bottom: 16px; border-bottom: 1px solid var(--border-color); padding-bottom: 8px;">
        📍 Address &amp; Email
      </h3>

      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 24px;">
        <div class="form-group" style="margin-bottom: 0;">
          <label class="form-label">Hospital Physical Address *</label>
          <input type="text" name="address" class="form-control" value="<?php echo htmlspecialchars($info['address']); ?>" required>
        </div>

        <div class="form-group" style="margin-bottom: 0;">
          <label class="form-label">Public Inquiries Email *</label>
          <input type="email" name="email" class="form-control" value="<?php echo htmlspecialchars($info['email']); ?>" required>
        </div>
      </div>

      <h3 style="color: var(--dark-green); font-size: 1.2rem; margin-bottom: 16px; border-bottom: 1px solid var(--border-color); padding-bottom: 8px;">
        🕒 Visiting Hours &amp; Doctor Rounds
      </h3>

      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 24px;">
        <div class="form-group" style="margin-bottom: 0;">
          <label class="form-label">Inpatient Visiting Hours Policy</label>
          <textarea name="visiting_hours" class="form-control" rows="2"><?php echo htmlspecialchars($info['visiting_hours']); ?></textarea>
        </div>

        <div class="form-group" style="margin-bottom: 0;">
          <label class="form-label">Consultant Doctor Rounds Timings</label>
          <textarea name="consultant_rounds" class="form-control" rows="2"><?php echo htmlspecialchars($info['consultant_rounds']); ?></textarea>
        </div>
      </div>

      <button type="submit" class="btn btn-emerald" style="padding: 12px 28px;">
        💾 Save &amp; Update Hospital Info
      </button>
    </form>
  </div>

</div>

<?php
require_once __DIR__ . '/footer.php';
?>

