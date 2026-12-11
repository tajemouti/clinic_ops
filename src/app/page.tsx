'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { clinicOpsApi } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import { useI18n } from '@/context/I18nContext';
import { AdminAnalytics } from '@/types/clinicOps';
import { KpiCard } from '@/components/UiPrimitives';
import { AnalyticsCharts } from '@/components/AnalyticsCharts';

interface PublicStats {
  doctors_count: number;
  specialties_count: number;
  cities_count: number;
  appointments_count: number;
  reviews_count: number;
  average_rating: number;
}

export default function DashboardPage() {
  const {
    user, clinics, selectedClinicSlug, demoAdminLogin, loading: authLoading, error: authError,
  } = useAuth();
  const { t } = useI18n();

  const [analytics, setAnalytics] = useState<AdminAnalytics | null>(null);
  const [publicStats, setPublicStats] = useState<PublicStats | null>(null);
  const [syncing, setSyncing] = useState(false);
  const [lastSync, setLastSync] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const loadAnalytics = useCallback(async () => {
    if (!user || user.role !== 'admin') return;
    setSyncing(true);
    setError(null);
    try {
      const data = await clinicOpsApi.getAnalytics(selectedClinicSlug || null);
      setAnalytics(data);
      setLastSync(new Date().toLocaleTimeString());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load analytics');
    } finally {
      setSyncing(false);
    }
  }, [user, selectedClinicSlug]);

  useEffect(() => {
    loadAnalytics();
  }, [loadAnalytics]);

  // Fetch public live network stats when signed out (no auth required)
  useEffect(() => {
    if (user?.role === 'admin') return;
    clinicOpsApi
      .getPublicStats(selectedClinicSlug || null)
      .then((data) => setPublicStats(data))
      .catch(() => null);
  }, [user, selectedClinicSlug]);

  if (!user || user.role !== 'admin') {
    const capabilities = [
      { title: t.dashboard.capQueueTitle, desc: t.dashboard.capQueueDesc, accent: 'bg-emerald-500' },
      { title: t.dashboard.capAnalyticsTitle, desc: t.dashboard.capAnalyticsDesc, accent: 'bg-ops' },
      { title: t.dashboard.capDoctorsTitle, desc: t.dashboard.capDoctorsDesc, accent: 'bg-amber-500' },
      { title: t.dashboard.capInteropTitle, desc: t.dashboard.capInteropDesc, accent: 'bg-sky-500' },
    ];

    return (
      <div className="space-y-8">
        {/* Executive Hero Banner */}
        <section className="rounded-3xl bg-white dark:bg-obsidian-surface border border-hairline dark:border-obsidian-border p-7 sm:p-10 shadow-sm">
          <div className="max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-ops-tint dark:bg-ops/20 text-ops dark:text-ops-luminous">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              {t.dashboard.heroBadge}
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-ink dark:text-white leading-tight">
              {t.dashboard.heroTitle}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {t.dashboard.heroSubtitle}
            </p>

            {authError && (
              <div role="alert" className="p-3.5 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/40 text-xs font-semibold text-red-700 dark:text-red-300">
                {authError}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                disabled={authLoading}
                onClick={demoAdminLogin}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-ops hover:bg-ops-bright disabled:opacity-60 text-white font-bold text-sm shadow-sm transition-colors"
              >
                {authLoading && <span className="w-4 h-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />}
                {authLoading ? t.auth.connecting : t.auth.demoButton}
              </button>
              <Link
                href="/login"
                className="px-5 py-3 rounded-2xl border border-hairline dark:border-obsidian-border hover:border-ops font-bold text-sm transition-colors"
              >
                {t.nav.login}
              </Link>
              <Link
                href="/login?mode=signup"
                className="px-5 py-3 rounded-2xl bg-ops-tint dark:bg-ops/20 text-ops dark:text-ops-luminous hover:bg-ops/15 font-bold text-sm transition-colors"
              >
                {t.auth.signUpTab}
              </Link>
            </div>
          </div>
        </section>

        {/* Live Public Network Snapshot Strip */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <KpiCard
            label={t.dashboard.networkClinics}
            value={clinics.length || '—'}
            accent="indigo"
          />
          <KpiCard
            label={t.dashboard.activeDoctors}
            value={publicStats?.doctors_count ?? '—'}
            accent="emerald"
          />
          <KpiCard
            label={t.dashboard.networkSpecialties}
            value={publicStats?.specialties_count ?? '—'}
            accent="indigo"
          />
          <KpiCard
            label={t.dashboard.avgRating}
            value={publicStats ? `${publicStats.average_rating.toFixed(1)} ★` : '—'}
            accent="amber"
          />
        </section>

        {/* 4-Card Capabilities Preview Grid */}
        <section className="space-y-4">
          <h2 className="text-lg font-extrabold text-ink dark:text-white">{t.dashboard.capabilitiesTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {capabilities.map((cap) => (
              <article
                key={cap.title}
                className="rounded-2xl bg-white dark:bg-obsidian-surface border border-hairline dark:border-obsidian-border p-6 shadow-sm space-y-2.5"
              >
                <div className="flex items-center gap-2.5">
                  <span className={`w-2.5 h-2.5 rounded-full ${cap.accent}`} />
                  <h3 className="font-extrabold text-base text-ink dark:text-white">{cap.title}</h3>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{cap.desc}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 mb-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            {t.dashboard.liveSynced} {lastSync && `• ${lastSync}`}
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-ink dark:text-white">{t.dashboard.title}</h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{t.dashboard.subtitle}</p>
        </div>

        <button
          type="button"
          disabled={syncing}
          onClick={loadAnalytics}
          className="px-4 py-2.5 rounded-xl bg-ops hover:bg-ops-bright disabled:opacity-50 text-white text-sm font-bold shadow-sm transition-colors whitespace-nowrap"
        >
          {syncing ? t.dashboard.syncing : t.dashboard.syncNow}
        </button>
      </div>

      {error && (
        <div className="p-4 rounded-2xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/40 text-sm text-red-700 dark:text-red-300 font-semibold">
          {error}
        </div>
      )}

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
        <KpiCard
          label={t.dashboard.revenue}
          value={`$${(analytics?.estimated_revenue ?? 0).toLocaleString()}`}
          accent="indigo"
        />
        <KpiCard
          label={t.dashboard.confirmed}
          value={analytics?.counts_by_status.confirmed ?? 0}
          accent="emerald"
        />
        <KpiCard
          label={t.dashboard.completed}
          value={analytics?.counts_by_status.completed ?? 0}
          accent="indigo"
        />
        <KpiCard
          label={t.dashboard.cancelled}
          value={analytics?.counts_by_status.cancelled ?? 0}
          accent="crimson"
        />
        <KpiCard
          label={t.dashboard.activeDoctors}
          value={analytics?.active_doctors_count ?? 0}
          accent="emerald"
        />
        <KpiCard
          label={t.dashboard.avgRating}
          value={`${(analytics?.average_rating ?? 4.8).toFixed(1)} ★`}
          accent="amber"
        />
      </section>

      <AnalyticsCharts analytics={analytics} />
    </div>
  );
}
