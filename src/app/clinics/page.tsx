'use client';

import React, { useState } from 'react';
import { API_BASE_URL, clinicOpsApi } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import { useI18n } from '@/context/I18nContext';
import { Clinic, localizeClinicName } from '@/types/clinicOps';
import { ToastBanner } from '@/components/UiPrimitives';

export default function ClinicsPage() {
  const {
    user, clinics, refreshClinics, demoAdminLogin,
  } = useAuth();
  const { t, locale } = useI18n();

  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('Morocco');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [accentColor, setAccentColor] = useState('#4338CA');
  const [saving, setSaving] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1600);
    } catch {
      setToast(value);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await clinicOpsApi.createClinic({
        name: name.trim(),
        city: city.trim(),
        country: country.trim(),
        phone: phone.trim(),
        email: email.trim(),
        address: address.trim(),
        accent_color: accentColor,
      });
      setName('');
      setCity('');
      setPhone('');
      setEmail('');
      setAddress('');
      await refreshClinics();
      setToast(t.clinics.registerTitle);
    } catch (err) {
      setToast(err instanceof Error ? err.message : 'Unable to register clinic');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleActive = async (clinic: Clinic) => {
    try {
      await clinicOpsApi.updateClinic(clinic.id, { active: !clinic.active });
      await refreshClinics();
    } catch (err) {
      setToast(err instanceof Error ? err.message : 'Unable to update clinic');
    }
  };

  const sampleClinic = clinics[0];
  const integrationSnippet = `// Connect any external clinic app to the shared Health Clinic Rails API
const res = await fetch("${API_BASE_URL}/api/v1/doctors", {
  headers: {
    "X-Clinic-Slug": "${sampleClinic?.slug || 'health-clinic'}",
    "Accept": "application/json"
  }
});
const specialists = await res.json();`;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-ink dark:text-white">{t.clinics.title}</h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{t.clinics.subtitle}</p>
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        {/* Connected Clinics List */}
        <section className="lg:col-span-7 space-y-4">
          {clinics.map((clinic) => (
            <article
              key={clinic.id}
              className="rounded-2xl bg-white dark:bg-obsidian-surface border border-hairline dark:border-obsidian-border p-5 shadow-sm space-y-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span
                    className="w-4 h-10 rounded-full shrink-0"
                    style={{ backgroundColor: clinic.accent_color || '#4338CA' }}
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-lg font-extrabold text-ink dark:text-white">
                        {localizeClinicName(clinic, locale)}
                      </h2>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                          clinic.active
                            ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300'
                            : 'bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300'
                        }`}
                      >
                        {clinic.active ? t.clinics.active : t.clinics.inactive}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500">
                      {clinic.city}{clinic.country ? `, ${clinic.country}` : ''} {clinic.address ? `• ${clinic.address}` : ''}
                    </p>
                  </div>
                </div>

                {user?.role === 'admin' && (
                  <button
                    type="button"
                    onClick={() => handleToggleActive(clinic)}
                    className="px-3 py-1.5 rounded-xl border border-hairline dark:border-obsidian-border text-xs font-bold hover:border-ops transition-colors"
                  >
                    {clinic.active ? t.clinics.deactivate : t.clinics.activate}
                  </button>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-alabaster dark:bg-obsidian-canvas border border-hairline dark:border-obsidian-border">
                  <span className="text-slate-500 block">{t.clinics.doctorsCount}</span>
                  <span className="font-mono tabular-nums text-lg font-extrabold">{clinic.doctors_count}</span>
                </div>
                <div className="p-3 rounded-xl bg-alabaster dark:bg-obsidian-canvas border border-hairline dark:border-obsidian-border">
                  <span className="text-slate-500 block">{t.clinics.bookingsCount}</span>
                  <span className="font-mono tabular-nums text-lg font-extrabold">{clinic.reservations_count}</span>
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-alabaster dark:bg-obsidian-canvas border border-hairline dark:border-obsidian-border">
                  <div className="truncate">
                    <span className="font-bold text-slate-500 me-2">{t.clinics.slugLabel}:</span>
                    <code dir="ltr" className="font-mono font-bold text-ops dark:text-ops-luminous">{clinic.slug}</code>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(`slug-${clinic.id}`, clinic.slug)}
                    className="px-2.5 py-1 rounded-lg bg-white dark:bg-obsidian-surface border border-hairline dark:border-obsidian-border font-bold shrink-0"
                  >
                    {copiedKey === `slug-${clinic.id}` ? t.clinics.copied : t.clinics.copy}
                  </button>
                </div>

                {clinic.api_token && (
                  <div className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-alabaster dark:bg-obsidian-canvas border border-hairline dark:border-obsidian-border">
                    <div className="truncate">
                      <span className="font-bold text-slate-500 me-2">{t.clinics.tokenLabel}:</span>
                      <code dir="ltr" className="font-mono text-slate-700 dark:text-slate-300">{clinic.api_token}</code>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(`tok-${clinic.id}`, clinic.api_token || '')}
                      className="px-2.5 py-1 rounded-lg bg-white dark:bg-obsidian-surface border border-hairline dark:border-obsidian-border font-bold shrink-0"
                    >
                      {copiedKey === `tok-${clinic.id}` ? t.clinics.copied : t.clinics.copy}
                    </button>
                  </div>
                )}
              </div>
            </article>
          ))}
        </section>

        {/* Onboard New Partner Clinic + Integration Snippet */}
        <section className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl bg-white dark:bg-obsidian-surface border border-hairline dark:border-obsidian-border p-6 shadow-sm space-y-4">
            <h2 className="text-lg font-extrabold text-ink dark:text-white">{t.clinics.registerTitle}</h2>

            {user?.role !== 'admin' ? (
              <div className="space-y-3 text-sm">
                <p className="text-slate-600 dark:text-slate-300">{t.dashboard.signInPrompt}</p>
                <button
                  type="button"
                  onClick={demoAdminLogin}
                  className="w-full py-2.5 rounded-xl bg-ops text-white font-bold text-xs"
                >
                  {t.auth.demoButton}
                </button>
              </div>
            ) : (
              <form onSubmit={handleCreate} className="space-y-3">
                <input
                  type="text"
                  required
                  placeholder={t.clinics.name}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-hairline dark:border-obsidian-border bg-alabaster dark:bg-obsidian-canvas text-sm"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    placeholder={t.clinics.city}
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-hairline dark:border-obsidian-border bg-alabaster dark:bg-obsidian-canvas text-sm"
                  />
                  <input
                    type="text"
                    required
                    placeholder={t.clinics.country}
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-hairline dark:border-obsidian-border bg-alabaster dark:bg-obsidian-canvas text-sm"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder={t.clinics.phone}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-hairline dark:border-obsidian-border bg-alabaster dark:bg-obsidian-canvas text-sm"
                  />
                  <input
                    type="email"
                    placeholder={t.clinics.email}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-hairline dark:border-obsidian-border bg-alabaster dark:bg-obsidian-canvas text-sm"
                  />
                </div>
                <input
                  type="text"
                  placeholder={t.clinics.address}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-hairline dark:border-obsidian-border bg-alabaster dark:bg-obsidian-canvas text-sm"
                />
                <label className="flex items-center justify-between text-xs font-bold text-slate-500">
                  <span>{t.clinics.accentColor}</span>
                  <input
                    type="color"
                    value={accentColor}
                    onChange={(e) => setAccentColor(e.target.value)}
                    className="w-10 h-8 rounded-lg cursor-pointer border border-hairline"
                  />
                </label>
                <button
                  type="submit"
                  disabled={saving}
                  className="w-full py-3 rounded-2xl bg-ops hover:bg-ops-bright disabled:opacity-50 text-white text-sm font-bold transition-colors"
                >
                  {t.clinics.registerBtn}
                </button>
              </form>
            )}
          </div>

          <div className="rounded-2xl bg-white dark:bg-obsidian-surface border border-hairline dark:border-obsidian-border p-5 shadow-sm space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-extrabold text-ink dark:text-white">{t.clinics.snippetTitle}</h3>
              <button
                type="button"
                onClick={() => handleCopy('snippet', integrationSnippet)}
                className="px-2.5 py-1 rounded-lg text-xs font-bold border border-hairline dark:border-obsidian-border hover:border-ops"
              >
                {copiedKey === 'snippet' ? t.clinics.copied : t.clinics.copy}
              </button>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300">{t.clinics.snippetSubtitle}</p>
            <pre dir="ltr" className="p-3.5 rounded-xl bg-ink text-slate-100 text-[11px] font-mono overflow-x-auto leading-relaxed">
              <code>{integrationSnippet}</code>
            </pre>
          </div>
        </section>
      </div>

      <ToastBanner message={toast} onClose={() => setToast(null)} />
    </div>
  );
}
