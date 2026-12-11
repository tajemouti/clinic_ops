'use client';

import React from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { AdminAnalytics, localizeClinicName } from '@/types/clinicOps';
import { useI18n } from '@/context/I18nContext';

const STATUS_COLORS = ['#059669', '#4338CA', '#DC2626'];

export function AnalyticsCharts({ analytics }: { analytics: AdminAnalytics | null }) {
  const { t, locale } = useI18n();

  if (!analytics) return null;

  const statusData = [
    { name: t.dashboard.confirmed, value: analytics.counts_by_status.confirmed },
    { name: t.dashboard.completed, value: analytics.counts_by_status.completed },
    { name: t.dashboard.cancelled, value: analytics.counts_by_status.cancelled },
  ];

  const clinicData = analytics.by_clinic.map((c) => ({
    name: localizeClinicName(c, locale),
    bookings: c.bookings,
    revenue: c.revenue,
    doctors: c.doctors_count,
  }));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Specialty Revenue & Bookings */}
      <section className="lg:col-span-7 rounded-2xl bg-white dark:bg-obsidian-surface border border-hairline dark:border-obsidian-border p-5 shadow-sm space-y-4">
        <h2 className="text-base font-extrabold text-ink dark:text-white">{t.dashboard.specialtyChart}</h2>
        {analytics.by_specialty.length === 0 ? (
          <p className="text-sm text-slate-500 py-12 text-center">{t.dashboard.noData}</p>
        ) : (
          <div className="h-72 w-full" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analytics.by_specialty} margin={{ top: 8, right: 16, left: 0, bottom: 24 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" opacity={0.4} />
                <XAxis dataKey="specialty" tick={{ fontSize: 11 }} angle={-15} textAnchor="end" interval={0} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="revenue" name={t.dashboard.revenueLabel} fill="#4338CA" radius={[6, 6, 0, 0]} />
                <Bar dataKey="bookings" name={t.dashboard.bookings} fill="#059669" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </section>

      {/* Appointment Status Breakdown Donut */}
      <section className="lg:col-span-5 rounded-2xl bg-white dark:bg-obsidian-surface border border-hairline dark:border-obsidian-border p-5 shadow-sm space-y-4">
        <h2 className="text-base font-extrabold text-ink dark:text-white">{t.dashboard.statusChart}</h2>
        <div className="h-72 w-full" dir="ltr">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={statusData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={58}
                outerRadius={92}
                paddingAngle={4}
              >
                {statusData.map((entry, idx) => (
                  <Cell key={entry.name} fill={STATUS_COLORS[idx % STATUS_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Multi-Clinic Comparison */}
      <section className="lg:col-span-12 rounded-2xl bg-white dark:bg-obsidian-surface border border-hairline dark:border-obsidian-border p-5 shadow-sm space-y-4">
        <h2 className="text-base font-extrabold text-ink dark:text-white">{t.dashboard.clinicChart}</h2>
        {clinicData.length === 0 ? (
          <p className="text-sm text-slate-500 py-10 text-center">{t.dashboard.noData}</p>
        ) : (
          <div className="h-64 w-full" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={clinicData} margin={{ top: 8, right: 20, left: 0, bottom: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" opacity={0.4} />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="revenue" name={t.dashboard.revenueLabel} fill="#4F46E5" radius={[6, 6, 0, 0]} />
                <Bar dataKey="bookings" name={t.dashboard.bookings} fill="#D97706" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </section>
    </div>
  );
}
