<?php
$admin_active = 'slider';
$admin_title = 'Hero Slider & Image Manager';
require_once __DIR__ . '/header.php';

$msg = '';
$error = '';

// Handle Slide Upload & Creation
if ($db_connected && $pdo && $_SERVER['REQUEST_METHOD'] === 'POST') {
    $title = trim($_POST['title'] ?? '');
    $caption = trim($_POST['caption'] ?? '');
    $badge_text = trim($_POST['badge_text'] ?? 'BG Hospital Pokhara');
    $cta_label = trim($_POST['cta_label'] ?? 'Learn More');
    $cta_link = trim($_POST['cta_link'] ?? 'services.php');
    $display_order = (int)($_POST['display_order'] ?? 1);
    $image_url = 'assets/images/entrance-photo.jpg'; // default

    // Handle Image File Upload
    if (isset($_FILES['slide_image']) && $_FILES['slide_image']['error'] === UPLOAD_ERR_OK) {
        $file_tmp = $_FILES['slide_image']['tmp_name'];
        $file_name = basename($_FILES['slide_image']['name']);
        $file_ext = strtolower(pathinfo($file_name, PATHINFO_EXTENSION));

        $allowed = ['jpg', 'jpeg', 'png', 'svg', 'webp'];
        if (in_array($file_ext, $allowed)) {
            $new_filename = 'slide_' . time() . '_' . uniqid() . '.' . $file_ext;
            $upload_dest = __DIR__ . '/../assets/images/uploads/' . $new_filename;

            if (move_uploaded_file($file_tmp, $upload_dest)) {
                $image_url = 'assets/images/uploads/' . $new_filename;
            } else {
                $error = 'Failed to move uploaded file into uploads directory.';
            }
        } else {
            $error = 'Invalid image type. Allowed: JPG, PNG, SVG, WEBP.';
        }
    }

    if (empty($error)) {
        if (empty($title) || empty($caption)) {
            $error = 'Slide title and caption are required.';
        } else {
            $stmt = $pdo->prepare("INSERT INTO slider_images (title, caption, badge_text, image_url, cta_label, cta_link, display_order, is_active) VALUES (?, ?, ?, ?, ?, ?, ?, 1)");
            $stmt->execute([$title, $caption, $badge_text, $image_url, $cta_label, $cta_link, $display_order]);
            $msg = 'New hero slide added successfully and is now live on the homepage.';
        }
    }
}

// Handle Delete or Toggle
if ($db_connected && $pdo && isset($_GET['action'])) {
    $action = $_GET['action'];
    $id = (int)($_GET['id'] ?? 0);

    if ($action === 'delete' && $id > 0) {
        $stmt = $pdo->prepare("DELETE FROM slider_images WHERE id = ?");
        $stmt->execute([$id]);
        $msg = 'Slide deleted successfully.';
    } elseif ($action === 'toggle' && $id > 0) {
        $stmt = $pdo->prepare("UPDATE slider_images SET is_active = 1 - is_active WHERE id = ?");
        $stmt->execute([$id]);
        $msg = 'Slide visibility toggled.';
    }
}

// Fetch all slides
$slides_list = get_slider_images();
if ($db_connected && $pdo) {
    try {
        $slides_list = $pdo->query("SELECT * FROM slider_images ORDER BY display_order ASC, id ASC")->fetchAll();
    } catch (Exception $e) {}
}
?>

