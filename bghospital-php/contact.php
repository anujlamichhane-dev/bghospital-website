<?php
$active_page = 'contact';
$page_title = 'Contact & 24/7 Emergency Hotline | BG Hospital & Research Centre';
require_once __DIR__ . '/includes/db.php';

$message_sent = false;
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $sender_name = htmlspecialchars(trim($_POST['name'] ?? ''));
    $sender_email = htmlspecialchars(trim($_POST['email'] ?? ''));
    $sender_phone = htmlspecialchars(trim($_POST['phone'] ?? ''));
    $sender_dept = htmlspecialchars(trim($_POST['department'] ?? ''));
    $sender_msg = htmlspecialchars(trim($_POST['message'] ?? ''));
    
    save_contact_inquiry($sender_name, $sender_phone, $sender_email, $sender_dept, $sender_msg);
    $message_sent = true;
}

require_once __DIR__ . '/includes/header.php';
$pre_dept = trim($_GET['dept'] ?? '');
$pre_pkg = trim($_GET['package'] ?? '');
$default_msg = $pre_pkg ? ("I would like to inquire about / book an assessment for: " . $pre_pkg . ".") : '';
?>

<div class="page-banner">
  <div class="container">
    <span class="banner-badge">24/7 Assistance</span>
    <h1 class="banner-title">Contact &amp; Location</h1>
    <p class="banner-desc">
      Reach our 24/7 emergency room, ambulance dispatch, Deep TMS™ consultation desk, and OPD reception at BG Chowk, Pokhara-12.
    </p>
  </div>
</div>

