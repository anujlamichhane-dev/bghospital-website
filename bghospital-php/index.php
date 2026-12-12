<?php
$active_page = 'home';
$page_title = 'BG Hospital & Research Centre | Deep TMS™, Neuropsychiatry & Geriatric Care';
require_once __DIR__ . '/includes/db.php';
$slides = get_slider_images();
require_once __DIR__ . '/includes/header.php';
?>

<!-- Clean Hero Slider -->
<section class="hero-slider-section" aria-label="Hero Highlights">
  <div class="slider-container">
    <?php foreach ($slides as $idx => $slide): ?>
      <?php $bg_img = !empty($slide['image_url']) ? $slide['image_url'] : 'assets/images/entrance-photo.jpg'; ?>
      <div
        class="slide-item <?php echo ($idx === 0) ? 'active-slide' : ''; ?>"
        style="background-image: linear-gradient(135deg, rgba(6, 55, 19, 0.82) 0%, rgba(10, 94, 34, 0.72) 100%), url('<?php echo htmlspecialchars($bg_img); ?>');"
      >
        <div class="container">
          <div class="slide-content">
            <span class="slide-badge"><?php echo htmlspecialchars($slide['badge_text'] ?? 'BG Hospital Pokhara'); ?></span>
            <h2 class="slide-title"><?php echo htmlspecialchars($slide['title']); ?></h2>
            <p class="slide-caption"><?php echo htmlspecialchars($slide['caption']); ?></p>
            <div class="slide-actions">
              <a href="<?php echo htmlspecialchars($slide['cta_link'] ?? '#overview'); ?>" class="btn btn-primary">
                <?php echo htmlspecialchars($slide['cta_label'] ?? 'Learn More'); ?>
              </a>
              <a href="tel:+97761538975" class="btn btn-outline-light">
                <?php echo bgh_icon('phone-call', 16); ?> 24/7 Emergency
              </a>
            </div>
          </div>
        </div>
      </div>
    <?php endforeach; ?>

    <div class="slider-dots">
      <?php foreach ($slides as $idx => $slide): ?>
        <button class="dot-btn <?php echo ($idx === 0) ? 'active' : ''; ?>" aria-label="Slide <?php echo $idx + 1; ?>"></button>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<!-- 4 Clean Clinical Pillars -->
<section class="highlight-section" aria-label="Key Highlights">
  <div class="container">
    <div class="cards-grid">

      <article class="highlight-card card-tms-featured">
        <div class="card-icon"><?php echo bgh_icon('cpu', 20); ?></div>
        <span class="card-eyebrow">Nepal’s 1st &amp; Only</span>
        <h3 class="card-title">BrainsWay Deep TMS™</h3>
        <p class="card-desc">
          FDA-cleared, non-invasive H-Coil therapy for Depression, OCD &amp; Smoking Cessation with zero anesthesia.
        </p>
        <a href="deep-tms.php" class="card-link">Explore Deep TMS™ &rarr;</a>
      </article>

      <article class="highlight-card card-emergency">
        <div class="card-icon"><?php echo bgh_icon('ambulance', 20); ?></div>
        <span class="card-eyebrow" style="color: var(--emergency-red);">Round-the-Clock</span>
        <h3 class="card-title">24/7 Emergency</h3>
        <p class="card-desc">
          Acute High Care Unit (HCU), rapid ambulance dispatch (+977-61-538975), and in-house Nityan Pharmacy.
        </p>
        <a href="tel:+97761538975" class="card-link">Call +977-61-538975 &rarr;</a>
      </article>

      <article class="highlight-card">
        <div class="card-icon"><?php echo bgh_icon('brain', 20); ?></div>
        <span class="card-eyebrow">Mental Health</span>
        <h3 class="card-title">Neuropsychiatry &amp; Rehab</h3>
        <p class="card-desc">
          Outpatient OPD, 15-bed inpatient care, alcohol &amp; drug detox, Modified ECT, hypnotherapy &amp; counseling.
        </p>
        <a href="services.php" class="card-link">View Services &rarr;</a>
      </article>

      <article class="highlight-card">
        <div class="card-icon"><?php echo bgh_icon('activity', 20); ?></div>
        <span class="card-eyebrow">Specialty Diagnostics</span>
        <h3 class="card-title">Elderly Care &amp; Video EEG</h3>
        <p class="card-desc">
          Geriatric Day Care &amp; stay, 24h Video EEG Epilepsy Clinic, Memory Clinic (ARDS-Nepal), X-Ray &amp; Lab.
        </p>
        <a href="services.php" class="card-link">Explore Clinics &rarr;</a>
      </article>

    </div>
  </div>
</section>

