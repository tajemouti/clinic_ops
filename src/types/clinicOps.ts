import { Locale } from '@/i18n/translations';

export interface UserProfile {
  id: number;
  username: string;
  name: string;
  email?: string | null;
  role: 'patient' | 'admin' | string;
  translations?: Partial<Record<Locale, string>>;
}

export interface AuthResponse {
  token: string;
  user: UserProfile;
}

export interface ClinicTranslation {
  name?: string;
  city?: string;
  country?: string;
}

export interface ClinicSummary {
  id: number;
  name: string;
  slug: string;
  city?: string | null;
  country?: string | null;
  accent_color?: string | null;
  active: boolean;
  translations?: Partial<Record<Locale, ClinicTranslation>>;
}

export interface Clinic extends ClinicSummary {
  phone?: string | null;
  email?: string | null;
  address?: string | null;
  api_token?: string;
  doctors_count: number;
  reservations_count: number;
  created_at?: string;
}

export interface DoctorTranslation {
  name?: string;
  specialization?: string;
  city?: string;
  bio?: string;
  clinic_address?: string;
}

export interface Doctor {
  id: number;
  name: string;
  specialization: string;
  city: string;
  fee: number;
  photo?: string | null;
  image_key?: string | null;
  removed: boolean;
  experience_years: number;
  bio?: string | null;
  languages: string[];
  available_days: string[];
  consultation_duration: number;
  rating: number;
  reviews_count: number;
  clinic_address?: string | null;
  clinic_id?: number | null;
  clinic?: ClinicSummary | null;
  translations?: Partial<Record<Locale, DoctorTranslation>>;
}

export type ReservationStatus = 'confirmed' | 'completed' | 'cancelled';
export type VisitType = 'in_person' | 'telehealth';

export interface Reservation {
  id: number;
  user_id: number;
  doctor_id: number;
  clinic_id?: number | null;
  doctor_name?: string | null;
  patient_name?: string | null;
  patient?: UserProfile | null;
  clinic?: ClinicSummary | null;
  date: string;
  time_slot: string;
  city: string;
  status: ReservationStatus;
  visit_type: VisitType;
  notes?: string | null;
  created_at?: string;
  doctor?: Doctor | null;
}

export interface AvailabilitySlot {
  time: string;
  available: boolean;
}

export interface AvailabilityResponse {
  doctor_id: number;
  date: string;
  consultation_duration: number;
  slots: AvailabilitySlot[];
}

export interface SpecialtyMetric {
  specialty: string;
  bookings: number;
  revenue: number;
}

export interface ClinicMetric extends ClinicSummary {
  doctors_count: number;
  bookings: number;
  revenue: number;
}

export interface DateMetric {
  date: string;
  bookings: number;
  revenue: number;
}

export interface AdminAnalytics {
  clinic_slug: string | null;
  estimated_revenue: number;
  total_reservations: number;
  counts_by_status: {
    confirmed: number;
    completed: number;
    cancelled: number;
  };
  active_doctors_count: number;
  archived_doctors_count: number;
  clinics_count: number;
  average_rating: number;
  reviews_count: number;
  by_specialty: SpecialtyMetric[];
  by_clinic: ClinicMetric[];
  by_date: DateMetric[];
}

export interface AdminReview {
  id: number;
  user_id: number;
  doctor_id: number;
  author_name: string;
  author_translations?: Partial<Record<Locale, string>>;
  rating: number;
  comment: string;
  comment_translations?: Partial<Record<Locale, string>>;
  created_at?: string;
  doctor?: Doctor | null;
  clinic?: ClinicSummary | null;
}

export function localizeClinicName(clinic: ClinicSummary | null | undefined, locale: Locale): string {
  if (!clinic) return 'Health Clinic';
  return clinic.translations?.[locale]?.name || clinic.name;
}

export function localizeDoctorField(
  doctor: Doctor | null | undefined,
  field: keyof DoctorTranslation,
  locale: Locale,
): string {
  if (!doctor) return '';
  const localized = doctor.translations?.[locale]?.[field];
  if (localized) return localized;
  if (field === 'clinic_address') return doctor.clinic_address || '';
  return String(doctor[field] || '');
}

export function localizeUserName(user: UserProfile | null | undefined, locale: Locale): string {
  if (!user) return '';
  return user.translations?.[locale] || user.name || user.username;
}

export const DEFAULT_DOCTOR_PORTRAIT = '/images/doctors/default-doctor.jpg';

export function resolveDoctorPhoto(doctor: Doctor | null | undefined): string {
  if (!doctor) return DEFAULT_DOCTOR_PORTRAIT;
  if (doctor.photo && /^(https?:\/\/|data:image\/|\/images\/doctors\/)/i.test(doctor.photo)) {
    return doctor.photo;
  }
  if (doctor.image_key) {
    const key = doctor.image_key.trim();
    if (key) {
      const normalized = /\.(jpg|jpeg|png|webp)$/i.test(key) ? key : `${key}.jpg`;
      return `/images/doctors/${normalized}`;
    }
  }
  return DEFAULT_DOCTOR_PORTRAIT;
}
