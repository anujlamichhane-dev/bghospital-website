/**
 * BG Hospital & Research Centre
 * Vanilla JavaScript (main.js)
 * Features: Mobile Nav Toggle, Hero Slider, Category Filters & Doctor Search
 */

document.addEventListener('DOMContentLoaded', function () {
  // =========================================================================
  // 1. Mobile Navigation Toggle
  // =========================================================================
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');

  if (menuToggle && mainNav) {
    function toggleNav() {
      const isOpen = mainNav.classList.toggle('nav-open');
      menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      menuToggle.innerHTML = isOpen ? '&times;' : '&#9776;';
    }

    function closeNav() {
      if (mainNav.classList.contains('nav-open')) {
        mainNav.classList.remove('nav-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.innerHTML = '&#9776;';
      }
    }

    menuToggle.addEventListener('click', function (e) {
      e.stopPropagation();
      toggleNav();
    });

    // Close menu when a link is clicked on mobile
    const navLinks = mainNav.querySelectorAll('a');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth <= 1080) {
          closeNav();
        }
      });
    });

    // Close menu when tapping outside
    document.addEventListener('click', function (e) {
      if (window.innerWidth <= 1080 && !mainNav.contains(e.target) && !menuToggle.contains(e.target)) {
        closeNav();
      }
    });
  }

  // =========================================================================
  // 2. Homepage Hero Slider
  // =========================================================================
  const slides = document.querySelectorAll('.slide-item');
  const dots = document.querySelectorAll('.dot-btn');
  const prevBtn = document.querySelector('.slider-prev');
  const nextBtn = document.querySelector('.slider-next');

  if (slides.length > 0) {
    let currentSlide = 0;
    let sliderTimer = null;

    function showSlide(index) {
      slides.forEach((slide, i) => {
        slide.classList.toggle('active-slide', i === index);
      });
      dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
      });
      currentSlide = index;
    }

    function nextSlide() {
      const next = (currentSlide + 1) % slides.length;
      showSlide(next);
    }

    function prevSlide() {
      const prev = (currentSlide - 1 + slides.length) % slides.length;
      showSlide(prev);
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        nextSlide();
        resetTimer();
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        prevSlide();
        resetTimer();
      });
    }

    dots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        showSlide(index);
        resetTimer();
      });
    });

    function startTimer() {
      sliderTimer = setInterval(nextSlide, 5000);
    }

    function resetTimer() {
      if (sliderTimer) clearInterval(sliderTimer);
      startTimer();
    }

    startTimer();
  }

  // =========================================================================
  // 3. Services Category Filter Tabs (services.php)
  // =========================================================================
  const serviceFilterButtons = document.querySelectorAll('.service-filter-btn');
  const serviceCards = document.querySelectorAll('.service-card');

  if (serviceFilterButtons.length > 0 && serviceCards.length > 0) {
    serviceFilterButtons.forEach(button => {
      button.addEventListener('click', function () {
        // Update active class on buttons
        serviceFilterButtons.forEach(btn => btn.classList.remove('active'));
        this.classList.add('active');

        const selectedCategory = this.getAttribute('data-category');

        serviceCards.forEach(card => {
          const cardCategory = card.getAttribute('data-category');
          if (selectedCategory === 'all' || cardCategory === selectedCategory) {
            card.style.display = 'flex';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // =========================================================================
  // 4. Doctor Search & Department Filter (doctors.php)
  // =========================================================================
  const doctorSearchInput = document.getElementById('doctorSearchInput');
  const departmentSelect = document.getElementById('departmentSelect');
  const doctorCards = document.querySelectorAll('.doctor-card');

  if (doctorCards.length > 0 && (doctorSearchInput || departmentSelect)) {
    function filterDoctors() {
      const searchQuery = (doctorSearchInput ? doctorSearchInput.value : '').toLowerCase().trim();
      const selectedDept = (departmentSelect ? departmentSelect.value : 'all');

      let visibleCount = 0;

      doctorCards.forEach(card => {
        const name = (card.getAttribute('data-name') || '').toLowerCase();
        const specialty = (card.getAttribute('data-specialty') || '').toLowerCase();
        const dept = card.getAttribute('data-department') || '';

        const matchesSearch = !searchQuery || name.includes(searchQuery) || specialty.includes(searchQuery);
        const matchesDept = selectedDept === 'all' || dept === selectedDept;

        if (matchesSearch && matchesDept) {
          card.style.display = 'flex';
          visibleCount++;
        } else {
          card.style.display = 'none';
        }
      });

      const noResultsBox = document.getElementById('noDoctorsFound');
      if (noResultsBox) {
        noResultsBox.style.display = visibleCount === 0 ? 'block' : 'none';
      }
    }

    if (doctorSearchInput) {
      doctorSearchInput.addEventListener('input', filterDoctors);
    }

    if (departmentSelect) {
      departmentSelect.addEventListener('change', filterDoctors);
    }
  }

  // =========================================================================
  // 5. Deep TMS Promotional Startup Popup Banner
  // =========================================================================
  const tmsModal = document.getElementById('tmsPromoModal');
  const tmsModalClose = document.getElementById('tmsModalClose');

  if (tmsModal) {
    const STORAGE_KEY = 'bgh_deep_tms_popup_seen';

    function openTmsModal() {
      tmsModal.classList.add('is-visible');
      tmsModal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('tms-modal-open');
    }

    function closeTmsModal() {
      tmsModal.classList.remove('is-visible');
      tmsModal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('tms-modal-open');
      try {
        sessionStorage.setItem(STORAGE_KEY, '1');
      } catch (err) {}
    }

    // Show automatically shortly after landing on the site once per session
    let alreadySeen = false;
    try {
      alreadySeen = sessionStorage.getItem(STORAGE_KEY) === '1';
    } catch (err) {}

    if (!alreadySeen) {
      setTimeout(openTmsModal, 450);
    }

    if (tmsModalClose) {
      tmsModalClose.addEventListener('click', closeTmsModal);
    }

    // Close on backdrop click
    tmsModal.addEventListener('click', function (e) {
      if (e.target === tmsModal) {
        closeTmsModal();
      }
    });

    // Close and mark seen when CTA buttons inside modal are clicked
    tmsModal.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        try {
          sessionStorage.setItem(STORAGE_KEY, '1');
        } catch (err) {}
      });
    });

    // Close on Escape key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && tmsModal.classList.contains('is-visible')) {
        closeTmsModal();
      }
    });
  }
});

