<?php
require_once __DIR__ . '/db.php';
require_once __DIR__ . '/icons.php';
$h_info = get_hospital_info();

if (!isset($active_page)) {
    $active_page = 'home';
}
if (!isset($page_title)) {
    $page_title = 'BG Hospital & Research Centre Pvt. Ltd. | Pokhara, Nepal';
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title><?php echo htmlspecialchars($page_title); ?></title>
  <meta name="description" content="BG Hospital & Research Centre - Nepal's 1st & Only Deep TMS Center, Neuropsychiatric, Geriatric & Rehabilitation Hospital in Matepani, Pokhara-12.">
  <link rel="stylesheet" href="css/style.css?v=<?php echo filemtime(__DIR__ . '/../css/style.css'); ?>">
</head>
<body>

  <!-- Minimal Emergency Utility Bar -->
  <aside class="top-emergency-bar" aria-label="Emergency contacts">
    <div class="container">
      <div class="emergency-left">
        <span class="emergency-live-label"><span class="emergency-dot-live"></span>24/7 Care</span>
        <span class="emergency-hotline-item">Emergency: <a href="tel:<?php echo preg_replace('/[^0-9+]/', '', $h_info['emergency_phone']); ?>"><?php echo htmlspecialchars($h_info['emergency_phone']); ?></a></span>
        <span class="emergency-ambulance-item">Ambulance: <a href="tel:<?php echo preg_replace('/[^0-9+]/', '', $h_info['ambulance_phone']); ?>"><?php echo htmlspecialchars($h_info['ambulance_phone']); ?></a></span>
      </div>
      <div class="emergency-right">
        <span>Reception: <a href="tel:<?php echo preg_replace('/[^0-9+]/', '', $h_info['reception_phone']); ?>"><?php echo htmlspecialchars($h_info['reception_phone']); ?></a></span>
        <span><?php echo htmlspecialchars($h_info['address']); ?></span>
      </div>
    </div>
  </aside>

  <!-- Clean Single-Row Header -->
  <header class="main-header">
    <div class="header-container">
      <a href="index.php" class="brand-wrapper" title="BG Hospital Home">
        <img src="assets/images/logo.jpeg" alt="BG Hospital Logo" class="brand-logo-img" onerror="this.style.display='none'; document.getElementById('fallbackSymbol').style.display='flex';">
        <div class="brand-symbol" id="fallbackSymbol" style="display: none;">BG</div>
        <div class="brand-text">
          <h1>BG Hospital</h1>
          <span class="brand-subline">Research Centre &bull; Pokhara-12</span>
        </div>
      </a>

      <button class="menu-toggle-btn" id="menuToggle" aria-label="Toggle Navigation Menu" aria-expanded="false">
        &#9776;
      </button>

      <nav class="main-nav" id="mainNav">
        <ul class="nav-links">
          <li><a href="index.php" class="nav-link <?php echo ($active_page === 'home') ? 'active' : ''; ?>">Home</a></li>
          <li><a href="deep-tms.php" class="nav-link nav-link-tms <?php echo ($active_page === 'deep-tms') ? 'active' : ''; ?>">Deep TMS™</a></li>
          <li><a href="services.php" class="nav-link <?php echo ($active_page === 'services') ? 'active' : ''; ?>">Services</a></li>
          <li><a href="doctors.php" class="nav-link <?php echo ($active_page === 'doctors') ? 'active' : ''; ?>">Doctors</a></li>
          <li><a href="inpatient.php" class="nav-link <?php echo ($active_page === 'inpatient') ? 'active' : ''; ?>">Inpatient</a></li>
          <li><a href="about.php" class="nav-link <?php echo ($active_page === 'about') ? 'active' : ''; ?>">About</a></li>
          <li><a href="help.php" class="nav-link <?php echo ($active_page === 'help') ? 'active' : ''; ?>">Community</a></li>
          <li><a href="contact.php" class="nav-link <?php echo ($active_page === 'contact') ? 'active' : ''; ?>">Contact</a></li>
          <li>
            <a href="tel:<?php echo preg_replace('/[^0-9+]/', '', $h_info['emergency_phone']); ?>" class="nav-emergency-btn">
              <?php echo bgh_icon('phone-call', 14); ?> Emergency
            </a>
          </li>
        </ul>
      </nav>
    </div>
  </header>
