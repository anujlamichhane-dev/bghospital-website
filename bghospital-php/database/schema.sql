-- ============================================================================
-- BG Hospital & Research Centre Pvt. Ltd. - Database Schema
-- Database Name: bghospital_db
-- ============================================================================

CREATE DATABASE IF NOT EXISTS `bghospital_db` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `bghospital_db`;

-- 1. Admins Table
CREATE TABLE IF NOT EXISTS `admins` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `username` VARCHAR(60) NOT NULL UNIQUE,
  `password_hash` VARCHAR(255) NOT NULL,
  `full_name` VARCHAR(120) NOT NULL,
  `email` VARCHAR(120) NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Default Admin Account: username: admin | password: admin123
INSERT INTO `admins` (`username`, `password_hash`, `full_name`, `email`)
VALUES ('admin', '$2y$10$WBH8nQlD/wgaEgYBSLvciOkg0HKZnyJwvsACVr6vICjomP0F4je8O', 'BG Hospital Administrator', 'bghospital2069@gmail.com')
ON DUPLICATE KEY UPDATE `id` = `id`;

-- 2. Hospital Settings / Info Table
CREATE TABLE IF NOT EXISTS `hospital_info` (
  `id` INT PRIMARY KEY,
  `name` VARCHAR(180) NOT NULL,
  `nepali_name` VARCHAR(180) NOT NULL,
  `tagline` VARCHAR(255) NOT NULL,
  `motto` VARCHAR(60) NOT NULL,
  `emergency_phone` VARCHAR(50) NOT NULL,
  `reception_phone` VARCHAR(50) NOT NULL,
  `ambulance_phone` VARCHAR(50) NOT NULL,
  `toll_free_phone` VARCHAR(50) NOT NULL,
  `fax` VARCHAR(50) NOT NULL,
  `email` VARCHAR(120) NOT NULL,
  `website` VARCHAR(120) NOT NULL,
  `address` VARCHAR(255) NOT NULL,
  `visiting_hours` TEXT NOT NULL,
  `consultant_rounds` VARCHAR(255) NOT NULL,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `hospital_info` (`id`, `name`, `nepali_name`, `tagline`, `motto`, `emergency_phone`, `reception_phone`, `ambulance_phone`, `toll_free_phone`, `fax`, `email`, `website`, `address`, `visiting_hours`, `consultant_rounds`)
VALUES (
  1,
  'BG Hospital & Research Centre Pvt. Ltd.',
  'बि.जि. हस्पिटल एण्ड रिसर्च सेन्टर प्रा.लि.',
  'Pioneer Neuropsychiatric, Geriatric & Rehabilitation Hospital in Western Nepal',
  'we care ...',
  '+977-61-538975',
  '+977-61-526016',
  '+977-61-538975',
  '1660 6152 111',
  '+977-61-538976',
  'bghospital2069@gmail.com',
  'www.bghospital.com',
  'Matepani, BG Chowk, Pokhara-12, Kaski, Nepal',
  'Morning: 7:00 AM – 9:00 AM | Afternoon: 12:00 PM – 2:00 PM | Evening: 5:00 PM – 7:00 PM (Max 2 visitors per bed)',
  'Morning: 7:00 AM – 8:00 AM | Evening: 7:00 PM – 8:00 PM'
) ON DUPLICATE KEY UPDATE `name` = VALUES(`name`);

-- 3. Slider Images Table
CREATE TABLE IF NOT EXISTS `slider_images` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `title` VARCHAR(255) NOT NULL,
  `caption` TEXT NOT NULL,
  `badge_text` VARCHAR(100) DEFAULT 'BG Hospital Pokhara',
  `image_url` VARCHAR(255) DEFAULT '',
  `cta_label` VARCHAR(100) DEFAULT 'Explore Departments',
  `cta_link` VARCHAR(255) DEFAULT 'services.php',
  `display_order` INT DEFAULT 1,
  `is_active` TINYINT(1) DEFAULT 1,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `slider_images` (`id`, `title`, `caption`, `badge_text`, `image_url`, `cta_label`, `cta_link`, `display_order`, `is_active`)
VALUES
(1, 'Nepal’s 1st & Only FDA-Cleared Deep TMS™ Center', 'Patented BrainsWay H-Coil therapy (H1, H7 & H4) for Depression, Anxious Depression, OCD & Smoking Cessation. Awake, zero anesthesia, and over 4 in 5* depression response.', 'Exclusive Innovation • BrainsWay Deep TMS™', 'assets/images/deep-tms-machine.jpg', 'Explore Deep TMS™', 'deep-tms.php', 1, 1),
(2, 'Welcome to BG Hospital & Research Centre', 'Western Nepal’s pioneer Neuropsychiatric, Geriatric, Rehabilitation & 24/7 Emergency Care Hospital at Matepani, Pokhara-12.', 'Estd. 2069 B.S. • Pokhara-12, Nepal', 'assets/images/entrance-photo.jpg', 'Discover Our Hospital', '#overview', 2, 1),
(3, 'A Compassionate \"Home Away from Home\"', '15-bed inpatient rehabilitation, High Care Units (HCU), Elderly Day Care & Stay, Drug & Alcohol Detoxification, Yoga, and Vocational Therapies.', 'Holistic Continuum of Care', 'assets/images/entrance-photo.jpg', 'View Rehabilitation Care', 'services.php', 3, 1),
(4, '24/7 Emergency, Video EEG & Multi-Specialty Care', 'Round-the-clock Emergency & Ambulance support, Nityan Pharmacy, 24-hour Video EEG Epilepsy Clinic, Digital X-Ray, USG, and Laboratory Services.', 'Specialty Clinics & Diagnostics', 'assets/images/entrance-photo.jpg', 'Location & Emergency', 'contact.php', 4, 1)
ON DUPLICATE KEY UPDATE `id` = `id`;

-- 4. Doctors Roster Table
CREATE TABLE IF NOT EXISTS `doctors` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(180) NOT NULL,
  `specialty` VARCHAR(120) NOT NULL,
  `department` VARCHAR(120) NOT NULL,
  `qualification` VARCHAR(255) NOT NULL,
  `opd_timings` VARCHAR(255) NOT NULL,
  `display_order` INT DEFAULT 1,
  `is_active` TINYINT(1) DEFAULT 1,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `doctors` (`id`, `name`, `specialty`, `department`, `qualification`, `opd_timings`, `display_order`, `is_active`) VALUES
(1, 'Prof. Dr. Nirmal Lamichhane', 'Neuropsychiatrist', 'Neuropsychiatry', 'MD (Psychiatry) · Senior Consultant Neuropsychiatrist', 'OPD & Morning/Evening Rounds (7:00–8:00 AM / 7:00–8:00 PM)', 1, 1),
(2, 'Prof. Dr. Dev Kumar Thapa', 'Neuropsychiatrist', 'Neuropsychiatry', 'MD (Psychiatry) · Consultant Neuropsychiatrist', 'OPD & Consultant Rounds', 2, 1),
(3, 'Dr. Rajan Sharma', 'Neuropsychiatrist', 'Neuropsychiatry', 'MD (Psychiatry) · Consultant Neuropsychiatrist', 'Daily OPD (9:00 AM – 4:00 PM)', 3, 1),
(4, 'Dr. Pujan Sharma Lamichhane', 'MD / Radiologist', 'Radiology & Imaging', 'MD (Radiodiagnosis) · Consultant Radiologist', 'Radiology & USG Hours (9:00 AM – 4:00 PM)', 4, 1),
(5, 'Dr. M. K. Prasai', 'Senior Physician', 'General Medicine', 'MD (Internal Medicine) · Senior Consultant Physician', 'OPD / On-Call Consultation', 5, 1),
(6, 'Dr. Krishna Bahadur Thapa', 'Physician', 'General Medicine', 'MD (Internal Medicine) · Consultant Physician', 'OPD / On-Call Consultation', 6, 1),
(7, 'Dr. Kamal Kumal', 'Physician', 'General Medicine', 'MD (Internal Medicine) · Consultant Physician', 'OPD / On-Call Consultation', 7, 1),
(8, 'Dr. C. B. Pun', 'Physician', 'General Medicine', 'MD (Internal Medicine) · Consultant Physician', 'OPD / On-Call Consultation', 8, 1),
(9, 'Dr. Ramesh Acharaya', 'Physician', 'General Medicine', 'MD (Internal Medicine) · Consultant Physician', 'OPD / On-Call Consultation', 9, 1),
(10, 'Dr. Anu Sherchan', 'Gynecologist', 'Gynecology & Obstetrics', 'MD (Obs & Gynae) · Consultant Gynecologist', 'OPD / On-Call Consultation', 10, 1),
(11, 'Dr. Rubina Tamrakar', 'Gynecologist', 'Gynecology & Obstetrics', 'MD (Obs & Gynae) · Consultant Gynecologist', 'OPD / On-Call Consultation', 11, 1),
(12, 'Dr. Nabaraj Subedi', 'Pediatrician', 'Pediatrics', 'MD (Pediatrics) · Consultant Pediatrician', 'OPD / On-Call Consultation', 12, 1),
(13, 'Dr. Govind Gurung', 'Ophthalmologist', 'Ophthalmology', 'MD (Ophthalmology) · Consultant Ophthalmologist', 'On-Call Consultation', 13, 1),
(14, 'Dr. Saraswoti Neupane', 'Dermatologist', 'Dermatology', 'MD (Dermatology) · Consultant Dermatologist', 'On-Call Consultation', 14, 1),
(15, 'Dr. Niraj KC', 'ENT Surgeon', 'ENT', 'MS (ENT) · Consultant ENT Surgeon', 'On-Call Consultation', 15, 1),
(16, 'Dr. Apar Lamichhane', 'Surgeon', 'Surgery', 'MS (General Surgery) · Consultant Surgeon', 'On-Call Consultation', 16, 1),
(17, 'Dr. Bikal Lamichhane', 'Medical Officer', 'Emergency & Inpatient', 'MBBS · Duty Medical Officer', '24/7 Emergency & Ward Coverage', 17, 1),
(18, 'Dr. Ashim Subedi', 'Medical Officer', 'Emergency & Inpatient', 'MBBS · Duty Medical Officer', '24/7 Emergency & Ward Coverage', 18, 1)
ON DUPLICATE KEY UPDATE `name` = VALUES(`name`);

-- 5. Contact Inquiries Table
CREATE TABLE IF NOT EXISTS `contact_inquiries` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(120) NOT NULL,
  `phone` VARCHAR(40) NOT NULL,
  `email` VARCHAR(120) DEFAULT '',
  `department` VARCHAR(100) NOT NULL,
  `message` TEXT NOT NULL,
  `status` ENUM('new', 'read', 'archived') DEFAULT 'new',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 6. Volunteer Applications Table
CREATE TABLE IF NOT EXISTS `volunteer_applications` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(120) NOT NULL,
  `phone` VARCHAR(40) NOT NULL,
  `email` VARCHAR(120) NOT NULL,
  `area` VARCHAR(120) NOT NULL,
  `experience` TEXT,
  `status` ENUM('new', 'reviewed') DEFAULT 'new',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

