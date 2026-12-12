import {
  SEED_DOCTORS,
  SEED_HOSPITAL_INFO,
  SEED_MEDIA_FILES,
  SEED_SERVICES,
  SEED_SLIDER_IMAGES,
} from './seedData';
import type {
  Doctor,
  HospitalBundle,
  HospitalInfo,
  HospitalService,
  Inquiry,
  MediaFile,
  SliderImage,
} from '../types/hospital';

const STORAGE_KEY = 'bghospital_sql_bundle_v2';
const LOCAL_SQL_API = 'http://localhost:3001/api';

function normalizeAssetPath(rawPath: string): string {
  if (!rawPath) return '/assets/slides/slide-entrance.svg';
  if (rawPath.includes('entrance_photo')) return '/assets/slides/slide-entrance.svg';
  if (rawPath.includes('logo_76f8ca62')) return '/assets/logo.svg';
  return rawPath;
}

export function getInitialSeedBundle(): HospitalBundle {
  return {
    hospitalInfo: { ...SEED_HOSPITAL_INFO },
    sliderImages: SEED_SLIDER_IMAGES.map((s) => ({
      ...s,
      image_url: normalizeAssetPath(s.image_url),
    })),
    services: SEED_SERVICES.map((s) => ({ ...s })),
    doctors: SEED_DOCTORS.map((d) => ({ ...d })),
    mediaFiles: SEED_MEDIA_FILES.map((m) => ({
      ...m,
      file_path: normalizeAssetPath(m.file_path),
    })),
    inquiries: [],
  };
}

export function readLocalBundle(): HospitalBundle {
  if (typeof window === 'undefined' || !window.localStorage) {
    return getInitialSeedBundle();
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const seeded = getInitialSeedBundle();
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
      return seeded;
    }
    const parsed = JSON.parse(raw) as HospitalBundle;
    if (!parsed || !parsed.hospitalInfo || !Array.isArray(parsed.doctors)) {
      const seeded = getInitialSeedBundle();
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
      return seeded;
    }
    parsed.sliderImages = (parsed.sliderImages || []).map((s) => ({
      ...s,
      image_url: normalizeAssetPath(s.image_url),
    }));
    return parsed;
  } catch {
    return getInitialSeedBundle();
  }
}

export function writeLocalBundle(bundle: HospitalBundle): HospitalBundle {
  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bundle));
    } catch {
      // ignore storage quota errors
    }
  }
  return bundle;
}

let localServerChecked = false;
let localServerOnline = false;

