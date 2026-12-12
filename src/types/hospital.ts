export type PageId =
  | 'home'
  | 'about'
  | 'services'
  | 'doctors'
  | 'help'
  | 'contact';

export interface HospitalInfo {
  id: number;
  name: string;
  nepali_name: string;
  tagline: string;
  motto: string;
  about_text: string;
  mission_text: string;
  vision_text: string;
  emergency_phone: string;
  reception_phone: string;
  ambulance_phone: string;
  toll_free_phone: string;
  fax: string;
  email: string;
  website: string;
  address: string;
  estd_year: string;
  beds_count: string;
  visiting_hours: string;
  consultant_rounds: string;
  charity_note: string;
  reg_info: string;
}

export interface SliderImage {
  id: number;
  image_url: string;
  title: string;
  caption: string;
  cta_label: string;
  display_order: number;
  is_active: number;
  created_at: string;
}

export interface HospitalService {
  id: number;
  title: string;
  category: string;
  short_description: string;
  icon_name: string;
  is_featured: number;
  display_order: number;
}

export interface Doctor {
  id: number;
  name: string;
  specialty: string;
  department: string;
  qualification: string;
  opd_timings: string;
  display_order: number;
}

export interface MediaFile {
  id: number;
  title: string;
  file_type: string;
  file_path: string;
  description: string;
  category: string;
  created_at: string;
}

export interface Inquiry {
  id: number;
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  created_at: string;
}

export interface InpatientScheduleItem {
  time: string;
  patientActivity: string;
  staffActivity: string;
  remarks: string;
}

export interface HospitalBundle {
  hospitalInfo: HospitalInfo;
  sliderImages: SliderImage[];
  services: HospitalService[];
  doctors: Doctor[];
  mediaFiles: MediaFile[];
  inquiries: Inquiry[];
}
