'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { API_BASE_URL, clinicOpsApi, getStoredToken } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import { useI18n } from '@/context/I18nContext';
import {
  Reservation,
  ReservationStatus,
  localizeClinicName,
  localizeDoctorField,
  localizeUserName,
} from '@/types/clinicOps';
import { StatusBadge, ToastBanner } from '@/components/UiPrimitives';
import { RescheduleModal } from '@/components/RescheduleModal';

export default function QueuePage() {
  const {
    user, selectedClinicSlug, demoAdminLogin,
  } = useAuth();
  const { t, locale } = useI18n();

  const [items, setItems] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [visitTypeFilter, setVisitTypeFilter] = useState('');
  const [dateFilter, setDateFilter] = useState('');
  const [rescheduleTarget, setRescheduleTarget] = useState<Reservation | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const handleStatusChange = async (id: number, status: ReservationStatus) => {
    try {
      const updated = await clinicOpsApi.updateReservation(id, { status });
      setItems((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
      setToast(`${t.queue.status}: ${status}`);
    } catch (err) {
      setToast(err instanceof Error ? err.message : 'Status update failed');
    }
  };

  const token = getStoredToken();

  const loadQueue = useCallback(async () => {
    if (!user || user.role !== 'admin') return;
    setLoading(true);
    try {
      const data = await clinicOpsApi.getAdminReservations({
        clinicSlug: selectedClinicSlug || null,
        status: statusFilter || undefined,
        visit_type: visitTypeFilter || undefined,
        search: search.trim() || undefined,
        date: dateFilter || undefined,
      });
      setItems(Array.isArray(data) ? data : []);
    } catch (err) {
      setToast(err instanceof Error ? err.message : 'Failed to load queue');
    } finally {
      setLoading(false);
    }
  }, [user, selectedClinicSlug, statusFilter, visitTypeFilter, search, dateFilter]);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadQueue();
    }, 180);
    return () => clearTimeout(timer);
  }, [loadQueue]);

  if (!user || user.role !== 'admin') {
    return (
      <div className="max-w-xl mx-auto py-14 text-center rounded-3xl bg-white dark:bg-obsidian-surface border border-hairline dark:border-obsidian-border p-8 space-y-4">
        <h1 className="text-2xl font-extrabold">{t.queue.title}</h1>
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

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-ink dark:text-white">{t.queue.title}</h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{t.queue.subtitle}</p>
      </div>

      {/* Multi-Filter Bar */}
      <section className="rounded-2xl bg-white dark:bg-obsidian-surface border border-hairline dark:border-obsidian-border p-4 shadow-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={t.queue.searchPlaceholder}
          className="px-3.5 py-2 rounded-xl border border-hairline dark:border-obsidian-border bg-alabaster dark:bg-obsidian-canvas text-sm"
        />

        <select
          aria-label={t.queue.allStatuses}
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2 rounded-xl border border-hairline dark:border-obsidian-border bg-alabaster dark:bg-obsidian-canvas text-sm"
        >
          <option value="">{t.queue.allStatuses}</option>
          <option value="confirmed">{t.queue.statusConfirmed}</option>
          <option value="completed">{t.queue.statusCompleted}</option>
          <option value="cancelled">{t.queue.statusCancelled}</option>
        </select>

        <select
          aria-label={t.queue.allVisitTypes}
          value={visitTypeFilter}
          onChange={(e) => setVisitTypeFilter(e.target.value)}
          className="px-3 py-2 rounded-xl border border-hairline dark:border-obsidian-border bg-alabaster dark:bg-obsidian-canvas text-sm"
        >
          <option value="">{t.queue.allVisitTypes}</option>
          <option value="in_person">{t.queue.inPerson}</option>
          <option value="telehealth">{t.queue.telehealth}</option>
        </select>

        <input
          type="date"
          value={dateFilter}
          onChange={(e) => setDateFilter(e.target.value)}
          className="px-3 py-2 rounded-xl border border-hairline dark:border-obsidian-border bg-alabaster dark:bg-obsidian-canvas text-sm font-mono"
        />
      </section>

      {/* Queue Table */}
      <section className="rounded-2xl bg-white dark:bg-obsidian-surface border border-hairline dark:border-obsidian-border shadow-sm overflow-x-auto">
        {loading && items.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500 animate-pulse">{t.dashboard.syncing}</div>
        ) : items.length === 0 ? (
          <div className="p-10 text-center text-sm text-slate-500">{t.queue.empty}</div>
        ) : (
          <table className="w-full text-sm text-start border-collapse">
            <thead>
              <tr className="border-b border-hairline dark:border-obsidian-border bg-alabaster dark:bg-obsidian-canvas text-xs uppercase tracking-wide text-slate-500">
                <th className="py-3 px-4 text-start">{t.queue.patient}</th>
                <th className="py-3 px-4 text-start">{t.queue.doctor}</th>
                <th className="py-3 px-4 text-start">{t.queue.clinic}</th>
                <th className="py-3 px-4 text-start">{t.queue.schedule}</th>
                <th className="py-3 px-4 text-start">{t.queue.visitType}</th>
                <th className="py-3 px-4 text-start">{t.queue.status}</th>
                <th className="py-3 px-4 text-start">{t.queue.actions}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline dark:divide-obsidian-border">
              {items.map((res) => (
                <tr key={res.id} className="hover:bg-alabaster/60 dark:hover:bg-obsidian-canvas/50 transition-colors">
                  <td className="py-3.5 px-4 font-semibold">
                    {localizeUserName(res.patient, locale) || res.patient_name || `#${res.user_id}`}
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="font-semibold">{localizeDoctorField(res.doctor, 'name', locale) || res.doctor_name}</div>
                    <div className="text-xs text-slate-500">{localizeDoctorField(res.doctor, 'specialization', locale)}</div>
                  </td>
                  <td className="py-3.5 px-4 text-xs font-semibold">
                    {localizeClinicName(res.clinic, locale)}
                  </td>
                  <td className="py-3.5 px-4 font-mono tabular-nums text-xs whitespace-nowrap">
                    {res.date} • {res.time_slot}
                  </td>
                  <td className="py-3.5 px-4 text-xs">
                    <span className="px-2 py-0.5 rounded-lg bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-300 font-semibold whitespace-nowrap">
                      {res.visit_type === 'telehealth' ? t.queue.telehealth : t.queue.inPerson}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <StatusBadge status={res.status} />
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {res.status !== 'confirmed' && (
                        <button
                          type="button"
                          onClick={() => handleStatusChange(res.id, 'confirmed')}
                          className="px-2.5 py-1 rounded-lg text-xs font-bold bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-900/30 dark:text-emerald-300"
                        >
                          {t.queue.confirm}
                        </button>
                      )}
                      {res.status === 'confirmed' && (
                        <button
                          type="button"
                          onClick={() => handleStatusChange(res.id, 'completed')}
                          className="px-2.5 py-1 rounded-lg text-xs font-bold bg-ops-tint text-ops hover:bg-ops/20 dark:bg-ops/20 dark:text-ops-luminous"
                        >
                          {t.queue.complete}
                        </button>
                      )}
                      {res.status !== 'cancelled' && (
                        <button
                          type="button"
                          onClick={() => handleStatusChange(res.id, 'cancelled')}
                          className="px-2.5 py-1 rounded-lg text-xs font-bold bg-red-50 text-red-700 hover:bg-red-100 dark:bg-red-900/30 dark:text-red-300"
                        >
                          {t.queue.cancel}
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setRescheduleTarget(res)}
                        className="px-2.5 py-1 rounded-lg text-xs font-bold border border-hairline dark:border-obsidian-border hover:border-ops"
                      >
                        {t.queue.reschedule}
                      </button>
                      <a
                        href={`${API_BASE_URL}/api/v1/reservations/${res.id}/calendar.ics?token=${encodeURIComponent(token || '')}`}
                        className="px-2 py-1 rounded-lg text-xs font-mono font-bold border border-ops/30 text-ops dark:text-ops-luminous hover:bg-ops-tint dark:hover:bg-ops/20"
                      >
                        {t.queue.calendar}
                      </a>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      <RescheduleModal
        reservation={rescheduleTarget}
        onClose={() => setRescheduleTarget(null)}
        onSaved={(updated) => {
          setItems((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
          setToast(t.queue.save);
        }}
      />

      <ToastBanner message={toast} onClose={() => setToast(null)} />
    </div>
  );
}
