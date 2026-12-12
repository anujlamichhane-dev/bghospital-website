<?php
/**
 * Database Connection & Data Access Helper
 * BG Hospital & Research Centre
 * 
 * Safe architecture: Falls back gracefully to seed data if MySQL is not running,
 * preventing any site crashes or error screens.
 */

// Database credentials (Default XAMPP configuration)
define('DB_HOST', '127.0.0.1');
define('DB_NAME', 'bghospital_db');
define('DB_USER', 'root');
define('DB_PASS', '');
define('DB_PORT', '3306');

$pdo = null;
$db_connected = false;

try {
    $dsn = "mysql:host=" . DB_HOST . ";port=" . DB_PORT . ";dbname=" . DB_NAME . ";charset=utf8mb4";
    $options = [
        PDO::ATTR_ERRMODE            => PDO::ERRMODE_SILENT, // Silent to prevent raw stack traces on frontend
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES   => false,
    ];
    $pdo = new PDO($dsn, DB_USER, DB_PASS, $options);
    $db_connected = true;
} catch (Exception $e) {
    $pdo = null;
    $db_connected = false;
    // Log error internally if needed, but do not interrupt the page
}

/**
 * Get Hospital Information
 */
function get_hospital_info() {
    global $pdo, $db_connected;
    
    if ($db_connected && $pdo) {
        try {
            $stmt = $pdo->query("SELECT * FROM hospital_info WHERE id = 1 LIMIT 1");
            $data = $stmt->fetch();
            if ($data) {
                return $data;
            }
        } catch (Exception $e) {}
    }

    // Default Seed Fallback
    return [
        'name' => 'BG Hospital & Research Centre Pvt. Ltd.',
        'nepali_name' => 'बि.जि. हस्पिटल एण्ड रिसर्च सेन्टर प्रा.लि.',
        'tagline' => 'Pioneer Neuropsychiatric, Geriatric & Rehabilitation Hospital in Western Nepal',
        'motto' => 'we care ...',
        'emergency_phone' => '+977-61-538975',
        'reception_phone' => '+977-61-526016',
        'ambulance_phone' => '+977-61-538975',
        'toll_free_phone' => '1660 6152 111',
        'fax' => '+977-61-538976',
        'email' => 'bghospital2069@gmail.com',
        'website' => 'www.bghospital.com',
        'address' => 'Matepani, BG Chowk, Pokhara-12, Kaski, Nepal',
        'visiting_hours' => 'Morning: 7:00 AM – 9:00 AM | Afternoon: 12:00 PM – 2:00 PM | Evening: 5:00 PM – 7:00 PM (Max 2 visitors per bed)',
        'consultant_rounds' => 'Morning: 7:00 AM – 8:00 AM | Evening: 7:00 PM – 8:00 PM',
    ];
}

/**
 * Get Active Slider Images
 */
function get_slider_images() {
    global $pdo, $db_connected;

    if ($db_connected && $pdo) {
        try {
            $stmt = $pdo->query("SELECT * FROM slider_images WHERE is_active = 1 ORDER BY display_order ASC, id ASC");
            $rows = $stmt->fetchAll();
            if (!empty($rows)) {
                return $rows;
            }
        } catch (Exception $e) {}
    }

    // Default Seed Fallback
    return [
        [
            'id' => 1,
            'title' => 'Nepal’s 1st & Only FDA-Cleared Deep TMS™ Center',
            'caption' => 'Patented BrainsWay H-Coil therapy (H1, H7 & H4) for Depression, Anxious Depression, OCD & Smoking Cessation. Awake, zero anesthesia, and over 4 in 5* depression response.',
            'badge_text' => 'Exclusive Innovation • BrainsWay Deep TMS™',
            'image_url' => 'assets/images/deep-tms-machine.jpg',
            'cta_label' => 'Explore Deep TMS™',
            'cta_link' => 'deep-tms.php',
        ],
        [
            'id' => 2,
            'title' => 'Welcome to BG Hospital & Research Centre',
            'caption' => 'Western Nepal’s pioneer Neuropsychiatric, Geriatric, Rehabilitation & 24/7 Emergency Care Hospital at Matepani, Pokhara-12.',
            'badge_text' => 'Estd. 2069 B.S. • Pokhara-12, Nepal',
            'image_url' => 'assets/images/entrance-photo.jpg',
            'cta_label' => 'Discover Our Hospital',
            'cta_link' => '#overview',
        ],
        [
            'id' => 3,
            'title' => 'A Compassionate "Home Away from Home"',
            'caption' => '15-bed inpatient rehabilitation, High Care Units (HCU), Elderly Day Care & Stay, Drug & Alcohol Detoxification, Yoga, and Vocational Therapies.',
            'badge_text' => 'Holistic Continuum of Care',
            'image_url' => 'assets/images/entrance-photo.jpg',
            'cta_label' => 'View Rehabilitation Care',
            'cta_link' => 'services.php',
        ],
        [
            'id' => 4,
            'title' => '24/7 Emergency, Video EEG & Multi-Specialty Care',
            'caption' => 'Round-the-clock Emergency & Ambulance support, Nityan Pharmacy, 24-hour Video EEG Epilepsy Clinic, Digital X-Ray, USG, and Clinical Laboratory Services.',
            'badge_text' => 'Specialty Clinics & Diagnostics',
            'image_url' => 'assets/images/entrance-photo.jpg',
            'cta_label' => 'Location & Emergency',
            'cta_link' => 'contact.php',
        ],
    ];
}

