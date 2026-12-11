'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { clinicOpsApi } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import { useI18n } from '@/context/I18nContext';
import {
  AdminReview,
  localizeClinicName,
  localizeDoctorField,
} from '@/types/clinicOps';

export default function ReviewsPage() {
  const { user, selectedClinicSlug, demoAdminLogin } = useAuth();
  const { t, locale } = useI18n();

  const [reviews, setReviews] = useState<AdminReview[]>([]);
  const [minRating, setMinRating] = useState<number>(0);
  const [loading, setLoading] = useState(false);

  const loadReviews = useCallback(async () => {
    if (!user || user.role !== 'admin') return;
    setLoading(true);
    try {
      const data = await clinicOpsApi.getAdminReviews(
        selectedClinicSlug || null,
        minRating || undefined,
      );
      setReviews(Array.isArray(data) ? data : []);
    } catch {
      setReviews([]);
    } finally {
      setLoading(false);
    }
  }, [user, selectedClinicSlug, minRating]);

  useEffect(() => {
    loadReviews();
  }, [loadReviews]);

  if (!user || user.role !== 'admin') {
    return (
      <div className="max-w-xl mx-auto py-14 text-center rounded-3xl bg-white dark:bg-obsidian-surface border border-hairline dark:border-obsidian-border p-8 space-y-4">
        <h1 className="text-2xl font-extrabold">{t.reviews.title}</h1>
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
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-ink dark:text-white">{t.reviews.title}</h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{t.reviews.subtitle}</p>
        </div>

        <select
          aria-label={t.reviews.allRatings}
          value={minRating}
          onChange={(e) => setMinRating(Number(e.target.value))}
          className="px-3.5 py-2 rounded-xl border border-hairline dark:border-obsidian-border bg-white dark:bg-obsidian-surface text-sm font-semibold"
        >
          <option value={0}>{t.reviews.allRatings}</option>
          <option value={5}>5 {t.reviews.starsAndUp}</option>
          <option value={4}>4 {t.reviews.starsAndUp}</option>
          <option value={3}>3 {t.reviews.starsAndUp}</option>
        </select>
      </div>

      {loading && reviews.length === 0 ? (
        <div className="space-y-3">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-28 rounded-2xl bg-white dark:bg-obsidian-surface animate-pulse" />
          ))}
        </div>
      ) : reviews.length === 0 ? (
        <div className="p-10 text-center rounded-2xl bg-white dark:bg-obsidian-surface border border-hairline dark:border-obsidian-border text-sm text-slate-500">
          {t.reviews.empty}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {reviews.map((rev) => (
            <article
              key={rev.id}
              className="rounded-2xl bg-white dark:bg-obsidian-surface border border-hairline dark:border-obsidian-border p-5 shadow-sm space-y-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-extrabold text-sm text-ink dark:text-white">
                    {rev.author_translations?.[locale] || rev.author_name}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {localizeDoctorField(rev.doctor, 'name', locale)} • {localizeClinicName(rev.clinic, locale)}
                  </p>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-300">
                  {'★'.repeat(rev.rating)}
                </span>
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {rev.comment_translations?.[locale] || rev.comment}
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
