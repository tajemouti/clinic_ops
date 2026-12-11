'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useI18n } from '@/context/I18nContext';

export default function LoginPage() {
  const router = useRouter();
  const {
    user, loading, error, login, demoAdminLogin,
  } = useAuth();
  const { t } = useI18n();

  const [username, setUsername] = useState('clinic_admin');
  const [password, setPassword] = useState('');

  useEffect(() => {
    if (user) {
      router.replace('/');
    }
  }, [user, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await login(username.trim(), password);
    if (ok) router.replace('/');
  };

  const handleDemo = async () => {
    const ok = await demoAdminLogin();
    if (ok) router.replace('/');
  };

  return (
    <div className="max-w-md mx-auto py-10">
      <div className="rounded-3xl bg-white dark:bg-obsidian-surface border border-hairline dark:border-obsidian-border p-7 shadow-sm space-y-6">
        <div className="text-center space-y-2">
          <img src="/favicon.svg" alt="ClinicOps" className="w-12 h-12 mx-auto rounded-2xl shadow-sm" />
          <h1 className="text-2xl font-extrabold text-ink dark:text-white">{t.auth.title}</h1>
          <p className="text-xs text-slate-600 dark:text-slate-300">{t.auth.subtitle}</p>
        </div>

        <div className="space-y-2">
          <button
            type="button"
            disabled={loading}
            onClick={handleDemo}
            className="w-full py-3.5 px-4 rounded-2xl bg-ops hover:bg-ops-bright disabled:opacity-50 text-white font-bold text-sm shadow-sm transition-colors"
          >
            {t.auth.demoButton}
          </button>
          <p className="text-[11px] text-center text-slate-500 dark:text-slate-400">{t.auth.demoHint}</p>
        </div>

        <div className="relative flex items-center justify-center">
          <div className="border-t border-hairline dark:border-obsidian-border w-full" />
          <span className="bg-white dark:bg-obsidian-surface px-3 text-[11px] text-slate-400 whitespace-nowrap">
            {t.auth.orDivider}
          </span>
          <div className="border-t border-hairline dark:border-obsidian-border w-full" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <input
            type="text"
            required
            placeholder={t.auth.username}
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-hairline dark:border-obsidian-border bg-alabaster dark:bg-obsidian-canvas text-sm"
          />
          <input
            type="password"
            required
            placeholder={t.auth.password}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-hairline dark:border-obsidian-border bg-alabaster dark:bg-obsidian-canvas text-sm"
          />

          {error && <p className="text-xs font-semibold text-red-600 dark:text-red-400">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-2xl border border-hairline dark:border-obsidian-border hover:border-ops font-bold text-sm transition-colors"
          >
            {t.auth.signIn}
          </button>
        </form>
      </div>
    </div>
  );
}
