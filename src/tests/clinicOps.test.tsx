import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { I18nProvider } from '@/context/I18nContext';
import { KpiCard, StatusBadge } from '@/components/UiPrimitives';
import { Footer } from '@/components/Footer';
import { apiRequest } from '@/lib/api';
import { TRANSLATIONS } from '@/i18n/translations';
import {
  DEFAULT_DOCTOR_PORTRAIT,
  localizeClinicName,
  localizeUserName,
  resolveDoctorPhoto,
} from '@/types/clinicOps';

describe('ClinicOps Core Platform', () => {
  it('provides complete EN, FR, and AR translations', () => {
    expect(TRANSLATIONS.en.nav.overview).toBe('Overview');
    expect(TRANSLATIONS.fr.nav.overview).toBe('Tableau');
    expect(TRANSLATIONS.ar.nav.overview).toBe('الرئيسية');
    expect(TRANSLATIONS.ar.footer.authorName).toBe('أجرس التجمعتي');
  });

  it('localizes clinic and user display names per locale', () => {
    const clinic = {
      id: 1,
      name: 'Atlas Care Clinic',
      slug: 'atlas-care',
      active: true,
      translations: { ar: { name: 'عيادة أطلس كير' }, fr: { name: 'Clinique Atlas Care' } },
    };
    expect(localizeClinicName(clinic, 'ar')).toBe('عيادة أطلس كير');
    expect(localizeClinicName(clinic, 'fr')).toBe('Clinique Atlas Care');

    const admin = {
      id: 2,
      username: 'clinic_admin',
      name: 'Dr. Karim Mansouri',
      role: 'admin',
      translations: { ar: 'د. كريم منصوري' },
    };
    expect(localizeUserName(admin, 'ar')).toBe('د. كريم منصوري');
  });

  it('attaches X-Clinic-Slug and Authorization headers in apiRequest', async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      headers: { get: () => 'application/json' },
      json: async () => ({ ok: true }),
    });
    vi.stubGlobal('fetch', mockFetch);

    await apiRequest('/api/v1/admin/analytics', {
      token: 'jwt_test_token',
      clinicSlug: 'atlas-care',
    });

    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining('/api/v1/admin/analytics'),
      expect.objectContaining({
        headers: expect.objectContaining({
          Authorization: 'Bearer jwt_test_token',
          'X-Clinic-Slug': 'atlas-care',
        }),
      }),
    );

    vi.unstubAllGlobals();
  });

  it('renders KPI card, status badge, and Footer with GitHub icon and Swagger link', () => {
    render(
      <I18nProvider>
        <KpiCard label="Estimated Revenue" value="$1,250" accent="indigo" />
        <StatusBadge status="confirmed" />
        <Footer />
      </I18nProvider>,
    );

    expect(screen.getByText('Estimated Revenue')).toBeInTheDocument();
    expect(screen.getByText('$1,250')).toBeInTheDocument();
    expect(screen.getByText('Confirmed')).toBeInTheDocument();
    expect(screen.getByLabelText('GitHub')).toBeInTheDocument();
    expect(screen.getByText(/API Docs \(Swagger\)/i)).toBeInTheDocument();
  });

  it('resolves doctor portraits from photo URL, local path, image_key, or default fallback', () => {
    const base = {
      id: 1,
      name: 'Dr. Test',
      specialization: 'Cardiology',
      city: 'Casablanca',
      fee: 90,
      removed: false,
      experience_years: 10,
      languages: [],
      available_days: [],
      consultation_duration: 30,
      rating: 4.9,
      reviews_count: 2,
    };

    expect(resolveDoctorPhoto({ ...base, photo: '/images/doctors/doctor-cardiology.jpg' }))
      .toBe('/images/doctors/doctor-cardiology.jpg');
    expect(resolveDoctorPhoto({ ...base, photo: 'https://cdn.example.com/doc.jpg' }))
      .toBe('https://cdn.example.com/doc.jpg');
    expect(resolveDoctorPhoto({ ...base, photo: null, image_key: 'doctor-ent' }))
      .toBe('/images/doctors/doctor-ent.jpg');
    expect(resolveDoctorPhoto({ ...base, photo: null, image_key: null }))
      .toBe(DEFAULT_DOCTOR_PORTRAIT);
  });
});
