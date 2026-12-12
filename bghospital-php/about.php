<?php
$active_page = 'about';
$page_title = 'About Us | BG Hospital & Research Centre Pokhara';
require_once __DIR__ . '/includes/header.php';
?>

<div class="page-banner">
  <div class="container">
    <span class="banner-badge">Established 2069 B.S. (2013 A.D.)</span>
    <h1 class="banner-title">About BG Hospital &amp; Research Centre</h1>
    <p class="banner-desc">
      Western Nepal’s pioneer neuropsychiatric, geriatric, and neuro-rehabilitation hospital in Matepani, Pokhara-12.
    </p>
  </div>
</div>

<section class="content-section">
  <div class="container">
    <div class="overview-grid" style="align-items: center; margin-bottom: 64px;">
      <div>
        <span class="eyebrow-label">Our Legacy &amp; Commitment</span>
        <h2 class="section-title">A Pioneer in Neuropsychiatry &amp; Geriatric Care</h2>
        <p style="margin-bottom: 16px;">
          Established in 2013 A.D. (2069 B.S.), <strong>BG Hospital and Research Centre Pvt. Ltd. (BGHRC)</strong> stands as the first dedicated psychiatric and neuro-rehabilitation hospital in Western Nepal—now also housing <strong>Nepal’s 1st &amp; Only BrainsWay Deep TMS™ Center</strong>.
        </p>
        <p style="color: var(--text-muted);">
          Under the motto <strong>&ldquo;we care ...&rdquo;</strong>, our team of senior neuropsychiatrists, physicians, nurses, and therapists delivers outpatient (OPD) and 15-bed inpatient care tailored to restore dignity and autonomy.
        </p>
      </div>
      <div>
        <img src="assets/images/entrance-photo.jpg" alt="BG Hospital Main Entrance &amp; Ambulance" class="about-entrance-img" onerror="this.src='assets/images/slide-entrance.svg';">
      </div>
    </div>

    <div class="responsive-grid-3" style="margin-bottom: 64px;">
      <div class="info-card-clean">
        <div class="card-icon"><?php echo bgh_icon('target', 20); ?></div>
        <h4>Our Mission</h4>
        <p>Deliver individualized, compassionate mental health, geriatric, and multi-specialty care that restores patient dignity and breaks stigma.</p>
      </div>

      <div class="info-card-clean">
        <div class="card-icon"><?php echo bgh_icon('eye', 20); ?></div>
        <h4>Our Vision</h4>
        <p>Ensure every patient receives timely care in a safe, homely, confidential environment supported by qualified specialists and family involvement.</p>
      </div>

      <div class="info-card-clean">
        <div class="card-icon"><?php echo bgh_icon('heart', 20); ?></div>
        <h4>Core Philosophy</h4>
        <p>Recovery extends beyond medication through safe detoxification, daily yoga, creative therapies, respectful autonomy, and family engagement.</p>
      </div>
    </div>

    <div class="section-header" style="margin-bottom: 32px;">
      <span class="section-badge">Inpatient Infrastructure</span>
      <h2 class="section-title">15-Bed Wards &amp; High Care Units</h2>
    </div>

    <div class="responsive-grid-3" style="margin-bottom: 64px;">
      <div class="info-card-clean">
        <h4><?php echo bgh_icon('bed', 18); ?> &nbsp;15 Inpatient Beds</h4>
        <p>Clean, spacious wards with loose-fitting cotton outfits, purified drinking water, and hygienic meal packages.</p>
      </div>

      <div class="info-card-clean">
        <h4><?php echo bgh_icon('shield', 18); ?> &nbsp;High Care Units (HCU)</h4>
        <p>Intensive monitoring for acute psychiatric emergencies, alcohol/drug withdrawal management, and bedside nursing.</p>
      </div>

      <div class="info-card-clean">
        <h4><?php echo bgh_icon('sun', 18); ?> &nbsp;Yoga &amp; Recreation</h4>
        <p>Morning Patanjali Yoga paired with painting, tailoring, knitting, carpentry, carom, chess, ludo, and Bagh-Chal.</p>
      </div>

      <div class="info-card-clean">
        <h4><?php echo bgh_icon('heart-handshake', 18); ?> &nbsp;Geriatric Care</h4>
        <p>Dedicated day care and residential support for elderly individuals with memory enrichment and regular doctor rounds.</p>
      </div>
    </div>

    <div class="overview-grid">
      <div class="differentiators-box">
        <h3 class="differentiators-title"><?php echo bgh_icon('check', 18); ?> Why BG Hospital Is Different</h3>
        <ul class="differentiator-list">
          <li>Only hospital in Western Nepal dedicated to Geriatric, Psychiatric, and Neuro patients.</li>
          <li>Patient-safe visiting policy (max 2 visitors/bed with official Visitor Tags).</li>
          <li>Flexible admission options with or without family attendants.</li>
          <li>Dedicated waiting lounge for families equipped with television.</li>
          <li>24/7 purified drinking water, hygienic diet, and clean cotton garments.</li>
        </ul>
      </div>

      <div class="info-card-clean" style="background-color: var(--mint-soft); border-color: var(--mint-border);">
        <h3 style="font-size: 1.15rem; margin-bottom: 10px; color: var(--dark-green);">
          <?php echo bgh_icon('clock', 18); ?> &nbsp;Visiting Hours &amp; Rounds
        </h3>
        <p style="margin-bottom: 14px;">
          To maintain calm therapeutic rest, visiting is strictly observed during these windows (max 2 visitors per bed):
        </p>
        <ul style="list-style: none; display: flex; flex-direction: column; gap: 8px; margin-bottom: 18px; font-size: 0.92rem;">
          <li><strong>Morning:</strong> 7:00 AM – 9:00 AM</li>
          <li><strong>Afternoon:</strong> 12:00 PM – 2:00 PM</li>
          <li><strong>Evening:</strong> 5:00 PM – 7:00 PM</li>
        </ul>
        <p style="font-size: 0.86rem; color: var(--text-body); margin-bottom: 18px;">
          <strong>Consultant Rounds:</strong> 7:00–8:00 AM &amp; 7:00–8:00 PM
        </p>
        <a href="inpatient.php" class="btn btn-emerald" style="width: 100%;">View Full Inpatient Schedule &rarr;</a>
      </div>
    </div>
  </div>
</section>

<?php
require_once __DIR__ . '/includes/footer.php';
?>