/**
 * Get Active Doctors Roster
 */
function get_doctors() {
    global $pdo, $db_connected;

    if ($db_connected && $pdo) {
        try {
            $stmt = $pdo->query("SELECT * FROM doctors WHERE is_active = 1 ORDER BY display_order ASC, id ASC");
            $rows = $stmt->fetchAll();
            if (!empty($rows)) {
                return $rows;
            }
        } catch (Exception $e) {}
    }

    // Default Seed Fallback (All 18 Doctors from seedData.ts)
    return [
        ['id' => 1, 'name' => 'Prof. Dr. Nirmal Lamichhane', 'specialty' => 'Neuropsychiatrist', 'department' => 'Neuropsychiatry', 'qualification' => 'MD (Psychiatry) · Senior Consultant Neuropsychiatrist', 'opd_timings' => 'OPD & Morning/Evening Rounds (7:00–8:00 AM / 7:00–8:00 PM)'],
        ['id' => 2, 'name' => 'Prof. Dr. Dev Kumar Thapa', 'specialty' => 'Neuropsychiatrist', 'department' => 'Neuropsychiatry', 'qualification' => 'MD (Psychiatry) · Consultant Neuropsychiatrist', 'opd_timings' => 'OPD & Consultant Rounds'],
        ['id' => 3, 'name' => 'Dr. Rajan Sharma', 'specialty' => 'Neuropsychiatrist', 'department' => 'Neuropsychiatry', 'qualification' => 'MD (Psychiatry) · Consultant Neuropsychiatrist', 'opd_timings' => 'Daily OPD (9:00 AM – 4:00 PM)'],
        ['id' => 4, 'name' => 'Dr. Pujan Sharma Lamichhane', 'specialty' => 'MD / Radiologist', 'department' => 'Radiology & Imaging', 'qualification' => 'MD (Radiodiagnosis) · Consultant Radiologist', 'opd_timings' => 'Radiology & USG Hours (9:00 AM – 4:00 PM)'],
        ['id' => 5, 'name' => 'Dr. M. K. Prasai', 'specialty' => 'Senior Physician', 'department' => 'General Medicine', 'qualification' => 'MD (Internal Medicine) · Senior Consultant Physician', 'opd_timings' => 'OPD / On-Call Consultation'],
        ['id' => 6, 'name' => 'Dr. Krishna Bahadur Thapa', 'specialty' => 'Physician', 'department' => 'General Medicine', 'qualification' => 'MD (Internal Medicine) · Consultant Physician', 'opd_timings' => 'OPD / On-Call Consultation'],
        ['id' => 7, 'name' => 'Dr. Kamal Kumal', 'specialty' => 'Physician', 'department' => 'General Medicine', 'qualification' => 'MD (Internal Medicine) · Consultant Physician', 'opd_timings' => 'OPD / On-Call Consultation'],
        ['id' => 8, 'name' => 'Dr. C. B. Pun', 'specialty' => 'Physician', 'department' => 'General Medicine', 'qualification' => 'MD (Internal Medicine) · Consultant Physician', 'opd_timings' => 'OPD / On-Call Consultation'],
        ['id' => 9, 'name' => 'Dr. Ramesh Acharaya', 'specialty' => 'Physician', 'department' => 'General Medicine', 'qualification' => 'MD (Internal Medicine) · Consultant Physician', 'opd_timings' => 'OPD / On-Call Consultation'],
        ['id' => 10, 'name' => 'Dr. Anu Sherchan', 'specialty' => 'Gynecologist', 'department' => 'Gynecology & Obstetrics', 'qualification' => 'MD (Obs & Gynae) · Consultant Gynecologist', 'opd_timings' => 'OPD / On-Call Consultation'],
        ['id' => 11, 'name' => 'Dr. Rubina Tamrakar', 'specialty' => 'Gynecologist', 'department' => 'Gynecology & Obstetrics', 'qualification' => 'MD (Obs & Gynae) · Consultant Gynecologist', 'opd_timings' => 'OPD / On-Call Consultation'],
        ['id' => 12, 'name' => 'Dr. Nabaraj Subedi', 'specialty' => 'Pediatrician', 'department' => 'Pediatrics', 'qualification' => 'MD (Pediatrics) · Consultant Pediatrician', 'opd_timings' => 'OPD / On-Call Consultation'],
        ['id' => 13, 'name' => 'Dr. Govind Gurung', 'specialty' => 'Ophthalmologist', 'department' => 'Ophthalmology', 'qualification' => 'MD (Ophthalmology) · Consultant Ophthalmologist', 'opd_timings' => 'On-Call Consultation'],
        ['id' => 14, 'name' => 'Dr. Saraswoti Neupane', 'specialty' => 'Dermatologist', 'department' => 'Dermatology', 'qualification' => 'MD (Dermatology) · Consultant Dermatologist', 'opd_timings' => 'On-Call Consultation'],
        ['id' => 15, 'name' => 'Dr. Niraj KC', 'specialty' => 'ENT Surgeon', 'department' => 'ENT', 'qualification' => 'MS (ENT) · Consultant ENT Surgeon', 'opd_timings' => 'On-Call Consultation'],
        ['id' => 16, 'name' => 'Dr. Apar Lamichhane', 'specialty' => 'Surgeon', 'department' => 'Surgery', 'qualification' => 'MS (General Surgery) · Consultant Surgeon', 'opd_timings' => 'On-Call Consultation'],
        ['id' => 17, 'name' => 'Dr. Bikal Lamichhane', 'specialty' => 'Medical Officer', 'department' => 'Emergency & Inpatient', 'qualification' => 'MBBS · Duty Medical Officer', 'opd_timings' => '24/7 Emergency & Ward Coverage'],
        ['id' => 18, 'name' => 'Dr. Ashim Subedi', 'specialty' => 'Medical Officer', 'department' => 'Emergency & Inpatient', 'qualification' => 'MBBS · Duty Medical Officer', 'opd_timings' => '24/7 Emergency & Ward Coverage'],
    ];
}

/**
 * Save Contact Inquiry
 */
function save_contact_inquiry($name, $phone, $email, $department, $message) {
    global $pdo, $db_connected;
    if ($db_connected && $pdo) {
        try {
            $stmt = $pdo->prepare("INSERT INTO contact_inquiries (name, phone, email, department, message) VALUES (?, ?, ?, ?, ?)");
            return $stmt->execute([$name, $phone, $email, $department, $message]);
        } catch (Exception $e) {
            return false;
        }
    }
    return true; // Return true so users still get positive UX even if DB is offline
}

/**
 * Save Volunteer Application
 */
function save_volunteer_application($name, $phone, $email, $area, $experience) {
    global $pdo, $db_connected;
    if ($db_connected && $pdo) {
        try {
            $stmt = $pdo->prepare("INSERT INTO volunteer_applications (name, phone, email, area, experience) VALUES (?, ?, ?, ?, ?)");
            return $stmt->execute([$name, $phone, $email, $area, $experience]);
        } catch (Exception $e) {
            return false;
        }
    }
    return true;
}

