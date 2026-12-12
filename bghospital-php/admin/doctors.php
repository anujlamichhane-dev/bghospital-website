<?php
$admin_active = 'doctors';
$admin_title = 'Doctors Roster Manager';
require_once __DIR__ . '/header.php';

$msg = '';
$error = '';

// Handle Add / Edit Form Submission
if ($db_connected && $pdo && $_SERVER['REQUEST_METHOD'] === 'POST') {
    $doctor_id = (int)($_POST['doctor_id'] ?? 0);
    $name = trim($_POST['name'] ?? '');
    $specialty = trim($_POST['specialty'] ?? '');
    $department = trim($_POST['department'] ?? '');
    $qualification = trim($_POST['qualification'] ?? '');
    $opd_timings = trim($_POST['opd_timings'] ?? '');
    $display_order = (int)($_POST['display_order'] ?? 1);
    $is_active = isset($_POST['is_active']) ? 1 : 0;

    if (empty($name) || empty($specialty) || empty($department)) {
        $error = 'Doctor name, specialty, and department are required.';
    } else {
        if ($doctor_id > 0) {
            // Update
            $stmt = $pdo->prepare("UPDATE doctors SET name = ?, specialty = ?, department = ?, qualification = ?, opd_timings = ?, display_order = ?, is_active = ? WHERE id = ?");
            $stmt->execute([$name, $specialty, $department, $qualification, $opd_timings, $display_order, $is_active, $doctor_id]);
            $msg = 'Doctor updated successfully.';
        } else {
            // Insert
            $stmt = $pdo->prepare("INSERT INTO doctors (name, specialty, department, qualification, opd_timings, display_order, is_active) VALUES (?, ?, ?, ?, ?, ?, ?)");
            $stmt->execute([$name, $specialty, $department, $qualification, $opd_timings, $display_order, $is_active]);
            $msg = 'New doctor added to roster successfully.';
        }
    }
}

// Handle Delete or Toggle
if ($db_connected && $pdo && isset($_GET['action'])) {
    $action = $_GET['action'];
    $id = (int)($_GET['id'] ?? 0);

    if ($action === 'delete' && $id > 0) {
        $stmt = $pdo->prepare("DELETE FROM doctors WHERE id = ?");
        $stmt->execute([$id]);
        $msg = 'Doctor removed from roster.';
    } elseif ($action === 'toggle' && $id > 0) {
        $stmt = $pdo->prepare("UPDATE doctors SET is_active = 1 - is_active WHERE id = ?");
        $stmt->execute([$id]);
        $msg = 'Doctor status updated.';
    }
}

// Check if editing a specific doctor
$edit_doc = null;
if ($db_connected && $pdo && isset($_GET['edit'])) {
    $edit_id = (int)$_GET['edit'];
    $stmt = $pdo->prepare("SELECT * FROM doctors WHERE id = ? LIMIT 1");
    $stmt->execute([$edit_id]);
    $edit_doc = $stmt->fetch();
}

// Fetch all doctors from database or seed fallback
$doctors_list = get_doctors();
if ($db_connected && $pdo) {
    try {
        $stmt = $pdo->query("SELECT * FROM doctors ORDER BY display_order ASC, id ASC");
        $doctors_list = $stmt->fetchAll();
    } catch (Exception $e) {}
}
?>

