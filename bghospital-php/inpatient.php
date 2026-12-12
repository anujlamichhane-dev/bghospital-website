<?php
$active_page = 'inpatient';
$page_title = 'Inpatient Care & Daily Schedule | BG Hospital & Research Centre';
require_once __DIR__ . '/includes/header.php';

$schedule = [
    ['time' => '6:00 AM', 'patientActivity' => 'Wake-up time', 'staffActivity' => 'Prepare medications & morning care', 'remarks' => 'Daily routine starts'],
    ['time' => '6:00 – 7:00 AM', 'patientActivity' => 'Clean up: brush teeth, wash face, toilet', 'staffActivity' => 'Morning care & medications by nursing staff', 'remarks' => 'Supervised hygiene'],
    ['time' => '7:00 – 8:00 AM', 'patientActivity' => 'Yoga & physical activities by Patanjali Yog Expert @ Recreation Room', 'staffActivity' => 'Shift Change: Handover/Takeover, ward cleaning, bed making, bedside rounds', 'remarks' => 'Shift coordination'],
    ['time' => '8:00 – 10:00 AM', 'patientActivity' => 'Take breakfast & remain in respective bed', 'staffActivity' => 'Morning nursing care; attend Doctor’s Rounds & follow-up instructions', 'remarks' => 'Consultant Rounds'],
    ['time' => '10:00 – 11:00 AM', 'patientActivity' => 'Lunch Time', 'staffActivity' => 'Help patients in feeding', 'remarks' => 'Supervised meal'],
    ['time' => '11:00 AM – 12:00 PM', 'patientActivity' => 'Rest / Remain in bed', 'staffActivity' => 'Check and maintain up-to-date patient charts', 'remarks' => 'Protected rest'],
    ['time' => '12:00 – 2:00 PM', 'patientActivity' => 'Indoor Activities @ Recreation Room', 'staffActivity' => 'Shift Change Handover; assist in carom, ludo, painting, stitching, knitting', 'remarks' => 'Tailored to interest'],
    ['time' => '3:00 – 4:00 PM', 'patientActivity' => 'Afternoon snacks / supper as per need', 'staffActivity' => 'Bed-side rounds by duty nurses', 'remarks' => 'Hydration & vitals'],
    ['time' => '4:00 – 7:00 PM', 'patientActivity' => 'Rest / Remain in bed & Evening Visiting Hours (5–7 PM)', 'staffActivity' => 'Attend Doctor’s Rounds & follow-up instructions', 'remarks' => 'Max 2 visitors/bed'],
    ['time' => '7:00 – 8:00 PM', 'patientActivity' => 'Dinner', 'staffActivity' => 'Help patients in feeding; Shift Change Handover/Takeover', 'remarks' => 'Consultant Rounds'],
    ['time' => '8:00 – 10:00 PM', 'patientActivity' => 'Rest in ward or watch TV @ Recreation Room', 'staffActivity' => 'Supervise patients closely; administer night medications', 'remarks' => 'Continuous care'],
    ['time' => '10:00 PM – 6:00 AM', 'patientActivity' => 'Sleep Time', 'staffActivity' => 'Ward lights off, chart updates, census form, periodic bedside rounds', 'remarks' => 'Night monitoring'],
];
?>

<div class="page-banner">
  <div class="container">
    <span class="banner-badge">Structured Recovery</span>
    <h1 class="banner-title">Inpatient Routine &amp; Rehabilitation</h1>
    <p class="banner-desc">
      A transparent 24-hour care schedule blending medical treatment, daily yoga, occupational therapy, and nursing support.
    </p>
  </div>
</div>

<section class="content-section">
  <div class="container">

    <div class="responsive-grid-3" style="margin-bottom: 44px;">
      <div class="info-card-clean">
        <h4><?php echo bgh_icon('bed', 18); ?> &nbsp;15 Beds &amp; HCU</h4>
        <p>Equipped for acute psychiatric crisis, safe alcohol/drug detox, and elderly observation.</p>
      </div>

      <div class="info-card-clean">
        <h4><?php echo bgh_icon('sun', 18); ?> &nbsp;Patanjali Yoga</h4>
        <p>Daily morning sessions led by certified yoga experts to restore mind-body balance.</p>
      </div>

      <div class="info-card-clean">
        <h4><?php echo bgh_icon('palette', 18); ?> &nbsp;Creative Therapy</h4>
        <p>Painting, knitting, tailoring, carpentry, carom, chess, ludo, and Bagh-Chal.</p>
      </div>

      <div class="info-card-clean">
        <h4><?php echo bgh_icon('shield', 18); ?> &nbsp;24/7 Supervision</h4>
        <p>Continuous nursing vigilance ensuring admitted patients are never left unattended.</p>
      </div>
    </div>

    <div style="background: var(--white); border: 1px solid var(--border-color); border-radius: var(--radius-lg); overflow: hidden;">
      <div style="background-color: var(--mint-soft); padding: 20px 24px; border-bottom: 1px solid var(--border-color);">
        <h2 style="font-size: 1.25rem; color: var(--dark-green); margin: 0 0 4px 0;">24-Hour Patient &amp; Nursing Schedule</h2>
        <span style="font-size: 0.85rem; color: var(--text-muted);">Standard Operating Procedure (SOP) &bull; BG Hospital Pokhara</span>
      </div>

      <div class="table-responsive-container">
        <table>
          <thead>
            <tr>
              <th style="width: 16%;">Time</th>
              <th style="width: 34%;">Patient Routine</th>
              <th style="width: 34%;">Clinical &amp; Nursing Duty</th>
              <th style="width: 16%;">Remarks</th>
            </tr>
          </thead>
          <tbody>
            <?php foreach ($schedule as $item): ?>
              <tr>
                <td style="font-weight: 600; color: var(--primary-green); white-space: nowrap;"><?php echo htmlspecialchars($item['time']); ?></td>
                <td style="color: var(--text-dark);"><?php echo htmlspecialchars($item['patientActivity']); ?></td>
                <td style="color: var(--text-muted);"><?php echo htmlspecialchars($item['staffActivity']); ?></td>
                <td style="font-size: 0.85rem; color: var(--dark-green);"><?php echo htmlspecialchars($item['remarks']); ?></td>
              </tr>
            <?php endforeach; ?>
          </tbody>
        </table>
      </div>
    </div>

    <div class="notice-strip" style="background-color: #FEF2F2; border-color: #FECACA;">
      <h3 style="color: var(--emergency-dark); font-size: 1.05rem; margin-bottom: 6px;">Inpatient Visiting Safety Protocol</h3>
      <p style="font-size: 0.92rem; color: var(--text-body); margin: 0;">
        Visiting hours are <strong>7:00–9:00 AM</strong>, <strong>12:00–2:00 PM</strong>, and <strong>5:00–7:00 PM</strong>. Maximum <strong>2 visitors per bed</strong> wearing official Hospital Visitor Tags are permitted to prevent overcrowding and cross-infection.
      </p>
    </div>

  </div>
</section>

<?php
require_once __DIR__ . '/includes/footer.php';
?>
