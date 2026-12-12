<?php
$active_page = 'services';
$page_title = 'Clinical Services & Specialty Clinics | BG Hospital & Research Centre';
require_once __DIR__ . '/includes/header.php';

$services = [
    [
        'id' => 0,
        'title' => 'BrainsWay Deep TMS™ Therapy',
        'category' => 'Specialty Clinics',
        'icon' => 'cpu',
        'description' => 'Nepal’s 1st & Only FDA-cleared Deep TMS™ center (H1, H7, H4 Coils) for Depression, Anxious Depression, OCD & Smoking Cessation without anesthesia.',
        'link' => 'deep-tms.php',
        'link_label' => 'Explore Packages',
    ],
    [
        'id' => 1,
        'title' => 'Neuropsychiatry & OPD Care',
        'category' => 'Mental Health & Rehab',
        'icon' => 'brain',
        'description' => 'Outpatient and inpatient psychiatric evaluation, pharmacological care, and individualized treatment plans led by senior Neuropsychiatrists.',
    ],
    [
        'id' => 2,
        'title' => 'Detoxification & High Care Units',
        'category' => 'Mental Health & Rehab',
        'icon' => 'shield-alert',
        'description' => 'Dedicated High Care Units (HCU) for acute psychiatric crisis, drug and alcohol withdrawal management, and continuous stabilization.',
    ],
    [
        'id' => 3,
        'title' => 'Elderly Day Care & Home Stay',
        'category' => 'Mental Health & Rehab',
        'icon' => 'heart-handshake',
        'description' => 'Homely geriatric day-care center and residential in-house stay with routine health monitoring, nutritious meals, and compassionate daily nursing.',
    ],
    [
        'id' => 4,
        'title' => 'Epilepsy Clinic & 24h Video EEG',
        'category' => 'Specialty Clinics',
        'icon' => 'activity',
        'description' => 'Specialized seizure diagnosis and management equipped with both routine EEG and continuous 24-hour Video EEG monitoring facilities.',
    ],
    [
        'id' => 5,
        'title' => 'Memory Clinic (ARDS-Nepal)',
        'category' => 'Specialty Clinics',
        'icon' => 'sparkles',
        'description' => 'Dedicated cognitive and dementia evaluation clinic operated in affiliation with Alzheimer’s and Related Dementia Society Nepal (ARDS-Nepal).',
    ],
    [
        'id' => 6,
        'title' => 'Child Guidance Clinic',
        'category' => 'Specialty Clinics',
        'icon' => 'baby',
        'description' => 'Supportive developmental, behavioral, and emotional assessment and counseling tailored for children, adolescents, and families.',
    ],
    [
        'id' => 7,
        'title' => 'Drug & Alcohol Addiction Rehab',
        'category' => 'Mental Health & Rehab',
        'icon' => 'heart-pulse',
        'description' => 'Structured recovery programs combining medical detoxification, natural therapy, counseling, and relapse-prevention life skills.',
    ],
    [
        'id' => 8,
        'title' => 'Modified ECT, Hypnotherapy & Testing',
        'category' => 'Mental Health & Rehab',
        'icon' => 'clipboard-check',
        'description' => 'Safe Modified Electroconvulsive Therapy (ECT), Abreaction, Hypnotherapy, and standardized psychological & psychometric evaluations.',
    ],
    [
        'id' => 9,
        'title' => 'Holistic Inpatient Rehabilitation',
        'category' => 'Mental Health & Rehab',
        'icon' => 'sun',
        'description' => 'Daily Patanjali Yoga sessions, vocational training (painting, knitting, tailoring, carpentry), and recreational games (carom, chess, ludo, Bagh-Chal).',
    ],
    [
        'id' => 10,
        'title' => 'Neurology & General Health Clinic',
        'category' => 'Specialty Clinics',
        'icon' => 'stethoscope',
        'description' => 'Neurology consultations alongside General Medicine, Preventive Check-up packages, Gynecology, Pediatrics, Orthopedics, ENT & Dermatology.',
    ],
    [
        'id' => 11,
        'title' => '24/7 Emergency, Ambulance & Pharmacy',
        'category' => 'Diagnostics & Emergency',
        'icon' => 'ambulance',
        'description' => 'Round-the-clock Emergency room, Ambulance dispatch (+977-61-538975), ECG, Nebulization, Oxygen therapy, observation beds, and Nityan Pharmacy.',
    ],
    [
        'id' => 12,
        'title' => 'Radiology (X-Ray & USG) & Laboratory',
        'category' => 'Diagnostics & Emergency',
        'icon' => 'microscope',
        'description' => 'In-house diagnostic imaging with Digital X-Ray and Ultrasonography (USG) paired with full clinical pathology and blood testing services.',
    ],
    [
        'id' => 13,
        'title' => 'Charity Care & Social Sector Unit',
        'category' => 'Specialty Clinics',
        'icon' => 'hand-heart',
        'description' => 'Subsidized and charity treatment facilities supported by community donors and volunteers to serve marginalized patients across Western Nepal.',
    ],
];

