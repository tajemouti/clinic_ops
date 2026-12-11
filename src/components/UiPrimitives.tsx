'use client';

import React, { useEffect, useState } from 'react';
import { onSlowRequestChange } from '@/lib/api';
import { useI18n } from '@/context/I18nContext';
import { ReservationStatus } from '@/types/clinicOps';

export function KpiCard({
  label,
  value,
  accent = 'indigo',
  sublabel,
}: {
  label: string;
  value: string | number;
  accent?: 'indigo' | 'emerald' | 'amber' | 'crimson';
  sublabel?: string;
}) {
  const accentClasses: Record<string, string> = {
    indigo: 'text-ops dark:text-ops-luminous bg-ops-tint dark:bg-ops/20',
    emerald: 'text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-900/30',
    amber: 'text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-900/30',
    crimson: 'text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-900/30',
  };

  return (
    <div className="rounded-2xl bg-white dark:bg-obsidian-surface border border-hairline dark:border-obsidian-border p-5 shadow-sm flex flex-col justify-between gap-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
          {label}
        </span>
        <span className={`w-2.5 h-2.5 rounded-full ${accentClasses[accent]}`} />
      </div>
      <div className="text-2xl sm:text-3xl font-extrabold font-mono tabular-nums text-ink dark:text-white">
        {value}
      </div>
      {sublabel && <div className="text-xs text-slate-500 dark:text-slate-400">{sublabel}</div>}
    </div>
  );
}

export function StatusBadge({ status }: { status: ReservationStatus | string }) {
  const { t } = useI18n();
  const styles: Record<string, string> = {
    confirmed: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-300 dark:border-emerald-800/50',
    completed: 'bg-ops-tint text-ops border-ops/20 dark:bg-ops/20 dark:text-ops-luminous dark:border-ops/40',
    cancelled: 'bg-red-50 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-300 dark:border-red-800/50',
  };
  const labels: Record<string, string> = {
    confirmed: t.queue.statusConfirmed,
    completed: t.queue.statusCompleted,
    cancelled: t.queue.statusCancelled,
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border whitespace-nowrap ${styles[status] || styles.confirmed}`}>
      {labels[status] || status}
    </span>
  );
}

export function WakeUpBanner() {
  const { t } = useI18n();
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => onSlowRequestChange((isSlow) => {
    setVisible(isSlow);
    if (!isSlow) setDismissed(false);
  }), []);

  if (!visible || dismissed) return null;

  return (
    <div
      role="status"
      className="bg-ops-tint dark:bg-obsidian-surface border-b border-ops/30 px-4 py-3"
    >
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-sm">
        <div className="flex items-center gap-3">
          <span className="inline-block w-3 h-3 rounded-full bg-ops animate-ping shrink-0" />
          <div>
            <p className="font-bold text-ops dark:text-ops-luminous">{t.wakeUp.title}</p>
            <p className="text-xs text-slate-600 dark:text-slate-300">{t.wakeUp.body}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          className="px-3 py-1 rounded-lg text-xs font-bold border border-ops/30 text-ops dark:text-ops-luminous hover:bg-white/60 dark:hover:bg-obsidian-border"
        >
          {t.wakeUp.dismiss}
        </button>
      </div>
    </div>
  );
}

export function ToastBanner({ message, onClose }: { message: string | null; onClose: () => void }) {
  if (!message) return null;
  return (
    <div className="fixed bottom-5 end-5 z-50 max-w-sm rounded-2xl bg-ink dark:bg-ops text-white px-4 py-3 shadow-xl flex items-center justify-between gap-3 text-sm font-semibold">
      <span>{message}</span>
      <button
        type="button"
        onClick={onClose}
        aria-label="Dismiss notification"
        className="text-white/80 hover:text-white text-xs font-bold"
      >
        ✕
      </button>
    </div>
  );
}