async function fetchLocalSqlServer<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T | null> {
  if (typeof window === 'undefined') return null;
  const host = window.location.hostname;
  if (host !== 'localhost' && host !== '127.0.0.1') {
    return null;
  }
  if (localServerChecked && !localServerOnline) {
    return null;
  }
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 500);
  try {
    const res = await fetch(`${LOCAL_SQL_API}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(options?.headers || {}),
      },
      signal: controller.signal,
    });
    localServerChecked = true;
    if (!res.ok) {
      return null;
    }
    localServerOnline = true;
    return (await res.json()) as T;
  } catch {
    localServerChecked = true;
    localServerOnline = false;
    return null;
  } finally {
    window.clearTimeout(timer);
  }
}

export async function loadHospitalDatabase(): Promise<{
  bundle: HospitalBundle;
  mode: 'sqlite-server' | 'local-storage';
}> {
  const remote = await fetchLocalSqlServer<HospitalBundle>('/data');
  if (remote && remote.hospitalInfo) {
    writeLocalBundle(remote);
    return { bundle: remote, mode: 'sqlite-server' };
  }
  const local = readLocalBundle();
  return { bundle: local, mode: 'local-storage' };
}

export async function createSliderRecord(input: {
  image_url: string;
  title: string;
  caption?: string;
  cta_label?: string;
}): Promise<SliderImage> {
  const image_url = input.image_url.trim();
  const title = input.title.trim();
  if (!image_url || !title) {
    throw new Error('Image URL and headline are required');
  }

  const remote = await fetchLocalSqlServer<SliderImage>('/slider', {
    method: 'POST',
    body: JSON.stringify(input),
  });
  if (remote) return remote;

  const bundle = readLocalBundle();
  const nextId =
    bundle.sliderImages.reduce((max, item) => Math.max(max, item.id), 0) + 1;
  const nextOrder =
    bundle.sliderImages.reduce((max, item) => Math.max(max, item.display_order), 0) + 1;
  const created: SliderImage = {
    id: nextId,
    image_url,
    title,
    caption: (input.caption ?? '').trim(),
    cta_label: (input.cta_label ?? 'Learn More').trim() || 'Learn More',
    display_order: nextOrder,
    is_active: 1,
    created_at: new Date().toISOString(),
  };
  bundle.sliderImages.push(created);
  writeLocalBundle(bundle);
  return created;
}

export async function removeSliderRecord(id: number): Promise<void> {
  await fetchLocalSqlServer(`/slider/${id}`, { method: 'DELETE' });
  const bundle = readLocalBundle();
  bundle.sliderImages = bundle.sliderImages.filter((s) => s.id !== id);
  writeLocalBundle(bundle);
}

export async function createDoctorRecord(input: {
  name: string;
  specialty: string;
  department: string;
  qualification: string;
  opd_timings?: string;
}): Promise<Doctor> {
  const name = input.name.trim();
  const specialty = input.specialty.trim();
  const department = input.department.trim();
  const qualification = input.qualification.trim();
  if (!name || !specialty || !department || !qualification) {
    throw new Error('Name, specialty, department, and qualification are required');
  }

  const remote = await fetchLocalSqlServer<Doctor>('/doctors', {
    method: 'POST',
    body: JSON.stringify(input),
  });
  if (remote) return remote;

  const bundle = readLocalBundle();
  const nextId = bundle.doctors.reduce((max, item) => Math.max(max, item.id), 0) + 1;
  const nextOrder =
    bundle.doctors.reduce((max, item) => Math.max(max, item.display_order), 0) + 1;
  const created: Doctor = {
    id: nextId,
    name,
    specialty,
    department,
    qualification,
    opd_timings: (input.opd_timings ?? 'OPD / On-Call Consultation').trim() || 'OPD / On-Call Consultation',
    display_order: nextOrder,
  };
  bundle.doctors.push(created);
  writeLocalBundle(bundle);
  return created;
}

export async function removeDoctorRecord(id: number): Promise<void> {
  await fetchLocalSqlServer(`/doctors/${id}`, { method: 'DELETE' });
  const bundle = readLocalBundle();
  bundle.doctors = bundle.doctors.filter((d) => d.id !== id);
  writeLocalBundle(bundle);
}

export async function createServiceRecord(input: {
  title: string;
  category: string;
  short_description: string;
  icon_name?: string;
  is_featured?: boolean;
}): Promise<HospitalService> {
  const title = input.title.trim();
  const category = input.category.trim();
  const short_description = input.short_description.trim();
  if (!title || !category || !short_description) {
    throw new Error('Title, category, and description are required');
  }

  const remote = await fetchLocalSqlServer<HospitalService>('/services', {
    method: 'POST',
    body: JSON.stringify(input),
  });
  if (remote) return remote;

  const bundle = readLocalBundle();
  const nextId = bundle.services.reduce((max, item) => Math.max(max, item.id), 0) + 1;
  const nextOrder =
    bundle.services.reduce((max, item) => Math.max(max, item.display_order), 0) + 1;
  const created: HospitalService = {
    id: nextId,
    title,
    category,
    short_description,
    icon_name: (input.icon_name ?? 'Stethoscope').trim() || 'Stethoscope',
    is_featured: input.is_featured ? 1 : 0,
    display_order: nextOrder,
  };
  bundle.services.push(created);
  writeLocalBundle(bundle);
  return created;
}

export async function removeServiceRecord(id: number): Promise<void> {
  await fetchLocalSqlServer(`/services/${id}`, { method: 'DELETE' });
  const bundle = readLocalBundle();
  bundle.services = bundle.services.filter((s) => s.id !== id);
  writeLocalBundle(bundle);
}

export async function saveHospitalInfoRecord(
  updates: Partial<HospitalInfo>
): Promise<HospitalInfo> {
  const remote = await fetchLocalSqlServer<HospitalInfo>('/hospital_info', {
    method: 'PUT',
    body: JSON.stringify(updates),
  });
  if (remote) return remote;

  const bundle = readLocalBundle();
  const updated: HospitalInfo = {
    ...bundle.hospitalInfo,
    ...updates,
    id: 1,
  };
  bundle.hospitalInfo = updated;
  writeLocalBundle(bundle);
  return updated;
}

export async function createMediaRecord(input: {
  title: string;
  file_path: string;
  file_type?: string;
  category?: string;
  description?: string;
}): Promise<MediaFile> {
  const title = input.title.trim();
  const file_path = input.file_path.trim();
  if (!title || !file_path) {
    throw new Error('Document title and file path are required');
  }

  const remote = await fetchLocalSqlServer<MediaFile>('/media_files', {
    method: 'POST',
    body: JSON.stringify(input),
  });
  if (remote) return remote;

  const bundle = readLocalBundle();
  const nextId =
    bundle.mediaFiles.reduce((max, item) => Math.max(max, item.id), 0) + 1;
  const created: MediaFile = {
    id: nextId,
    title,
    file_path,
    file_type: (input.file_type ?? 'application/pdf').trim() || 'application/pdf',
    category: (input.category ?? 'Hospital Document').trim() || 'Hospital Document',
    description: (input.description ?? '').trim(),
    created_at: new Date().toISOString(),
  };
  bundle.mediaFiles.push(created);
  writeLocalBundle(bundle);
  return created;
}

export async function createInquiryRecord(input: {
  name: string;
  phone: string;
  email?: string;
  subject?: string;
  message: string;
}): Promise<Inquiry> {
  const name = input.name.trim();
  const phone = input.phone.trim();
  const message = input.message.trim();
  if (!name || !phone || !message) {
    throw new Error('Name, phone number, and message are required');
  }

  const remote = await fetchLocalSqlServer<Inquiry>('/inquiries', {
    method: 'POST',
    body: JSON.stringify(input),
  });
  if (remote) return remote;

  const bundle = readLocalBundle();
  const nextId =
    bundle.inquiries.reduce((max, item) => Math.max(max, item.id), 0) + 1;
  const created: Inquiry = {
    id: nextId,
    name,
    phone,
    email: (input.email ?? '').trim(),
    subject: (input.subject ?? 'OPD Appointment / Inquiry').trim() || 'OPD Appointment / Inquiry',
    message,
    created_at: new Date().toISOString(),
  };
  bundle.inquiries.unshift(created);
  writeLocalBundle(bundle);
  return created;
}

function sqlEscape(val: string | number | null | undefined): string {
  if (val === null || val === undefined) return 'NULL';
  if (typeof val === 'number') return String(val);
  return `'${String(val).replace(/'/g, "''")}'`;
}