<section class="contact-section">
  <div class="container">

    <?php if ($message_sent): ?>
      <div class="notice-strip" style="margin: 0 0 28px 0; border-color: var(--primary-green); display: flex; align-items: center; gap: 12px;">
        <span style="color: var(--primary-green);"><?php echo bgh_icon('check', 22); ?></span>
        <div>
          <strong style="color: var(--dark-green);">Thank you, <?php echo $sender_name ? $sender_name : 'Valued Visitor'; ?>!</strong>
          <p style="margin: 2px 0 0 0; font-size: 0.9rem;">Your inquiry has been received. For urgent emergencies, call <strong>+977-61-538975</strong>.</p>
        </div>
      </div>
    <?php endif; ?>

    <div class="contact-layout-grid">
      <div class="contact-info-card">
        <span class="eyebrow-label">Hospital Directory</span>
        <h2 style="font-size: 1.4rem; color: var(--dark-green); margin-bottom: 22px;">BG Hospital &amp; Research Centre</h2>

        <div class="contact-item-row">
          <div class="contact-item-icon"><?php echo bgh_icon('map-pin', 18); ?></div>
          <div>
            <strong style="display: block; font-size: 0.9rem;">Location</strong>
            <span style="font-size: 0.9rem; color: var(--text-muted);">Matepani, BG Chowk, Pokhara-12, Kaski, Nepal</span>
          </div>
        </div>

        <div class="contact-item-row">
          <div class="contact-item-icon" style="color: var(--emergency-red); border-color: #FECACA; background: #FEF2F2;">
            <?php echo bgh_icon('emergency', 18); ?>
          </div>
          <div>
            <strong style="display: block; font-size: 0.9rem; color: var(--emergency-red);">24/7 Emergency &amp; Ambulance</strong>
            <a href="tel:+97761538975" style="color: var(--emergency-red); font-weight: 700;">+977-61-538975</a>
          </div>
        </div>

        <div class="contact-item-row">
          <div class="contact-item-icon"><?php echo bgh_icon('phone', 18); ?></div>
          <div>
            <strong style="display: block; font-size: 0.9rem;">Reception &amp; OPD Booking</strong>
            <a href="tel:+97761526016" style="font-weight: 600;">+977-61-526016</a>
          </div>
        </div>

        <div class="contact-item-row">
          <div class="contact-item-icon"><?php echo bgh_icon('phone-call', 18); ?></div>
          <div>
            <strong style="display: block; font-size: 0.9rem;">Toll-Free &amp; Fax</strong>
            <span style="font-size: 0.9rem; color: var(--text-muted);">1660 6152 111 &bull; Fax: +977-61-538976</span>
          </div>
        </div>

        <div class="contact-item-row">
          <div class="contact-item-icon"><?php echo bgh_icon('mail', 18); ?></div>
          <div>
            <strong style="display: block; font-size: 0.9rem;">Email</strong>
            <a href="mailto:bghospital2069@gmail.com" style="font-size: 0.9rem;">bghospital2069@gmail.com</a>
          </div>
        </div>

        <div style="margin-top: 20px; padding-top: 16px; border-top: 1px solid var(--mint-border); font-size: 0.85rem; color: var(--text-muted);">
          <strong style="color: var(--dark-green);">Visiting Hours:</strong> 7–9 AM &bull; 12–2 PM &bull; 5–7 PM (Max 2 visitors/bed)
        </div>
      </div>

      <div class="contact-form-card">
        <h2 style="font-size: 1.4rem; margin-bottom: 6px;">Send Us a Message</h2>
        <p style="color: var(--text-muted); font-size: 0.92rem; margin-bottom: 22px;">
          For Deep TMS™ consultations, OPD appointments, or inpatient inquiries.
        </p>

        <form action="contact.php" method="POST">
          <div class="form-group">
            <label class="form-label" for="contactName">Your Full Name *</label>
            <input type="text" id="contactName" name="name" class="form-control" placeholder="e.g. Anjali Sharma" required>
          </div>

          <div class="form-row-2">
            <div class="form-group" style="margin-bottom: 0;">
              <label class="form-label" for="contactPhone">Phone / Mobile *</label>
              <input type="tel" id="contactPhone" name="phone" class="form-control" placeholder="+977-98XXXXXXXX" required>
            </div>

            <div class="form-group" style="margin-bottom: 0;">
              <label class="form-label" for="contactEmail">Email Address</label>
              <input type="email" id="contactEmail" name="email" class="form-control" placeholder="anjali@example.com">
            </div>
          </div>

          <div class="form-group">
            <label class="form-label" for="contactDepartment">Department / Inquiry *</label>
            <select id="contactDepartment" name="department" class="form-control" required>
              <option value="Deep TMS" <?php echo ($pre_dept === 'Deep TMS') ? 'selected' : ''; ?>>BrainsWay Deep TMS™ Therapy &amp; Assessment (1st in Nepal)</option>
              <option value="Neuropsychiatry" <?php echo ($pre_dept === 'Neuropsychiatry') ? 'selected' : ''; ?>>Neuropsychiatry &amp; Mental Health</option>
              <option value="Detoxification" <?php echo ($pre_dept === 'Detoxification') ? 'selected' : ''; ?>>Drug &amp; Alcohol Detoxification</option>
              <option value="Elderly Care" <?php echo ($pre_dept === 'Elderly Care') ? 'selected' : ''; ?>>Elderly Day Care &amp; Residential Stay</option>
              <option value="Video EEG" <?php echo ($pre_dept === 'Video EEG') ? 'selected' : ''; ?>>Epilepsy Clinic &amp; 24h Video EEG</option>
              <option value="General OPD" <?php echo ($pre_dept === 'General OPD') ? 'selected' : ''; ?>>General Medicine &amp; Multi-Specialty OPD</option>
              <option value="Charity / Volunteer" <?php echo ($pre_dept === 'Charity / Volunteer') ? 'selected' : ''; ?>>Charity Fund / Volunteer Program</option>
              <option value="General Inquiry" <?php echo ($pre_dept === 'General Inquiry') ? 'selected' : ''; ?>>Other General Inquiry</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label" for="contactMessage">Message *</label>
            <textarea id="contactMessage" name="message" class="form-control" rows="4" placeholder="How can we assist you..." required><?php echo htmlspecialchars($default_msg); ?></textarea>
          </div>

          <button type="submit" class="btn btn-emerald" style="width: 100%; margin-top: 8px;">Submit Inquiry &rarr;</button>

          <p style="font-size: 0.78rem; color: var(--text-muted); text-align: center; margin-top: 12px;">
            Patient privacy and medical confidentiality are strictly maintained.
          </p>
        </form>
      </div>
    </div>

    <div class="map-card-wrapper">
      <div style="background-color: var(--bg-light); padding: 16px 22px; border-bottom: 1px solid var(--border-color); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;">
        <div>
          <strong style="font-size: 0.98rem;">BG Hospital Location Map</strong>
          <span style="display: block; font-size: 0.82rem; color: var(--text-muted);">Matepani, BG Chowk, Pokhara-12, Kaski, Nepal</span>
        </div>
        <a href="https://maps.google.com/?q=BG+Hospital+Pokhara" target="_blank" rel="noopener noreferrer" class="btn btn-outline-emerald" style="padding: 7px 14px; font-size: 0.82rem;">
          Open Google Maps &nearr;
        </a>
      </div>

      <iframe 
        title="BG Hospital &amp; Research Centre Map"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3515.688177579183!2d83.99849507623912!3d28.216772702816912!2m3!1f0!2f0!3f0!3m2!1024!2i768!4f13.1!3m3!1m2!1s0x3995944594c16d3f%3A0xaecad1df2e260905!2sBG%20Hospital%20%26%20Research%20Center!5e0!3m2!1sen!2snp!4v1700000000000!5m2!1sen!2snp" 
        width="100%" 
        height="360" 
        style="border:0; display:block;" 
        allowfullscreen="" 
        loading="lazy" 
        referrerpolicy="no-referrer-when-downgrade">
      </iframe>
    </div>

  </div>
</section>

<?php
require_once __DIR__ . '/includes/footer.php';
?>
