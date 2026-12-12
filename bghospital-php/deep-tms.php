<?php
$active_page = 'deep-tms';
$page_title = 'Deep TMS™ Therapy (Nepal’s 1st & Only Center) | BG Hospital & Research Centre';
require_once __DIR__ . '/includes/header.php';

$tms_packages = [
    [
        'id' => 'depression',
        'coil' => 'BrainsWay H1-Coil',
        'duration' => '1–6 Weeks',
        'title' => 'Depression & Anxious Depression',
        'subtitle' => 'Non-Invasive Brain Care for Lasting Relief',
        'ideal_for' => 'Adults with Major Depressive Disorder or Anxious Depression who have not achieved full relief from medication or therapy.',
        'price_main' => 'USD 2,500 (20 Sessions)',
        'price_sub' => 'or USD 150 / Single Session • Standard 4–6 wks or Accelerated 1–2 wks',
        'includes' => [
            'Comprehensive psychiatric evaluation & motor threshold mapping',
            '20 FDA-cleared BrainsWay Deep TMS™ sessions (H1-Coil)',
            'Targets both Depression & Comorbid Anxiety simultaneously',
            '~20-minute standard or 3-minute iTBS outpatient sessions',
            'Zero anesthesia, zero downtime & no systemic drug side effects',
            'Clinical progress tracking (PHQ-9 & GAD-7) + Pokhara stay support',
        ],
    ],
    [
        'id' => 'ocd',
        'coil' => 'BrainsWay H7-Coil',
        'duration' => '1–6 Weeks',
        'title' => 'OCD Relief Deep TMS™ Package',
        'subtitle' => 'Targeted Neuromodulation for Obsessive-Compulsive Disorder',
        'ideal_for' => 'Adults with moderate-to-severe OCD seeking an FDA-cleared, non-invasive adjunct to medication or CBT/ERP therapy.',
        'price_main' => 'USD 2,500 (20 Sessions)',
        'price_sub' => 'or USD 150 / Single Session • Flexible travel-friendly schedule',
        'includes' => [
            'Specialist psychiatric assessment & Y-BOCS baseline scoring',
            'Personalized symptom-provocation design prior to stimulation',
            '20 BrainsWay Deep TMS™ sessions (H7-Coil targeting mPFC & ACC)',
            'Optional extension sessions at USD 150/session (up to 29-session protocol)',
            'Awake, non-invasive outpatient care with immediate return to daily life',
            'Lakeside Pokhara accommodation, wellness & airport coordination',
        ],
    ],
    [
        'id' => 'smoking',
        'coil' => 'BrainsWay H4-Coil',
        'duration' => '1–6 Weeks',
        'title' => 'Smoking Cessation Deep TMS™',
        'subtitle' => 'Clinically Proven Craving Reduction in Peaceful Pokhara',
        'ideal_for' => 'Adults ready to quit smoking or reduce severe nicotine cravings in a supportive, restorative Himalayan environment.',
        'price_main' => 'USD 2,500 (20 Sessions)',
        'price_sub' => 'or USD 150 / Single Session • Standard 3–6 wks or Intensive 1–2 wks',
        'includes' => [
            'Addiction & psychiatric consultation + individualized quit plan',
            'Brief cue-provocation to activate neural craving circuits',
            '20 BrainsWay Deep TMS™ sessions (H4-Coil targeting Insula & PFC)',
            'Non-invasive 18-minute sessions — no nicotine-drug side effects',
            'Mindfulness, lakeside wellness & lifestyle support during your stay',
            'Post-treatment follow-up plan for sustained smoke-free living',
        ],
    ],
    [
        'id' => 'essential',
        'coil' => 'H1 / H7 / H4 Coils',
        'duration' => '1–6 Weeks',
        'title' => 'Essential Assessment & Per-Session Care',
        'subtitle' => 'Flexible Pay-Per-Session & Maintenance Therapy',
        'ideal_for' => 'Patients exploring Deep TMS™ for the first time, international visitors needing booster sessions, or flexible schedules.',
        'price_main' => 'USD 150 / Session',
        'price_sub' => 'Upgrade to 20-Session Package: USD 2,500',
        'includes' => [
            'Online or in-person consultation with senior psychiatrist',
            'Medical safety screening & individualized motor threshold mapping',
            'Personalized Deep TMS™ protocol selection (Depression, OCD, Smoking)',
            'Flexible pay-as-you-go single sessions or maintenance boosters',
            'Complete treatment summary & coordination with your home doctor',
            'Optional Pokhara wellness, yoga & adventure itinerary assistance',
        ],
    ],
];
?>