export function generateSqlBackup(bundle: HospitalBundle): string {
  const lines: string[] = [
    '-- BG Hospital & Research Centre Pvt. Ltd. — SQLite Database Backup',
    `-- Generated: ${new Date().toISOString()}`,
    'PRAGMA foreign_keys = ON;',
    '',
    'DELETE FROM slider_images;',
    'DELETE FROM services;',
    'DELETE FROM doctors;',
    'DELETE FROM media_files;',
    'DELETE FROM inquiries;',
    '',
  ];

  const info = bundle.hospitalInfo;
  lines.push(
    `INSERT OR REPLACE INTO hospital_info (id, name, nepali_name, tagline, motto, about_text, mission_text, vision_text, emergency_phone, reception_phone, ambulance_phone, toll_free_phone, fax, email, website, address, estd_year, beds_count, visiting_hours, consultant_rounds, charity_note, reg_info) VALUES (1, ${sqlEscape(info.name)}, ${sqlEscape(info.nepali_name)}, ${sqlEscape(info.tagline)}, ${sqlEscape(info.motto)}, ${sqlEscape(info.about_text)}, ${sqlEscape(info.mission_text)}, ${sqlEscape(info.vision_text)}, ${sqlEscape(info.emergency_phone)}, ${sqlEscape(info.reception_phone)}, ${sqlEscape(info.ambulance_phone)}, ${sqlEscape(info.toll_free_phone)}, ${sqlEscape(info.fax)}, ${sqlEscape(info.email)}, ${sqlEscape(info.website)}, ${sqlEscape(info.address)}, ${sqlEscape(info.estd_year)}, ${sqlEscape(info.beds_count)}, ${sqlEscape(info.visiting_hours)}, ${sqlEscape(info.consultant_rounds)}, ${sqlEscape(info.charity_note)}, ${sqlEscape(info.reg_info)});`
  );
  lines.push('');

  for (const s of bundle.sliderImages) {
    lines.push(
      `INSERT INTO slider_images (id, image_url, title, caption, cta_label, display_order, is_active) VALUES (${s.id}, ${sqlEscape(s.image_url)}, ${sqlEscape(s.title)}, ${sqlEscape(s.caption)}, ${sqlEscape(s.cta_label)}, ${s.display_order}, ${s.is_active});`
    );
  }
  lines.push('');

  for (const svc of bundle.services) {
    lines.push(
      `INSERT INTO services (id, title, category, short_description, icon_name, is_featured, display_order) VALUES (${svc.id}, ${sqlEscape(svc.title)}, ${sqlEscape(svc.category)}, ${sqlEscape(svc.short_description)}, ${sqlEscape(svc.icon_name)}, ${svc.is_featured}, ${svc.display_order});`
    );
  }
  lines.push('');

  for (const doc of bundle.doctors) {
    lines.push(
      `INSERT INTO doctors (id, name, specialty, department, qualification, opd_timings, display_order) VALUES (${doc.id}, ${sqlEscape(doc.name)}, ${sqlEscape(doc.specialty)}, ${sqlEscape(doc.department)}, ${sqlEscape(doc.qualification)}, ${sqlEscape(doc.opd_timings)}, ${doc.display_order});`
    );
  }
  lines.push('');

  for (const m of bundle.mediaFiles) {
    lines.push(
      `INSERT INTO media_files (id, title, file_type, file_path, description, category) VALUES (${m.id}, ${sqlEscape(m.title)}, ${sqlEscape(m.file_type)}, ${sqlEscape(m.file_path)}, ${sqlEscape(m.description)}, ${sqlEscape(m.category)});`
    );
  }

  return lines.join('\n');
}
