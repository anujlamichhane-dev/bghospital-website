-- ============================================================================
-- BG Hospital & Research Centre Pvt. Ltd. (BGHRC)
-- Complete SQLite Database Schema & Seed Data
-- Location: Matepani, BG Chowk, Pokhara-12, Kaski, Nepal
-- Estd.: 2069 B.S. (2013 A.D.) | Reg. No.: 110137/069/070 | PAN: 601101438
-- ============================================================================

PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS hospital_info (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  name TEXT NOT NULL,
  nepali_name TEXT NOT NULL DEFAULT '',
  tagline TEXT NOT NULL,
  motto TEXT NOT NULL DEFAULT 'we care ...',
  about_text TEXT NOT NULL,
  mission_text TEXT NOT NULL,
  vision_text TEXT NOT NULL,
  emergency_phone TEXT NOT NULL,
  reception_phone TEXT NOT NULL,
  ambulance_phone TEXT NOT NULL,
  toll_free_phone TEXT NOT NULL DEFAULT '',
  fax TEXT NOT NULL DEFAULT '',
  email TEXT NOT NULL,
  website TEXT NOT NULL DEFAULT '',
  address TEXT NOT NULL,
  estd_year TEXT NOT NULL DEFAULT '',
  beds_count TEXT NOT NULL DEFAULT '',
  visiting_hours TEXT NOT NULL DEFAULT '',
  consultant_rounds TEXT NOT NULL DEFAULT '',
  charity_note TEXT NOT NULL DEFAULT '',
  reg_info TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS slider_images (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  image_url TEXT NOT NULL,
  title TEXT NOT NULL,
  caption TEXT NOT NULL DEFAULT '',
  cta_label TEXT NOT NULL DEFAULT 'Learn More',
  display_order INTEGER NOT NULL DEFAULT 1,
  is_active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS services (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  short_description TEXT NOT NULL,
  icon_name TEXT NOT NULL DEFAULT 'Stethoscope',
  is_featured INTEGER NOT NULL DEFAULT 0,
  display_order INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS doctors (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  specialty TEXT NOT NULL,
  department TEXT NOT NULL,
  qualification TEXT NOT NULL,
  opd_timings TEXT NOT NULL,
  display_order INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS media_files (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  file_type TEXT NOT NULL,
  file_path TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL DEFAULT 'Document',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS inquiries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL DEFAULT '',
  subject TEXT NOT NULL DEFAULT 'General Inquiry',
  message TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Seed hospital_info
INSERT OR REPLACE INTO hospital_info (
  id, name, nepali_name, tagline, motto, about_text, mission_text, vision_text,
  emergency_phone, reception_phone, ambulance_phone, toll_free_phone, fax,
  email, website, address, estd_year, beds_count, visiting_hours,
  consultant_rounds, charity_note, reg_info
) VALUES (
  1,
  'BG Hospital & Research Centre Pvt. Ltd.',
  'बि.जि. हस्पिटल एण्ड रिसर्च सेन्टर प्रा.लि.',
  'Pioneer Neuropsychiatric, Geriatric & Rehabilitation Hospital in Western Nepal',
  'we care ...',
  'Established in 2013 A.D. (2069 B.S.), BG Hospital and Research Centre Pvt. Ltd. (BGHRC) stands as the first dedicated psychiatric and neuro-rehabilitation hospital in Western Nepal. Providing both outpatient (OPD) and 15-bed individualized inpatient care, our multidisciplinary team delivers a "Home away from Home" continuum of care—from acute High Care Unit stabilization and detoxification to holistic psychological, yoga, and vocational rehabilitation.',
  'To create a milestone in mental health, geriatric, and multi-specialty healthcare in Western Nepal by delivering individualized, compassionate, and evidence-based treatment that breaks stigma and restores patient dignity.',
  'To ensure every patient receives the right treatment at the right time in a safe, homely, and confidential environment supported by qualified specialists, dedicated nursing care, and family involvement.',
  '+977-61-538975',
  '+977-61-526016',
  '+977-61-538975',
  '1660 6152 111',
  '+977-61-538976',
  'bghospital2069@gmail.com',
  'www.bghospital.com',
  'Matepani, BG Chowk, Pokhara-12, Kaski, Nepal',
  '2069 B.S. (2013 A.D.)',
  '15 Inpatient Beds + High Care Units (HCU)',
  'Morning: 7:00 AM – 9:00 AM | Afternoon: 12:00 PM – 2:00 PM | Evening: 5:00 PM – 7:00 PM (Max 2 visitors per bed)',
  'Morning: 7:00 AM – 8:00 AM | Evening: 7:00 PM – 8:00 PM',
  'Each year, BG Hospital touches the lives of around 1,000 individuals facing mental illness through clinical care and our Social Sector Unit, supported by volunteers, donors, and charity treatment facilities for patients who cannot afford their stay.',
  'Reg. No.: 110137/069/070 | PAN No.: 601101438'
);

-- Seed slider_images
INSERT INTO slider_images (image_url, title, caption, cta_label, display_order, is_active) VALUES
('/assets/slides/slide-entrance.svg', 'Welcome to BG Hospital & Research Centre', 'Western Nepal’s pioneer Neuropsychiatric, Geriatric, Rehabilitation & 24/7 Emergency Care Hospital at Matepani, Pokhara-12.', 'Explore Departments', 1, 1),
('/assets/slides/slide-neuro-rehab.svg', 'A Compassionate "Home Away from Home"', '15-bed inpatient rehabilitation, High Care Units (HCU), Elderly Day Care & Stay, Drug & Alcohol Detoxification, Yoga, and Vocational Therapies.', 'Meet Our Specialists', 2, 1),
('/assets/slides/slide-emergency-care.svg', '24/7 Emergency, Video EEG & Multi-Specialty Care', 'Round-the-clock Emergency & Ambulance support, Nityan Pharmacy, 24-hour Video EEG Epilepsy Clinic, Digital X-Ray, USG, and Laboratory Services.', 'Contact Emergency', 3, 1);

-- Seed services
INSERT INTO services (title, category, short_description, icon_name, is_featured, display_order) VALUES
('Neuropsychiatry & OPD Care', 'Mental Health & Rehab', 'Comprehensive outpatient and inpatient psychiatric evaluation, pharmacological care, and individualized treatment plans led by senior Neuropsychiatrists.', 'Brain', 1, 1),
('Detoxification & High Care Units (HCU)', 'Mental Health & Rehab', 'Dedicated High Care Units for acute psychiatric crisis, drug and alcohol withdrawal management, continuous monitoring, and safe acute stabilization.', 'ShieldAlert', 1, 2),
('Elderly Day Care & Home Stay', 'Mental Health & Rehab', 'Homely geriatric day-care center and residential in-house stay with routine health monitoring, nutritious hygienic meals, and compassionate daily nursing.', 'HeartHandshake', 1, 3),
('Epilepsy Clinic & 24h Video EEG', 'Specialty Clinics', 'Specialized seizure diagnosis and management equipped with both routine EEG and continuous 24-hour Video EEG monitoring facilities.', 'Activity', 1, 4),
('Memory Clinic (ARDS-Nepal)', 'Specialty Clinics', 'Dedicated cognitive and dementia evaluation clinic operated in affiliation with Alzheimer’s and Related Dementia Society Nepal (ARDS-Nepal).', 'Sparkles', 1, 5),
('Child Guidance Clinic', 'Specialty Clinics', 'Supportive developmental, behavioral, and emotional assessment and counseling tailored for children, adolescents, and families.', 'Baby', 1, 6),
('Drug & Alcohol Addiction Rehab', 'Mental Health & Rehab', 'Structured recovery programs combining medical detoxification, natural therapy, counseling, and relapse-prevention life skills.', 'HeartPulse', 0, 7),
('Modified ECT, Hypnotherapy & Psych Testing', 'Mental Health & Rehab', 'Safe Modified Electroconvulsive Therapy (ECT), Abreaction, Hypnotherapy, and standardized psychological & psychometric evaluations.', 'ClipboardCheck', 0, 8),
('Holistic Inpatient Rehabilitation', 'Mental Health & Rehab', 'Daily Patanjali Yoga sessions, vocational training (painting, knitting, tailoring, carpentry), and recreational games (carom, chess, ludo, Bagh-Chal).', 'Sun', 0, 9),
('Neurology & General Health Clinic', 'Specialty Clinics', 'Neurology consultations alongside General Medicine, Preventive Health Check-up packages, Gynecology, Pediatrics, Orthopedics, ENT, and Dermatology.', 'Stethoscope', 1, 10),
('24/7 Emergency, Ambulance & Pharmacy', 'Diagnostics & Emergency', 'Round-the-clock Emergency room, Ambulance dispatch, ECG, Nebulization, Oxygen therapy, observation beds, and in-house Nityan Pharmacy.', 'Ambulance', 1, 11),
('Radiology (X-Ray & USG) & Laboratory', 'Diagnostics & Emergency', 'In-house diagnostic imaging with X-Ray and Ultrasonography (USG) paired with full clinical pathology and blood testing services.', 'Microscope', 1, 12),
('Charity Care & Social Sector Unit', 'Specialty Clinics', 'Subsidized and charity treatment facilities supported by community donors and volunteers to serve marginalized patients across Western Nepal.', 'HandHeart', 0, 13);

-- Seed doctors
INSERT INTO doctors (name, specialty, department, qualification, opd_timings, display_order) VALUES
('Prof. Dr. Nirmal Lamichhane', 'Neuropsychiatrist', 'Neuropsychiatry', 'MD (Psychiatry) · Senior Consultant Neuropsychiatrist', 'OPD & Morning/Evening Rounds (7:00–8:00 AM / 7:00–8:00 PM)', 1),
('Prof. Dr. Dev Kumar Thapa', 'Neuropsychiatrist', 'Neuropsychiatry', 'MD (Psychiatry) · Consultant Neuropsychiatrist', 'OPD & Consultant Rounds', 2),
('Dr. Rajan Sharma', 'Neuropsychiatrist', 'Neuropsychiatry', 'MD (Psychiatry) · Consultant Neuropsychiatrist', 'Daily OPD (9:00 AM – 4:00 PM)', 3),
('Dr. Pujan Sharma Lamichhane', 'MD / Radiologist', 'Radiology & Imaging', 'MD (Radiodiagnosis) · Consultant Radiologist', 'Radiology & USG Hours (9:00 AM – 4:00 PM)', 4),
('Dr. M. K. Prasai', 'Senior Physician', 'General Medicine', 'MD (Internal Medicine) · Senior Consultant Physician', 'OPD / On-Call Consultation', 5),
('Dr. Krishna Bahadur Thapa', 'Physician', 'General Medicine', 'MD (Internal Medicine) · Consultant Physician', 'OPD / On-Call Consultation', 6),
('Dr. Kamal Kumal', 'Physician', 'General Medicine', 'MD (Internal Medicine) · Consultant Physician', 'OPD / On-Call Consultation', 7),
('Dr. C. B. Pun', 'Physician', 'General Medicine', 'MD (Internal Medicine) · Consultant Physician', 'OPD / On-Call Consultation', 8),
('Dr. Ramesh Acharaya', 'Physician', 'General Medicine', 'MD (Internal Medicine) · Consultant Physician', 'OPD / On-Call Consultation', 9),
('Dr. Anu Sherchan', 'Gynecologist', 'Gynecology & Obstetrics', 'MD (Obs & Gynae) · Consultant Gynecologist', 'OPD / On-Call Consultation', 10),
('Dr. Rubina Tamrakar', 'Gynecologist', 'Gynecology & Obstetrics', 'MD (Obs & Gynae) · Consultant Gynecologist', 'OPD / On-Call Consultation', 11),
('Dr. Nabaraj Subedi', 'Pediatrician', 'Pediatrics', 'MD (Pediatrics) · Consultant Pediatrician', 'OPD / On-Call Consultation', 12),
('Dr. Govind Gurung', 'Ophthalmologist', 'Ophthalmology', 'MD (Ophthalmology) · Consultant Ophthalmologist', 'On-Call Consultation', 13),
('Dr. Saraswoti Neupane', 'Dermatologist', 'Dermatology', 'MD (Dermatology) · Consultant Dermatologist', 'On-Call Consultation', 14),
('Dr. Niraj KC', 'ENT Surgeon', 'ENT', 'MS (ENT) · Consultant ENT Surgeon', 'On-Call Consultation', 15),
('Dr. Apar Lamichhane', 'Surgeon', 'Surgery', 'MS (General Surgery) · Consultant Surgeon', 'On-Call Consultation', 16),
('Dr. Bikal Lamichhane', 'Medical Officer', 'Emergency & Inpatient', 'MBBS · Duty Medical Officer', '24/7 Emergency & Ward Coverage', 17),
('Dr. Ashim Subedi', 'Medical Officer', 'Emergency & Inpatient', 'MBBS · Duty Medical Officer', '24/7 Emergency & Ward Coverage', 18);

-- Seed media_files
INSERT INTO media_files (title, file_type, file_path, description, category) VALUES
('BG Hospital Official Crest & Logo', 'image/svg+xml', '/assets/logo.svg', 'Official circular green emblem of BG Hospital & Research Center Pvt. Ltd. (Estd. 2069 B.S., Pokhara-12).', 'Brand Asset'),
('Hospital Main Entrance & Ambulance', 'image/svg+xml', '/assets/slides/slide-entrance.svg', 'Exterior entrance of B.G. Hospital & Research Centre Pvt. Ltd., Matepani, Pokhara-12 with 24/7 Emergency & Ambulance.', 'Facility Photo'),
('BG Hospital Brochure (Services, Team & SOPs)', 'application/pdf', '#about', 'Complete hospital brochure detailing services, doctors team, visiting hours, and designated visitor guidelines.', 'Hospital Document'),
('BG Hospital Website & Inpatient Program Guide', 'application/pdf', '#about', 'Detailed guide covering Neuropsychiatric Rehab, Addiction Care, SOPs, Daily Inpatient Schedule, and Doctors Roster.', 'Hospital Document'),
('BG Hospital Profile & Volunteer Overview', 'application/pdf', '#help', 'Western Regional Hospital introduction, 15-bed inpatient services, special clinics, and volunteer program details.', 'Hospital Document'),
('How You Can Help — Community & Charity Support', 'application/pdf', '#help', 'Overview of donor, advisor, and volunteer support touching ~1,000 patients annually.', 'Community & Charity');
