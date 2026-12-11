import {
  AdminAnalytics,
  AdminReview,
  AuthResponse,
  AvailabilityResponse,
  Clinic,
  Doctor,
  Reservation,
} from '@/types/clinicOps';

const DEFAULT_API_URL = process.env.NODE_ENV === 'production'
  ? 'https://health-clinic-j0vu.onrender.com'
  : 'http://localhost:3000';

export const API_BASE_URL = (process.env.NEXT_PUBLIC_API_URL?.trim() || DEFAULT_API_URL).replace(/\/+$/, '');

type SlowListener = (isSlow: boolean) => void;
let slowListeners: SlowListener[] = [];
let activeSlowTimers = 0;

export function onSlowRequestChange(listener: SlowListener): () => void {
  slowListeners.push(listener);
  return () => {
    slowListeners = slowListeners.filter((fn) => fn !== listener);
  };
}

function notifySlow(isSlow: boolean): void {
  slowListeners.forEach((fn) => fn(isSlow));
}

export function getStoredToken(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    return localStorage.getItem('co_token');
  } catch {
    return null;
  }
}

export interface ApiRequestOptions extends RequestInit {
  token?: string | null;
  clinicSlug?: string | null;
}

export async function apiRequest<T>(path: string, options: ApiRequestOptions = {}): Promise<T> {
  const {
    token: explicitToken,
    clinicSlug,
    headers: customHeaders,
    ...fetchOptions
  } = options;

  const token = explicitToken !== undefined ? explicitToken : getStoredToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(customHeaders as Record<string, string> | undefined),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  if (clinicSlug) {
    headers['X-Clinic-Slug'] = clinicSlug;
  }

  let triggeredSlow = false;
  const timer = setTimeout(() => {
    triggeredSlow = true;
    activeSlowTimers += 1;
    notifySlow(true);
  }, 3000);

  try {
    let response: Response;
    try {
      response = await fetch(`${API_BASE_URL}${path}`, {
        ...fetchOptions,
        headers,
      });
    } catch {
      throw new Error(`Unable to reach API server (${API_BASE_URL}). Please retry in a few seconds.`);
    }

    const contentType = response.headers.get('content-type') || '';
    const data = contentType.includes('application/json')
      ? await response.json()
      : await response.text();

    if (!response.ok) {
      const msg = (typeof data === 'object' && data && (data.error || (Array.isArray(data.errors) && data.errors.join(', '))))
        || `Request failed (${response.status})`;
      throw new Error(String(msg));
    }

    return data as T;
  } finally {
    clearTimeout(timer);
    if (triggeredSlow) {
      activeSlowTimers = Math.max(0, activeSlowTimers - 1);
      if (activeSlowTimers === 0) {
        notifySlow(false);
      }
    }
  }
}

export const clinicOpsApi = {
  login: (username: string, password: string) =>
    apiRequest<AuthResponse>('/api/v1/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
      token: null,
    }),

  adminDemoLogin: () =>
    apiRequest<AuthResponse>('/api/v1/admin_demo_login', {
      method: 'POST',
      token: null,
    }),

  adminSignup: (payload: { name: string; username: string; email?: string; password: string }) =>
    apiRequest<AuthResponse>('/api/v1/admin_signup', {
      method: 'POST',
      body: JSON.stringify({
        ...payload,
        password_confirmation: payload.password,
      }),
      token: null,
    }),

  getPublicStats: (clinicSlug?: string | null) =>
    apiRequest<{
      doctors_count: number;
      specialties_count: number;
      cities_count: number;
      appointments_count: number;
      reviews_count: number;
      average_rating: number;
    }>('/api/v1/stats', { clinicSlug, token: null }),

  getClinics: () => apiRequest<Clinic[]>('/api/v1/clinics'),

  createClinic: (payload: Partial<Clinic>) =>
    apiRequest<Clinic>('/api/v1/clinics', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  updateClinic: (id: number, payload: Partial<Clinic>) =>
    apiRequest<Clinic>(`/api/v1/clinics/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),

  getAnalytics: (clinicSlug?: string | null) =>
    apiRequest<AdminAnalytics>('/api/v1/admin/analytics', { clinicSlug }),

  getAdminReservations: (
    params: {
      clinicSlug?: string | null;
      status?: string;
      visit_type?: string;
      search?: string;
      date?: string;
    } = {},
  ) => {
    const query = new URLSearchParams();
    if (params.status) query.set('status', params.status);
    if (params.visit_type) query.set('visit_type', params.visit_type);
    if (params.search) query.set('search', params.search);
    if (params.date) query.set('date', params.date);
    const suffix = query.toString() ? `?${query.toString()}` : '';
    return apiRequest<Reservation[]>(`/api/v1/admin/reservations${suffix}`, {
      clinicSlug: params.clinicSlug,
    });
  },

  updateReservation: (id: number, payload: Partial<Reservation>) =>
    apiRequest<Reservation>(`/api/v1/reservations/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),

  getDoctorAvailability: (doctorId: number, date: string) =>
    apiRequest<AvailabilityResponse>(`/api/v1/doctors/${doctorId}/availability?date=${encodeURIComponent(date)}`),

  getAdminDoctors: (clinicSlug?: string | null) =>
    apiRequest<Doctor[]>('/api/v1/admin/doctors', { clinicSlug }),

  createDoctor: (payload: Partial<Doctor>, clinicSlug?: string | null) =>
    apiRequest<Doctor>('/api/v1/doctors', {
      method: 'POST',
      body: JSON.stringify(payload),
      clinicSlug,
    }),

  updateDoctor: (id: number, payload: Partial<Doctor>) =>
    apiRequest<Doctor>(`/api/v1/doctors/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),

  archiveDoctor: (id: number) =>
    apiRequest<Doctor>(`/api/v1/doctors/${id}/remove`, {
      method: 'PATCH',
      body: JSON.stringify({ removed: true }),
    }),

  restoreDoctor: (id: number) =>
    apiRequest<Doctor>(`/api/v1/doctors/${id}/restore`, {
      method: 'PATCH',
    }),

  getAdminReviews: (clinicSlug?: string | null, minRating?: number) => {
    const suffix = minRating ? `?min_rating=${minRating}` : '';
    return apiRequest<AdminReview[]>(`/api/v1/admin/reviews${suffix}`, { clinicSlug });
  },
};