<div class="admin-container">

  <div style="margin-bottom: 24px;">
    <h1 style="color: var(--dark-green); font-size: 1.8rem; margin-bottom: 4px; font-weight: 800;">
      Homepage Hero Slider &amp; Image Manager
    </h1>
    <p style="color: var(--text-muted); font-size: 0.95rem; margin: 0;">
      Upload new photos and customize the headline cards cycling on the main homepage.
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

  <!-- Add New Slide Form -->
  <div class="admin-card" style="border: 2px solid var(--mint-border);">
    <h3 style="color: var(--dark-green); font-size: 1.25rem; margin-bottom: 16px;">
      ➕ Add New Homepage Slide
    </h3>

    <form action="slider.php" method="POST" enctype="multipart/form-data">
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px;">
        <div class="form-group" style="margin-bottom: 0;">
          <label class="form-label">Slide Headline Title *</label>
          <input type="text" name="title" class="form-control" placeholder="e.g. Modern EEG &amp; Neuropsychiatric Care" required>
        </div>

        <div class="form-group" style="margin-bottom: 0;">
          <label class="form-label">Badge Pill Text</label>
          <input type="text" name="badge_text" class="form-control" placeholder="e.g. Western Nepal Pioneer" value="BG Hospital Pokhara">
        </div>
      </div>

      <div class="form-group" style="margin-bottom: 16px;">
        <label class="form-label">Caption / Description *</label>
        <textarea name="caption" class="form-control" rows="2" placeholder="Write a short engaging summary of the department or service..." required></textarea>
      </div>

      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px; margin-bottom: 20px;">
        <div class="form-group" style="margin-bottom: 0;">
          <label class="form-label">Upload Background Photo</label>
          <input type="file" name="slide_image" class="form-control" accept="image/*">
          <small style="color: var(--text-muted); font-size: 0.78rem;">Uploads to <code>assets/images/uploads/</code></small>
        </div>

        <div class="form-group" style="margin-bottom: 0;">
          <label class="form-label">Button CTA Label</label>
          <input type="text" name="cta_label" class="form-control" placeholder="e.g. Explore Services" value="Explore Services">
        </div>

        <div class="form-group" style="margin-bottom: 0;">
          <label class="form-label">Button Link URL</label>
          <input type="text" name="cta_link" class="form-control" placeholder="e.g. services.php" value="services.php">
        </div>

        <div class="form-group" style="margin-bottom: 0;">
          <label class="form-label">Display Order</label>
          <input type="number" name="display_order" class="form-control" min="1" value="<?php echo count($slides_list) + 1; ?>">
        </div>
      </div>

      <button type="submit" class="btn btn-emerald" style="padding: 11px 24px;">
        🚀 Save &amp; Publish Slide
      </button>
    </form>
  </div>

  <!-- Slides List -->
  <div class="admin-card">
    <h3 style="color: var(--dark-green); font-size: 1.25rem; margin-bottom: 16px;">
      Current Slides on Live Website (<?php echo count($slides_list); ?>)
    </h3>

    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 20px;">
      <?php foreach ($slides_list as $slide): ?>
        <?php $active = !isset($slide['is_active']) || $slide['is_active'] == 1; ?>
        <div style="border: 1px solid var(--border-color); border-radius: var(--radius-md); overflow: hidden; background: #FFFFFF; display: flex; flex-direction: column; opacity: <?php echo $active ? '1' : '0.6'; ?>;">
          <div style="height: 140px; background-color: var(--dark-green); position: relative; overflow: hidden;">
            <img 
              src="../<?php echo htmlspecialchars($slide['image_url'] ?? 'assets/images/entrance-photo.jpg'); ?>" 
              alt="Slide Preview" 
              style="width: 100%; height: 100%; object-fit: cover; opacity: 0.85;"
              onerror="this.src='../assets/images/entrance-photo.jpg';"
            >
            <span style="position: absolute; top: 10px; left: 10px; background: rgba(0,0,0,0.6); color: #FFFFFF; font-size: 0.75rem; padding: 2px 8px; border-radius: 4px;">
              Order: #<?php echo (int)($slide['display_order'] ?? 1); ?>
            </span>
            <span class="status-badge <?php echo $active ? 'active' : 'inactive'; ?>" style="position: absolute; top: 10px; right: 10px;">
              <?php echo $active ? 'Live' : 'Hidden'; ?>
            </span>
          </div>

          <div style="padding: 18px; flex-grow: 1; display: flex; flex-direction: column;">
            <span style="font-size: 0.75rem; font-weight: 700; color: var(--primary-green); text-transform: uppercase;">
              <?php echo htmlspecialchars($slide['badge_text'] ?? 'Hero Slide'); ?>
            </span>
            <h4 style="font-size: 1.1rem; color: var(--dark-green); margin: 6px 0;">
              <?php echo htmlspecialchars($slide['title']); ?>
            </h4>
            <p style="font-size: 0.85rem; color: var(--text-muted); line-height: 1.5; flex-grow: 1;">
              <?php echo htmlspecialchars($slide['caption']); ?>
            </p>

            <div style="margin-top: 14px; padding-top: 12px; border-top: 1px solid var(--border-color); display: flex; justify-content: space-between; align-items: center;">
              <?php if ($db_connected): ?>
                <a href="slider.php?action=toggle&id=<?php echo (int)$slide['id']; ?>" style="font-size: 0.85rem; color: var(--primary-green); font-weight: 600;">
                  <?php echo $active ? 'Hide Slide' : 'Show Slide'; ?>
                </a>
                <a href="slider.php?action=delete&id=<?php echo (int)$slide['id']; ?>" onclick="return confirm('Delete this slide?');" style="font-size: 0.85rem; color: var(--emergency-red);">
                  Delete
                </a>
              <?php else: ?>
                <span style="font-size: 0.8rem; color: var(--text-muted);">Default Seed Slide</span>
              <?php endif; ?>
            </div>
          </div>
        </div>
      <?php endforeach; ?>
    </div>
  </div>

</div>

<?php
require_once __DIR__ . '/footer.php';
?>

