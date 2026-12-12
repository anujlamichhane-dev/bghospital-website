<?php
$active_page = 'help';
$page_title = 'Community, Charity & Volunteers | BG Hospital & Research Centre';
require_once __DIR__ . '/includes/db.php';

$app_submitted = false;
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $v_name = htmlspecialchars(trim($_POST['name'] ?? ''));
    $v_phone = htmlspecialchars(trim($_POST['phone'] ?? ''));
    $v_email = htmlspecialchars(trim($_POST['email'] ?? ''));
    $v_area = htmlspecialchars(trim($_POST['area'] ?? ''));
    $v_exp = htmlspecialchars(trim($_POST['experience'] ?? ''));

    save_volunteer_application($v_name, $v_phone, $v_email, $v_area, $v_exp);
    $app_submitted = true;
}

require_once __DIR__ . '/includes/header.php';
?>

<div class="page-banner">
  <div class="container">
    <span class="banner-badge">Social Sector Unit</span>
    <h1 class="banner-title">Community, Charity &amp; Volunteers</h1>
    <p class="banner-desc">
      Expanding mental health recovery and dignified elderly care across Western Nepal with donors and dedicated volunteers.
    </p>
  </div>
</div>

<section class="help-section">
  <div class="container">

    <div class="impact-hero-grid">
      <div>
        <span class="eyebrow-label">Charity &amp; Social Sector Unit</span>
        <h2 class="section-title">Supporting Over 1,000 Lives Annually</h2>
        <p style="margin-bottom: 14px;">
          Each year, <strong>BG Hospital &amp; Research Centre</strong> serves around <strong>1,000 individuals</strong> facing mental illness and neuro-cognitive disorders through clinical programs and our Social Sector Unit.
        </p>
        <p style="color: var(--text-muted); margin-bottom: 24px;">
          Through Charity Treatment Facilities, generous donors, and clinical volunteers, marginalized patients receive sustained inpatient stabilization and medication without financial barriers.
        </p>
        <div style="display: flex; gap: 12px; flex-wrap: wrap;">
          <a href="#volunteer-form" class="btn btn-emerald">Become a Volunteer &rarr;</a>
          <a href="#charity-fund" class="btn btn-outline-emerald">Ways to Support</a>
        </div>
      </div>

      <div class="impact-card">
        <div class="impact-stat-huge">~1,000+</div>
        <h3 style="font-size: 1.2rem; color: var(--dark-green); margin-bottom: 8px;">Patients Supported Every Year</h3>
        <p style="font-size: 0.92rem; color: var(--text-muted); margin-bottom: 16px;">
          Spanning acute HCU crisis stabilization, community awareness camps, family education, and elderly day-care companionship.
        </p>
        <div style="padding-top: 12px; border-top: 1px solid var(--mint-border); font-size: 0.82rem; color: var(--dark-green); font-weight: 600;">
          Reg. No. 110137/069/070 &bull; PAN 601101438
        </div>
      </div>
    </div>

    <div class="section-header" id="charity-fund">
      <span class="section-badge">How You Can Help</span>
      <h2 class="section-title">Pillars of Community Support</h2>
    </div>

    <div class="ways-to-help-grid">
      <div class="help-box">
        <div class="card-icon"><?php echo bgh_icon('hand-heart', 20); ?></div>
        <h4>Charity Patient Fund</h4>
        <p>Sponsor inpatient beds, essential medications, and meal packages for marginalized patients needing urgent care.</p>
        <a href="contact.php" class="card-link" style="margin-top: 12px;">Donate or Inquire &rarr;</a>
      </div>

      <div class="help-box">
        <div class="card-icon"><?php echo bgh_icon('graduation-cap', 20); ?></div>
        <h4>Internships &amp; Fellowships</h4>
        <p>Supervised clinical observation and hands-on learning for psychology, nursing, and medical trainees.</p>
        <a href="#volunteer-form" class="card-link" style="margin-top: 12px;">Apply Now &rarr;</a>
      </div>

      <div class="help-box">
        <div class="card-icon"><?php echo bgh_icon('palette', 20); ?></div>
        <h4>Therapy &amp; Art Supplies</h4>
        <p>Support our recreation room with art kits, knitting yarn, books, carom, chess, ludo, and Bagh-Chal boards.</p>
        <a href="contact.php" class="card-link" style="margin-top: 12px;">Coordinate Supplies &rarr;</a>
      </div>

      <div class="help-box">
        <div class="card-icon"><?php echo bgh_icon('megaphone', 20); ?></div>
        <h4>Mental Health Advocacy</h4>
        <p>Partner with us on dementia education (ARDS-Nepal), awareness workshops, and community psychiatric camps.</p>
        <a href="contact.php" class="card-link" style="margin-top: 12px;">Partner With Us &rarr;</a>
      </div>
    </div>

    <div id="volunteer-form" class="form-card-clean" style="max-width: 780px; margin: 0 auto;">
      <div style="text-align: center; margin-bottom: 24px;">
        <span class="eyebrow-label">Join Our Team</span>
        <h3 style="font-size: 1.45rem; margin-bottom: 6px;">Volunteer &amp; Fellowship Application</h3>
        <p style="color: var(--text-muted); font-size: 0.92rem;">Share your details below and our administration team will respond shortly.</p>
      </div>

      <?php if ($app_submitted): ?>
        <div style="background-color: var(--mint-bg); border: 1px solid var(--primary-green); color: var(--dark-green); padding: 14px 18px; border-radius: var(--radius-sm); margin-bottom: 20px; text-align: center;">
          Thank you, <strong><?php echo $v_name; ?></strong>! Your volunteer application has been received.
        </div>
      <?php endif; ?>

      <form action="help.php#volunteer-form" method="POST">
        <div class="form-row-2">
          <div class="form-group" style="margin-bottom: 0;">
            <label class="form-label">Full Name *</label>
            <input type="text" name="name" class="form-control" placeholder="e.g. Ramesh Gurung" required>
          </div>
          <div class="form-group" style="margin-bottom: 0;">
            <label class="form-label">Phone / WhatsApp *</label>
            <input type="tel" name="phone" class="form-control" placeholder="+977-98XXXXXXXX" required>
          </div>
        </div>

        <div class="form-row-2">
          <div class="form-group" style="margin-bottom: 0;">
            <label class="form-label">Email Address *</label>
            <input type="email" name="email" class="form-control" placeholder="ramesh@example.com" required>
          </div>
          <div class="form-group" style="margin-bottom: 0;">
            <label class="form-label">Interest Area *</label>
            <select name="area" class="form-control">
              <option value="psychology">Clinical Psychology / Counseling Volunteer</option>
              <option value="nursing">Psychiatric Nursing &amp; Inpatient Care</option>
              <option value="yoga">Patanjali Yoga / Occupational Activity</option>
              <option value="geriatric">Elderly Day Care Companionship</option>
              <option value="charity">Charity Treatment Fund &amp; Sponsorship</option>
              <option value="other">Other Community Service</option>
            </select>
          </div>
        </div>

        <div class="form-group">
          <label class="form-label">Background or Experience</label>
          <textarea name="experience" class="form-control" rows="3" placeholder="Tell us about your availability or background..."></textarea>
        </div>

        <button type="submit" class="btn btn-emerald" style="width: 100%; margin-top: 8px;">Submit Volunteer Application &rarr;</button>
      </form>
    </div>

  </div>
</section>

<?php
require_once __DIR__ . '/includes/footer.php';
?>
