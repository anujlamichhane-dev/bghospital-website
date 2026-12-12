  <!-- Minimal Footer -->
  <footer class="main-footer">
    <div class="container footer-grid">
      <div class="footer-col footer-about">
        <h3>BG Hospital &amp; Research Centre</h3>
        <p>
          Established in 2069 B.S. (2013 A.D.), Western Nepal’s pioneer Neuropsychiatric, Geriatric &amp; Rehabilitation Hospital and Nepal’s 1st &amp; Only Deep TMS™ Center.
        </p>
        <p>
          Through clinical care and our Social Sector Unit, we support around 1,000 individuals annually with charitable and compassionate treatment.
        </p>
      </div>

      <div class="footer-col">
        <h3>Navigation</h3>
        <ul class="footer-links">
          <li><a href="index.php">Home</a></li>
          <li><a href="deep-tms.php">Deep TMS™ Therapy</a></li>
          <li><a href="services.php">Departments &amp; Services</a></li>
          <li><a href="doctors.php">Doctors &amp; Specialists</a></li>
          <li><a href="inpatient.php">Inpatient Schedule</a></li>
          <li><a href="about.php">About BG Hospital</a></li>
          <li><a href="help.php">Community &amp; Volunteers</a></li>
          <li><a href="contact.php">Contact &amp; Map</a></li>
        </ul>
      </div>

      <div class="footer-col">
        <h3>Contact</h3>
        <ul class="footer-contact-list">
          <li><strong>Address</strong><span><?php echo htmlspecialchars($h_info['address'] ?? 'Matepani, BG Chowk, Pokhara-12, Nepal'); ?></span></li>
          <li><strong>Emergency</strong><a href="tel:<?php echo preg_replace('/[^0-9+]/', '', $h_info['emergency_phone'] ?? '+97761538975'); ?>"><?php echo htmlspecialchars($h_info['emergency_phone'] ?? '+977-61-538975'); ?> (24/7)</a></li>
          <li><strong>Reception</strong><a href="tel:<?php echo preg_replace('/[^0-9+]/', '', $h_info['reception_phone'] ?? '+97761526016'); ?>"><?php echo htmlspecialchars($h_info['reception_phone'] ?? '+977-61-526016'); ?></a></li>
          <li><strong>Toll Free</strong><span><?php echo htmlspecialchars($h_info['toll_free_phone'] ?? '1660 6152 111'); ?></span></li>
          <li><strong>Email</strong><a href="mailto:<?php echo htmlspecialchars($h_info['email'] ?? 'bghospital2069@gmail.com'); ?>"><?php echo htmlspecialchars($h_info['email'] ?? 'bghospital2069@gmail.com'); ?></a></li>
        </ul>
      </div>
    </div>

    <div class="footer-bottom">
      <div class="container">
        <span>&copy; <?php echo date('Y'); ?> BG Hospital &amp; Research Centre Pvt. Ltd. &bull; <em>&ldquo;we care ...&rdquo;</em></span>
        <span>Reg. No. 110137/069/070 &bull; PAN 601101438</span>
      </div>
    </div>
  </footer>

  <?php if (!isset($active_page) || !in_array($active_page, ['deep-tms', 'contact'], true)): ?>
  <!-- Clean Deep TMS Promotional Startup Popup -->
  <div
    id="tmsPromoModal"
    class="tms-modal-backdrop"
    role="dialog"
    aria-modal="true"
    aria-labelledby="tmsModalTitle"
    aria-hidden="true"
  >
    <div class="tms-modal-dialog">
      <button type="button" class="tms-modal-close" id="tmsModalClose" aria-label="Close Deep TMS Advertisement">&times;</button>

      <div class="tms-modal-grid">
        <div class="tms-modal-media">
          <img
            src="assets/images/deep-tms-machine.jpg"
            alt="BrainsWay Deep TMS H-Coil Therapy System at BG Hospital Pokhara"
            onerror="this.src='assets/images/entrance-photo.jpg';"
          >
        </div>

        <div class="tms-modal-body">
          <span class="tms-modal-eyebrow">Nepal’s 1st &amp; Only Deep TMS™ Center</span>
          <h2 id="tmsModalTitle" class="tms-modal-heading">
            BrainsWay Deep TMS™ Therapy
          </h2>
          <p class="tms-modal-copy">
            FDA-cleared, non-invasive brain stimulation for Depression, OCD &amp; Smoking Cessation—awake outpatient care with zero anesthesia.
          </p>

          <div class="tms-modal-tags">
            <span class="tms-modal-tag">H1 Depression</span>
            <span class="tms-modal-tag">H7 OCD Relief</span>
            <span class="tms-modal-tag">H4 Quit Smoking</span>
            <span class="tms-modal-tag">Over 4 in 5* Response</span>
          </div>

          <div class="tms-modal-actions">
            <a href="deep-tms.php" class="btn btn-emerald">Explore Deep TMS™ &rarr;</a>
            <a href="contact.php?dept=Deep+TMS" class="btn btn-outline-emerald">Book Assessment</a>
          </div>

          <p class="tms-modal-footnote">
            Psychiatric consultation required; not suitable for patients with metal implants in/around the head.
          </p>
        </div>
      </div>
    </div>
  </div>
  <?php endif; ?>

  <script src="js/main.js?v=<?php echo filemtime(__DIR__ . '/../js/main.js'); ?>"></script>
</body>
</html>
