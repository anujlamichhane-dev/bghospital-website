<?php
$active_page = 'doctors';
$page_title = 'Our Doctors & Specialists | BG Hospital & Research Centre';
require_once __DIR__ . '/includes/db.php';
require_once __DIR__ . '/includes/header.php';

$doctors = get_doctors();
$departments = array_unique(array_column($doctors, 'department'));
sort($departments);
?>

<div class="page-banner">
  <div class="container">
    <span class="banner-badge">Medical Team</span>
    <h1 class="banner-title">Specialists &amp; Medical Officers</h1>
    <p class="banner-desc">
      Senior consultant neuropsychiatrists, physicians, radiologists, surgeons, and round-the-clock duty medical officers.
    </p>
  </div>
</div>

<section class="doctors-section">
  <div class="container">

    <div class="search-filter-controls">
      <input 
        type="text" 
        id="doctorSearchInput" 
        class="search-input" 
        placeholder="Search doctor by name or specialty..."
        aria-label="Search Doctor"
      >
      <select id="departmentSelect" class="select-input" aria-label="Filter by Department">
        <option value="all">All Departments (<?php echo count($departments); ?>)</option>
        <?php foreach ($departments as $dept): ?>
          <option value="<?php echo htmlspecialchars($dept); ?>">
            <?php echo htmlspecialchars($dept); ?>
          </option>
        <?php endforeach; ?>
      </select>
    </div>

    <div class="doctors-grid" id="doctorsGrid">
      <?php foreach ($doctors as $doc): ?>
        <?php 
          $parts = explode(' ', $doc['name']);
          $initials = '';
          foreach ($parts as $p) {
            $cleaned = trim($p, '.');
            if (!empty($cleaned) && !in_array(strtolower($cleaned), ['dr', 'prof'])) {
              $initials .= substr($cleaned, 0, 1);
            }
          }
          if (strlen($initials) > 2) {
            $initials = substr($initials, 0, 2);
          }
          if (empty($initials)) {
            $initials = 'DR';
          }
        ?>
        <article 
          class="doctor-card"
          data-name="<?php echo htmlspecialchars($doc['name']); ?>"
          data-specialty="<?php echo htmlspecialchars($doc['specialty']); ?>"
          data-department="<?php echo htmlspecialchars($doc['department']); ?>"
        >
          <div class="doctor-header">
            <div class="doctor-avatar-circle"><?php echo htmlspecialchars($initials); ?></div>
            <div>
              <h3><?php echo htmlspecialchars($doc['name']); ?></h3>
              <span class="doctor-specialty-badge">
                <?php echo htmlspecialchars($doc['specialty']); ?> &bull; <?php echo htmlspecialchars($doc['department']); ?>
              </span>
            </div>
          </div>

          <div class="doctor-qualification">
            <?php echo htmlspecialchars($doc['qualification']); ?>
          </div>

          <div class="doctor-timings-box">
            <strong>Timings:</strong> <?php echo htmlspecialchars($doc['opd_timings']); ?>
          </div>

          <div style="margin-top: 14px; display: flex; justify-content: space-between; align-items: center;">
            <a href="tel:+97761526016" class="card-link">Call Reception &rarr;</a>
            <a href="contact.php" style="font-size: 0.85rem; color: var(--text-muted);">Book OPD</a>
          </div>
        </article>
      <?php endforeach; ?>
    </div>

    <div id="noDoctorsFound" style="display: none; text-align: center; padding: 48px 20px; background: var(--bg-light); border-radius: var(--radius-md); margin-top: 24px;">
      <div style="color: var(--primary-green); margin-bottom: 10px; display: flex; justify-content: center;">
        <?php echo bgh_icon('search', 32); ?>
      </div>
      <h3 style="margin-bottom: 6px;">No doctors found</h3>
      <p style="color: var(--text-muted); font-size: 0.92rem;">Try clearing your search or selecting another department.</p>
    </div>

    <div class="notice-strip">
      <h4 style="font-size: 1rem; color: var(--dark-green); margin-bottom: 6px;">Consultation &amp; Ward Rounds Policy</h4>
      <p style="font-size: 0.9rem; color: var(--text-body); margin: 0;">
        Consultant rounds are conducted daily at <strong>7:00–8:00 AM</strong> and <strong>7:00–8:00 PM</strong>. Duty Medical Officers provide 24/7 coverage. For OPD bookings, call <a href="tel:+97761526016"><strong>+977-61-526016</strong></a> or the 24/7 hotline at <a href="tel:+97761538975"><strong>+977-61-538975</strong></a>.
      </p>
    </div>

  </div>
</section>

<?php
require_once __DIR__ . '/includes/footer.php';
?>
