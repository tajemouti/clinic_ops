'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { clinicOpsApi } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import { useI18n } from '@/context/I18nContext';
import { AdminAnalytics } from '@/types/clinicOps';
import { KpiCard } from '@/components/UiPrimitives';
import { AnalyticsCharts } from '@/components/AnalyticsCharts';

export default function DashboardPage() {
  const {
    user, selectedClinicSlug, demoAdminLogin, loading: authLoading,
  } = useAuth();
  const { t } = useI18n();

  const [analytics, setAnalytics] = useState<AdminAnalytics | null>(null);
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

  if (!user || user.role !== 'admin') {
    return (
      <div className="max-w-2xl mx-auto py-16 text-center space-y-6">
        <div className="rounded-3xl bg-white dark:bg-obsidian-surface border border-hairline dark:border-obsidian-border p-10 shadow-sm space-y-5">
          <img src="/favicon.svg" alt="ClinicOps" className="w-14 h-14 mx-auto rounded-2xl shadow-sm" />
          <h1 className="text-3xl font-extrabold text-ink dark:text-white">{t.dashboard.title}</h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">{t.dashboard.signInPrompt}</p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              disabled={authLoading}
              onClick={demoAdminLogin}
              className="px-6 py-3 rounded-2xl bg-ops hover:bg-ops-bright text-white font-bold text-sm shadow-sm transition-colors"
            >
              {t.auth.demoButton}
            </button>
            <Link
              href="/login"
              className="px-6 py-3 rounded-2xl border border-hairline dark:border-obsidian-border hover:border-ops font-bold text-sm"
            >
              {t.nav.login}
            </Link>
          </div>
        </div>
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