$categories = ['All', 'Mental Health & Rehab', 'Specialty Clinics', 'Diagnostics & Emergency'];
?>

<div class="page-banner">
  <div class="container">
    <span class="banner-badge">Clinical Departments</span>
    <h1 class="banner-title">Services &amp; Specialty Clinics</h1>
    <p class="banner-desc">
      From Nepal’s 1st &amp; Only BrainsWay Deep TMS™ suite to 15-bed neuropsychiatric rehabilitation, geriatric stay, and 24/7 emergency diagnostics.
    </p>
  </div>
</div>

<section class="services-section">
  <div class="container">

    <div class="filter-bar" aria-label="Filter Services by Category">
      <?php foreach ($categories as $index => $cat): ?>
        <button 
          type="button" 
          class="filter-btn service-filter-btn <?php echo ($index === 0) ? 'active' : ''; ?>"
          data-category="<?php echo ($cat === 'All') ? 'all' : htmlspecialchars($cat); ?>"
        >
          <?php echo htmlspecialchars($cat); ?>
        </button>
      <?php endforeach; ?>
    </div>

    <div class="services-grid" id="servicesGrid">
      <?php foreach ($services as $service): ?>
        <article class="service-card" data-category="<?php echo htmlspecialchars($service['category']); ?>">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px;">
            <div class="service-icon-box">
              <?php echo bgh_icon($service['icon'], 20); ?>
            </div>
            <span class="service-category-tag">
              <?php echo htmlspecialchars($service['category']); ?>
            </span>
          </div>

          <h3 style="font-size: 1.08rem; margin-bottom: 8px;">
            <?php echo htmlspecialchars($service['title']); ?>
          </h3>
          <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 18px; flex-grow: 1;">
            <?php echo htmlspecialchars($service['description']); ?>
          </p>

          <a href="<?php echo htmlspecialchars($service['link'] ?? 'contact.php'); ?>" class="card-link">
            <?php echo htmlspecialchars($service['link_label'] ?? 'Book / Inquire'); ?> &rarr;
          </a>
        </article>
      <?php endforeach; ?>
    </div>

    <div class="notice-strip" style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px; margin-top: 48px;">
      <div>
        <h3 style="font-size: 1.15rem; margin-bottom: 4px;">Need Immediate Emergency or Diagnostic Care?</h3>
        <p style="font-size: 0.9rem; color: var(--text-muted); margin: 0;">
          24/7 Emergency Room, Nityan Pharmacy, X-Ray, Video EEG &amp; Ambulance at Matepani, Pokhara-12.
        </p>
      </div>
      <div style="display: flex; gap: 10px; flex-wrap: wrap;">
        <a href="tel:+97761538975" class="btn btn-emergency">+977-61-538975</a>
        <a href="contact.php" class="btn btn-emerald">Contact &amp; Map</a>
      </div>
    </div>

  </div>
</section>

<?php
require_once __DIR__ . '/includes/footer.php';
?>
