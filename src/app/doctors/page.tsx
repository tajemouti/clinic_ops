'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { clinicOpsApi } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import { useI18n } from '@/context/I18nContext';
import {
  DEFAULT_DOCTOR_PORTRAIT,
  Doctor,
  localizeClinicName,
  localizeDoctorField,
  resolveDoctorPhoto,
} from '@/types/clinicOps';
import { ToastBanner } from '@/components/UiPrimitives';
import { DoctorFormModal } from '@/components/DoctorFormModal';

export default function DoctorsPage() {
  const {
    user, clinics, selectedClinicSlug, demoAdminLogin,
  } = useAuth();
  const { t, locale } = useI18n();

  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState<'active' | 'archived'>('active');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingDoctor, setEditingDoctor] = useState<Doctor | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const loadDoctors = useCallback(async () => {
    if (!user || user.role !== 'admin') return;
    setLoading(true);
    try {
      const data = await clinicOpsApi.getAdminDoctors(selectedClinicSlug || null);
      setDoctors(Array.isArray(data) ? data : []);
    } catch (err) {
      setToast(err instanceof Error ? err.message : 'Failed to load doctors');
    } finally {
      setLoading(false);
    }
  }, [user, selectedClinicSlug]);

  useEffect(() => {
    loadDoctors();
  }, [loadDoctors]);

  const handleArchiveToggle = async (doc: Doctor) => {
    try {
      const updated = doc.removed
        ? await clinicOpsApi.restoreDoctor(doc.id)
        : await clinicOpsApi.archiveDoctor(doc.id);
      setDoctors((prev) => prev.map((d) => (d.id === updated.id ? updated : d)));
      setToast(updated.removed ? t.doctors.archivedBadge : t.doctors.activeBadge);
    } catch (err) {
      setToast(err instanceof Error ? err.message : 'Action failed');
    }
  };

  if (!user || user.role !== 'admin') {
    return (
      <div className="max-w-xl mx-auto py-14 text-center rounded-3xl bg-white dark:bg-obsidian-surface border border-hairline dark:border-obsidian-border p-8 space-y-4">
        <h1 className="text-2xl font-extrabold">{t.doctors.title}</h1>
        <p className="text-sm text-slate-600 dark:text-slate-300">{t.dashboard.signInPrompt}</p>
        <button
          type="button"
          onClick={demoAdminLogin}
          className="px-6 py-3 rounded-2xl bg-ops hover:bg-ops-bright text-white font-bold text-sm"
        >
          {t.auth.demoButton}
        </button>
      </div>
    );
  }

  const visibleDoctors = doctors.filter((d) => (tab === 'archived' ? d.removed : !d.removed));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-ink dark:text-white">{t.doctors.title}</h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{t.doctors.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditingDoctor(null);
            setModalOpen(true);
          }}
          className="px-4 py-2.5 rounded-xl bg-ops hover:bg-ops-bright text-white text-sm font-bold shadow-sm transition-colors"
        >
          + {t.doctors.addDoctor}
        </button>
      </div>

      <div className="flex items-center gap-2 border-b border-hairline dark:border-obsidian-border pb-3">
        <button
          type="button"
          onClick={() => setTab('active')}
          className={`px-4 py-2 rounded-xl text-sm font-bold transition-colors ${
            tab === 'active'
              ? 'bg-ops text-white'
              : 'text-slate-600 dark:text-slate-300 hover:bg-ops-tint dark:hover:bg-obsidian-border'
          }`}
        >
          {t.doctors.activeTab} ({doctors.filter((d) => !d.removed).length})
        </button>
        <button
          type="button"
          onClick={() => setTab('archived')}
          className={`px-4 py-2 rounded-xl text-sm font-bold transition-colors ${
            tab === 'archived'
              ? 'bg-ops text-white'
              : 'text-slate-600 dark:text-slate-300 hover:bg-ops-tint dark:hover:bg-obsidian-border'
          }`}
        >
          {t.doctors.archivedTab} ({doctors.filter((d) => d.removed).length})
        </button>
      </div>

      {loading && doctors.length === 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-44 rounded-2xl bg-white dark:bg-obsidian-surface animate-pulse" />
          ))}
        </div>
      ) : visibleDoctors.length === 0 ? (
        <div className="p-10 text-center rounded-2xl bg-white dark:bg-obsidian-surface border border-hairline dark:border-obsidian-border text-sm text-slate-500">
          {t.doctors.empty}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleDoctors.map((doc) => (
            <article
              key={doc.id}
              className="rounded-2xl bg-white dark:bg-obsidian-surface border border-hairline dark:border-obsidian-border p-5 shadow-sm flex flex-col justify-between gap-4"
            >
              <div className="flex items-start gap-4">
                <img
                  src={resolveDoctorPhoto(doc)}
                  alt={localizeDoctorField(doc, 'name', locale)}
                  onError={(e) => {
                    e.currentTarget.src = DEFAULT_DOCTOR_PORTRAIT;
                  }}
                  className="w-16 h-16 aspect-square rounded-2xl object-cover object-top border border-hairline dark:border-obsidian-border shrink-0"
                />
                <div className="min-w-0 flex-1 space-y-1">
                  <h2 className="font-extrabold text-base text-ink dark:text-white truncate">
                    {localizeDoctorField(doc, 'name', locale)}
                  </h2>
                  <p className="text-xs font-bold text-ops dark:text-ops-luminous">
                    {localizeDoctorField(doc, 'specialization', locale)}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {localizeClinicName(doc.clinic, locale)} • {localizeDoctorField(doc, 'city', locale)}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-hairline dark:border-obsidian-border text-xs">
                <div className="font-mono tabular-nums font-bold text-slate-700 dark:text-slate-200">
                  ${Number(doc.fee || 0).toFixed(0)} • ★ {Number(doc.rating || 4.8).toFixed(1)}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingDoctor(doc);
                      setModalOpen(true);
                    }}
                    className="px-3 py-1.5 rounded-xl font-bold border border-hairline dark:border-obsidian-border hover:border-ops transition-colors"
                  >
                    {t.doctors.editDoctor}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleArchiveToggle(doc)}
                    className={`px-3 py-1.5 rounded-xl font-bold border transition-colors ${
                      doc.removed
                        ? 'border-emerald-500/40 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-900/20'
                        : 'border-red-400/40 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20'
                    }`}
                  >
                    {doc.removed ? t.doctors.restore : t.doctors.archive}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <DoctorFormModal
        open={modalOpen}
        doctor={editingDoctor}
        clinics={clinics}
        defaultClinicSlug={selectedClinicSlug}
        onClose={() => setModalOpen(false)}
        onSaved={(saved, isEdit) => {
          setDoctors((prev) => (isEdit ? prev.map((d) => (d.id === saved.id ? saved : d)) : [saved, ...prev]));
          setToast(t.doctors.save);
        }}
      />

      <ToastBanner message={toast} onClose={() => setToast(null)} />
    </div>
  );
}