<div class="admin-container">

  <div style="margin-bottom: 24px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 14px;">
    <div>
      <h1 style="color: var(--dark-green); font-size: 1.8rem; margin-bottom: 4px; font-weight: 800;">
        Doctors &amp; Specialists Roster
      </h1>
      <p style="color: var(--text-muted); font-size: 0.95rem; margin: 0;">
        Add, update, or remove specialists and duty medical officers shown on <code>doctors.php</code>.
      </p>
    </div>
    <a href="#doctorFormCard" class="btn btn-emerald" style="padding: 10px 18px; font-size: 0.88rem;">
      + Add Doctor
    </a>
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

  <!-- Add or Edit Doctor Form -->
  <div class="admin-card" id="doctorFormCard" style="border: 2px solid <?php echo $edit_doc ? 'var(--primary-green)' : 'var(--border-color)'; ?>;">
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
      <h3 style="color: var(--dark-green); font-size: 1.25rem; margin: 0;">
        <?php echo $edit_doc ? '✏️ Edit Doctor Profile: ' . htmlspecialchars($edit_doc['name']) : '➕ Add New Doctor to Roster'; ?>
      </h3>
      <?php if ($edit_doc): ?>
        <a href="doctors.php" style="font-size: 0.85rem; color: var(--text-muted);">Cancel Edit</a>
      <?php endif; ?>
    </div>

    <form action="doctors.php" method="POST">
      <input type="hidden" name="doctor_id" value="<?php echo $edit_doc ? (int)$edit_doc['id'] : 0; ?>">

      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 16px; margin-bottom: 16px;">
        <div class="form-group" style="margin-bottom: 0;">
          <label class="form-label">Full Doctor Name *</label>
          <input 
            type="text" 
            name="name" 
            class="form-control" 
            placeholder="e.g. Dr. Ramesh Gurung" 
            required 
            value="<?php echo htmlspecialchars($edit_doc['name'] ?? ''); ?>"
          >
        </div>

        <div class="form-group" style="margin-bottom: 0;">
          <label class="form-label">Specialty *</label>
          <input 
            type="text" 
            name="specialty" 
            class="form-control" 
            placeholder="e.g. Neuropsychiatrist / Physician" 
            required
            value="<?php echo htmlspecialchars($edit_doc['specialty'] ?? ''); ?>"
          >
        </div>

        <div class="form-group" style="margin-bottom: 0;">
          <label class="form-label">Department *</label>
          <select name="department" class="form-control" required>
            <?php 
              $depts = ['Neuropsychiatry', 'General Medicine', 'Radiology & Imaging', 'Gynecology & Obstetrics', 'Pediatrics', 'Ophthalmology', 'Dermatology', 'ENT', 'Surgery', 'Emergency & Inpatient'];
              $current_dept = $edit_doc['department'] ?? 'Neuropsychiatry';
              foreach ($depts as $d):
            ?>
              <option value="<?php echo htmlspecialchars($d); ?>" <?php echo ($current_dept === $d) ? 'selected' : ''; ?>>
                <?php echo htmlspecialchars($d); ?>
              </option>
            <?php endforeach; ?>
          </select>
        </div>
      </div>

      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px;">
        <div class="form-group" style="margin-bottom: 0;">
          <label class="form-label">Qualification &amp; Title</label>
          <input 
            type="text" 
            name="qualification" 
            class="form-control" 
            placeholder="e.g. MD (Psychiatry) · Senior Consultant Neuropsychiatrist" 
            value="<?php echo htmlspecialchars($edit_doc['qualification'] ?? ''); ?>"
          >
        </div>

        <div class="form-group" style="margin-bottom: 0;">
          <label class="form-label">OPD Timings &amp; Ward Rounds</label>
          <input 
            type="text" 
            name="opd_timings" 
            class="form-control" 
            placeholder="e.g. Daily OPD (9:00 AM – 4:00 PM)" 
            value="<?php echo htmlspecialchars($edit_doc['opd_timings'] ?? ''); ?>"
          >
        </div>
      </div>

      <div style="display: flex; gap: 20px; align-items: center; margin-bottom: 20px; flex-wrap: wrap;">
        <div class="form-group" style="margin-bottom: 0; width: 160px;">
          <label class="form-label">Display Order</label>
          <input 
            type="number" 
            name="display_order" 
            class="form-control" 
            min="1" 
            value="<?php echo (int)($edit_doc['display_order'] ?? (count($doctors_list) + 1)); ?>"
          >
        </div>

        <div style="padding-top: 24px;">
          <label style="display: inline-flex; align-items: center; gap: 8px; font-weight: 600; cursor: pointer;">
            <input 
              type="checkbox" 
              name="is_active" 
              value="1" 
              <?php echo (!isset($edit_doc) || !empty($edit_doc['is_active'])) ? 'checked' : ''; ?>
            >
            Show Doctor on Public Website
          </label>
        </div>
      </div>

      <button type="submit" class="btn btn-emerald" style="padding: 10px 24px;">
        <?php echo $edit_doc ? '💾 Save Changes' : '➕ Add to Roster'; ?>
      </button>
    </form>
  </div>

  <!-- Doctors Table -->
  <div class="admin-card">
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
      <h3 style="color: var(--dark-green); font-size: 1.25rem; margin: 0;">
        Current Medical Staff (<?php echo count($doctors_list); ?>)
      </h3>
      <span style="font-size: 0.85rem; color: var(--text-muted);">
        Changes here reflect immediately on <code>doctors.php</code>
      </span>
    </div>

    <div style="overflow-x: auto;">
      <table class="admin-table">
        <thead>
          <tr>
            <th style="width: 50px;">Order</th>
            <th>Doctor Name</th>
            <th>Specialty</th>
            <th>Department</th>
            <th>Qualification</th>
            <th>OPD Timings</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <?php foreach ($doctors_list as $doc): ?>
            <?php $active = !isset($doc['is_active']) || $doc['is_active'] == 1; ?>
            <tr style="<?php echo !$active ? 'opacity: 0.5; background: #F8FAFC;' : ''; ?>">
              <td style="font-weight: 700; text-align: center; color: var(--text-muted);">
                <?php echo (int)($doc['display_order'] ?? 1); ?>
              </td>
              <td><strong><?php echo htmlspecialchars($doc['name']); ?></strong></td>
              <td><span class="doctor-specialty-badge"><?php echo htmlspecialchars($doc['specialty']); ?></span></td>
              <td><?php echo htmlspecialchars($doc['department']); ?></td>
              <td style="font-size: 0.85rem; color: var(--text-muted); max-width: 220px;">
                <?php echo htmlspecialchars($doc['qualification']); ?>
              </td>
              <td style="font-size: 0.85rem;">
                <?php echo htmlspecialchars($doc['opd_timings']); ?>
              </td>
              <td>
                <span class="status-badge <?php echo $active ? 'active' : 'inactive'; ?>">
                  <?php echo $active ? 'Active' : 'Hidden'; ?>
                </span>
              </td>
              <td style="white-space: nowrap;">
                <a href="doctors.php?edit=<?php echo (int)$doc['id']; ?>" style="color: var(--primary-green); font-weight: 700; margin-right: 10px;">
                  Edit
                </a>
                <?php if ($db_connected): ?>
                  <a href="doctors.php?action=toggle&id=<?php echo (int)$doc['id']; ?>" style="color: var(--text-muted); font-size: 0.85rem; margin-right: 10px;">
                    <?php echo $active ? 'Hide' : 'Show'; ?>
                  </a>
                  <a href="doctors.php?action=delete&id=<?php echo (int)$doc['id']; ?>" onclick="return confirm('Remove doctor from roster?');" style="color: var(--emergency-red); font-size: 0.85rem;">
                    Delete
                  </a>
                <?php endif; ?>
              </td>
            </tr>
          <?php endforeach; ?>
        </tbody>
      </table>
    </div>
  </div>

</div>

<?php
require_once __DIR__ . '/footer.php';
?>