<!-- Clean Deep TMS Flagship Hero -->
<section class="tms-page-hero">
  <div class="container">
    <div class="tms-hero-grid">
      <div>
        <span class="tms-exclusive-pill">Nepal’s 1st &amp; Only Deep TMS™ Center</span>
        <h1 class="tms-hero-title">FDA-Cleared BrainsWay Deep TMS™</h1>
        <p class="tms-hero-subtitle">
          Breakthrough non-invasive brain stimulation for <strong>Depression</strong>, <strong>Anxious Depression</strong>, <strong>OCD</strong>, and <strong>Smoking Cessation</strong>—exclusively at BG Hospital &amp; Research Centre, Pokhara.
        </p>

        <div class="tms-trust-badges">
          <div class="tms-trust-card">
            <strong>FDA-Cleared</strong>
            <span>Patented H-Coil Tech</span>
          </div>
          <div class="tms-trust-card">
            <strong>No Anesthesia</strong>
            <span>Awake &amp; Zero Downtime</span>
          </div>
          <div class="tms-trust-card">
            <strong>Over 4 in 5*</strong>
            <span>Depression Response</span>
          </div>
        </div>

        <div class="tms-hero-actions">
          <a href="contact.php?dept=Deep+TMS" class="btn btn-primary">Book Deep TMS™ Assessment</a>
          <a href="#tms-packages" class="btn btn-outline-light">View Packages &darr;</a>
        </div>
      </div>

      <div class="tms-machine-frame">
        <img
          src="assets/images/deep-tms-machine.jpg"
          alt="BrainsWay Deep TMS H-Coil Therapy System at BG Hospital Pokhara"
          onerror="this.src='assets/images/entrance-photo.jpg';"
        >
        <div class="tms-machine-caption">
          <span>BrainsWay Deep TMS™ (H1 / H7 / H4)</span>
          <span>BG Hospital, Pokhara</span>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- 4 Clean Benefit Pillars -->
<section class="tms-why-section">
  <div class="container">
    <div class="section-header">
      <span class="section-badge">Exclusive in Nepal</span>
      <h2 class="section-title">Why BrainsWay Deep TMS™</h2>
      <p class="section-subtitle">
        Reaches deeper and broader brain structures than standard TMS without surgery, anesthesia, or systemic medication side effects.
      </p>
    </div>

    <div class="tms-pillars-grid">
      <article class="tms-pillar-card">
        <div class="card-icon"><?php echo bgh_icon('cpu', 20); ?></div>
        <h3>Patented H-Coil Depth</h3>
        <p>Specialized H1, H7, and H4 helmets stimulate deeper therapeutic neural circuits cleanly and safely.</p>
      </article>

      <article class="tms-pillar-card">
        <div class="card-icon"><?php echo bgh_icon('zap', 20); ?></div>
        <h3>Zero Downtime</h3>
        <p>18–20 minute (or 3-minute iTBS) outpatient sessions while fully awake—return immediately to your day.</p>
      </article>

      <article class="tms-pillar-card">
        <div class="card-icon"><?php echo bgh_icon('stethoscope', 20); ?></div>
        <h3>Senior Psychiatrists</h3>
        <p>Supervised by MD Neuropsychiatrists with individualized motor threshold mapping and PHQ-9 / Y-BOCS tracking.</p>
      </article>

      <article class="tms-pillar-card">
        <div class="card-icon"><?php echo bgh_icon('globe', 20); ?></div>
        <h3>Pokhara Recovery</h3>
        <p>Accessible local care plus Lakeside accommodation, yoga &amp; travel assistance via MediConnect Pokhara.</p>
      </article>
    </div>
  </div>
</section>