<!-- Editorial Deep TMS Spotlight -->
<section class="tms-spotlight-section" id="deep-tms-spotlight" aria-label="Deep TMS Center">
  <div class="container">
    <div class="tms-spotlight-grid">
      <div>
        <span class="eyebrow-label">Exclusive to BG Hospital &bull; Nepal’s 1st &amp; Only</span>
        <h2 class="tms-spotlight-title">BrainsWay Deep TMS™ Therapy</h2>
        <p class="tms-spotlight-desc">
          Patented, <strong>FDA-cleared</strong> deep neuromodulation (H1, H7 &amp; H4 Coils) offering relief when medication or talk therapy is not enough. Awake outpatient care with zero systemic side effects.
        </p>

        <div class="tms-clean-metrics">
          <div class="tms-clean-metric">
            <strong>FDA-Cleared</strong>
            <span>Patented H-Coil Tech</span>
          </div>
          <div class="tms-clean-metric">
            <strong>No Anesthesia</strong>
            <span>Awake &amp; Zero Downtime</span>
          </div>
          <div class="tms-clean-metric">
            <strong>Over 4 in 5*</strong>
            <span>Depression Response</span>
          </div>
        </div>

        <ul class="tms-clean-list">
          <li><?php echo bgh_icon('check-circle', 16); ?> <span><strong>Depression &amp; Anxious Depression (H1):</strong> ~20-min or 3-min iTBS sessions with PHQ-9 &amp; GAD-7 tracking.</span></li>
          <li><?php echo bgh_icon('check-circle', 16); ?> <span><strong>OCD Relief (H7):</strong> Targeted mPFC &amp; ACC stimulation with Y-BOCS scoring.</span></li>
          <li><?php echo bgh_icon('check-circle', 16); ?> <span><strong>Smoking Cessation (H4):</strong> 18-minute sessions reducing nicotine cravings.</span></li>
          <li><?php echo bgh_icon('check-circle', 16); ?> <span><strong>Flexible Plans:</strong> Single Assessment/Session (USD 150) or 20-Session Packages (USD 2,500).</span></li>
        </ul>

        <div class="tms-spotlight-actions">
          <a href="deep-tms.php" class="btn btn-emerald">Explore Deep TMS™ Packages &rarr;</a>
          <a href="contact.php?dept=Deep+TMS" class="btn btn-outline-emerald">Book Consultation</a>
        </div>
        <p class="tms-spotlight-footnote">
          Psychiatric consultation required; not suitable for patients with metal implants in/around the head.
        </p>
      </div>

      <div class="tms-spotlight-photo-wrap">
        <img
          src="assets/images/deep-tms-machine.jpg"
          alt="BrainsWay Deep TMS H-Coil Suite at BG Hospital Pokhara"
          onerror="this.src='assets/images/entrance-photo.jpg';"
        >
        <div class="tms-photo-caption">
          <span>BrainsWay Deep TMS™ (H1 / H7 / H4)</span>
          <span>Pokhara, Nepal</span>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- Clean Hospital Overview Section -->
<section class="overview-section" id="overview">
  <div class="container">
    <div class="section-header">
      <span class="section-badge">Hospital Overview</span>
      <h2 class="section-title">Pioneer Neuropsychiatric &amp; Geriatric Care</h2>
      <p class="section-subtitle">
        Individualized, compassionate, evidence-based healthcare in Western Nepal since 2069 B.S. (2013 A.D.).
      </p>
    </div>

    <div class="overview-grid">
      <div class="overview-about">
        <p>
          Established in 2013 A.D. (2069 B.S.), <strong>BG Hospital &amp; Research Centre Pvt. Ltd.</strong> is Western Nepal’s first dedicated psychiatric, geriatric, and neuro-rehabilitation hospital—delivering a <em>&ldquo;Home away from Home&rdquo;</em> continuum from acute High Care Unit stabilization to holistic yoga and vocational recovery.
        </p>

        <div class="mission-vision-box">
          <div>
            <h4 class="mv-title"><?php echo bgh_icon('target', 16); ?> Mission</h4>
            <p class="mv-desc">Deliver individualized, compassionate mental health and multi-specialty care that restores patient dignity and breaks stigma.</p>
          </div>
          <div>
            <h4 class="mv-title"><?php echo bgh_icon('eye', 16); ?> Vision</h4>
            <p class="mv-desc">Ensure timely treatment in a safe, homely, confidential environment led by dedicated specialists and family engagement.</p>
          </div>
        </div>

        <div class="stats-grid">
          <div class="stat-item">
            <div class="stat-number">2069 B.S.</div>
            <div class="stat-label">Established (2013)</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">15 Beds</div>
            <div class="stat-label">Inpatient &amp; HCU</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">~1,000+</div>
            <div class="stat-label">Lives Supported/Yr</div>
          </div>
        </div>
      </div>

      <div class="differentiators-box">
        <h3 class="differentiators-title"><?php echo bgh_icon('check', 18); ?> Why BG Hospital</h3>
        <ul class="differentiator-list">
          <li>First &amp; only dedicated Neuropsychiatric, Geriatric &amp; Neuro-Rehab hospital in Western Nepal.</li>
          <li>Daily Patanjali Yoga, vocational training (art, knitting, tailoring, carpentry), and indoor games.</li>
          <li>Flexible inpatient admission options with or without family attendants.</li>
          <li>Patient-safe visiting policy with official Visitor Tags (max 2 visitors/bed).</li>
        </ul>

        <div class="visiting-notice-badge">
          <h4>Visiting Hours &amp; Rounds</h4>
          <p>
            <strong>Visiting:</strong> 7–9 AM &bull; 12–2 PM &bull; 5–7 PM<br>
            <strong>Consultant Rounds:</strong> 7–8 AM &amp; 7–8 PM
          </p>
        </div>
      </div>
    </div>
  </div>
</section>

<?php
require_once __DIR__ . '/includes/footer.php';
?>