<!-- Clean 2x2 Packages Grid -->
<section class="tms-packages-section" id="tms-packages">
  <div class="container">
    <div class="section-header">
      <span class="section-badge">Treatment Programs</span>
      <h2 class="section-title">Deep TMS™ Packages</h2>
      <p class="section-subtitle">
        Targeted H1, H7, and H4 protocols tailored to your diagnosis—flexible single sessions or complete 20-session pathways.
      </p>
    </div>

    <div class="tms-packages-grid">
      <?php foreach ($tms_packages as $pkg): ?>
        <article class="tms-package-card" id="pkg-<?php echo htmlspecialchars($pkg['id']); ?>">
          <div class="tms-pkg-top">
            <span class="tms-coil-badge"><?php echo htmlspecialchars($pkg['coil']); ?></span>
            <span class="tms-pkg-duration-tag">Duration: <?php echo htmlspecialchars($pkg['duration']); ?></span>
          </div>

          <h3><?php echo htmlspecialchars($pkg['title']); ?></h3>
          <p class="tms-pkg-subtitle"><?php echo htmlspecialchars($pkg['subtitle']); ?></p>

          <div class="tms-pkg-ideal">
            <strong>Ideal For:</strong> <?php echo htmlspecialchars($pkg['ideal_for']); ?>
          </div>

          <ul class="tms-pkg-checklist">
            <?php foreach ($pkg['includes'] as $inc): ?>
              <li>
                <?php echo bgh_icon('check-circle', 15); ?>
                <span><?php echo htmlspecialchars($inc); ?></span>
              </li>
            <?php endforeach; ?>
          </ul>

          <div class="tms-pkg-footer">
            <div>
              <span class="tms-price-amount"><?php echo htmlspecialchars($pkg['price_main']); ?></span>
              <span class="tms-price-alt"><?php echo htmlspecialchars($pkg['price_sub']); ?></span>
            </div>
            <a href="contact.php?dept=Deep+TMS&amp;package=<?php echo urlencode($pkg['title']); ?>" class="btn btn-emerald">
              Book Protocol &rarr;
            </a>
          </div>
        </article>
      <?php endforeach; ?>
    </div>

    <!-- Direct & Partner Booking -->
    <div class="tms-partner-grid">
      <div class="tms-partner-card">
        <span class="eyebrow-label">Direct Clinical Booking</span>
        <h3>BG Hospital &amp; Research Centre</h3>
        <p>For local outpatients and families seeking psychiatric consultation and Deep TMS™ care in Pokhara-12.</p>
        <ul class="tms-contact-bullets">
          <li><?php echo bgh_icon('map-pin', 15); ?> <span>Matepani, BG Chowk, Pokhara-12, Kaski</span></li>
          <li><?php echo bgh_icon('phone', 15); ?> <span>Reception: <a href="tel:+97761526016">+977-61-526016</a> &bull; 24/7: <a href="tel:+97761538975">+977-61-538975</a></span></li>
          <li><?php echo bgh_icon('mail', 15); ?> <span><a href="mailto:bghospital2069@gmail.com">bghospital2069@gmail.com</a></span></li>
        </ul>
        <a href="contact.php?dept=Deep+TMS" class="btn btn-emerald">Book Hospital Consultation &rarr;</a>
      </div>

      <div class="tms-partner-card">
        <span class="eyebrow-label">International &amp; Wellness Partner</span>
        <h3>MediConnect Pokhara (MCP)</h3>
        <p>International medical travel, Lakeside accommodation, airport transfers, and Himalayan wellness coordination.</p>
        <ul class="tms-contact-bullets">
          <li><?php echo bgh_icon('map-pin', 15); ?> <span>9th Street, Lakeside Pokhara, Nepal</span></li>
          <li><?php echo bgh_icon('phone', 15); ?> <span><a href="tel:+97761453104">+977 (061) 453104</a> &bull; WhatsApp: <a href="https://wa.me/9779856000774" target="_blank" rel="noopener">+977 9856000774</a></span></li>
          <li><?php echo bgh_icon('globe', 15); ?> <span><a href="https://www.mediconnectpokhara.com" target="_blank" rel="noopener">www.mediconnectpokhara.com</a></span></li>
        </ul>
        <a href="https://wa.me/9779856000774" target="_blank" rel="noopener" class="btn btn-outline-emerald">WhatsApp Coordinator &rarr;</a>
      </div>
    </div>

    <div class="tms-disclaimer-box">
      <div class="tms-disclaimer-icon"><?php echo bgh_icon('shield-alert', 20); ?></div>
      <div>
        <strong>Clinical Screening &amp; Safety Notice:</strong> Psychiatric consultation is required prior to initiating sessions. Deep TMS™ is not suitable for patients with metallic or magnetic-sensitive implants in or around the head. <em>*Real-world depression response reflects BrainsWay clinical registry data.</em>
      </div>
    </div>
  </div>
</section>

<?php
require_once __DIR__ . '/includes/footer.php';
?>
