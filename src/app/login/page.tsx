'use client';

import React, { Suspense, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useI18n } from '@/context/I18nContext';

function AuthPortalContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    user, loading, error, clearError, login, adminSignup, demoAdminLogin,
  } = useAuth();
  const { t } = useI18n();

  const initialTab = searchParams.get('mode') === 'signup' ? 'signup' : 'signin';
  const [tab, setTab] = useState<'signin' | 'signup'>(initialTab);

  useEffect(() => {
    setTab(searchParams.get('mode') === 'signup' ? 'signup' : 'signin');
  }, [searchParams]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    if (user) {
      router.replace('/');
    }
  }, [user, router]);

  const switchTab = (next: 'signin' | 'signup') => {
    clearError();
    setTab(next);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = tab === 'signup'
      ? await adminSignup({
        name: name.trim(),
        username: username.trim(),
        email: email.trim() || undefined,
        password,
      })
      : await login(username.trim(), password);

    if (ok) router.replace('/');
  };

  const handleDemo = async () => {
    const ok = await demoAdminLogin();
    if (ok) router.replace('/');
  };

  return (
    <div className="max-w-md mx-auto py-8">
      <div className="rounded-3xl bg-white dark:bg-obsidian-surface border border-hairline dark:border-obsidian-border p-7 shadow-sm space-y-6">
        <div className="text-center space-y-2">
          <img src="/favicon.svg" alt="ClinicOps" className="w-12 h-12 mx-auto rounded-2xl shadow-sm" />
          <h1 className="text-2xl font-extrabold text-ink dark:text-white">{t.auth.title}</h1>
          <p className="text-xs text-slate-600 dark:text-slate-300">{t.auth.subtitle}</p>
        </div>

        {/* Sign In | Create Manager Account Tabs */}
        <div className="grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-alabaster dark:bg-obsidian-canvas border border-hairline dark:border-obsidian-border">
          <button
            type="button"
            onClick={() => switchTab('signin')}
            className={`py-2 px-3 rounded-xl text-xs font-bold transition-colors ${
              tab === 'signin'
                ? 'bg-ops text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-ops'
            }`}
          >
            {t.auth.signInTab}
          </button>
          <button
            type="button"
            onClick={() => switchTab('signup')}
            className={`py-2 px-3 rounded-xl text-xs font-bold transition-colors ${
              tab === 'signup'
                ? 'bg-ops text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-ops'
            }`}
          >
            {t.auth.signUpTab}
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          {tab === 'signup' && (
            <>
              <input
                type="text"
                required
                placeholder={t.auth.fullName}
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-hairline dark:border-obsidian-border bg-alabaster dark:bg-obsidian-canvas text-sm"
              />
              <input
                type="email"
                placeholder={t.auth.email}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-hairline dark:border-obsidian-border bg-alabaster dark:bg-obsidian-canvas text-sm"
              />
            </>
          )}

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
            minLength={6}
            placeholder={t.auth.password}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-hairline dark:border-obsidian-border bg-alabaster dark:bg-obsidian-canvas text-sm"
          />

          {error && (
            <div role="alert" className="p-3 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/40 text-xs font-semibold text-red-700 dark:text-red-300">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-2xl bg-ops hover:bg-ops-bright disabled:opacity-60 text-white font-bold text-sm shadow-sm transition-colors"
          >
            {loading && <span className="w-4 h-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />}
            {loading ? t.auth.connecting : (tab === 'signup' ? t.auth.createAccount : t.auth.signIn)}
          </button>

          <div className="text-center pt-1">
            <button
              type="button"
              onClick={() => switchTab(tab === 'signup' ? 'signin' : 'signup')}
              className="text-xs font-semibold text-ops dark:text-ops-luminous hover:underline"
            >
              {tab === 'signup' ? t.auth.hasAccountPrompt : t.auth.noAccountPrompt}
            </button>
          </div>
        </form>

        <div className="relative flex items-center justify-center">
          <div className="border-t border-hairline dark:border-obsidian-border w-full" />
          <span className="bg-white dark:bg-obsidian-surface px-3 text-[11px] text-slate-400 whitespace-nowrap">
            {t.auth.orDivider}
          </span>
          <div className="border-t border-hairline dark:border-obsidian-border w-full" />
        </div>

        <div className="space-y-2">
          <button
            type="button"
            disabled={loading}
            onClick={handleDemo}
            className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-2xl border-2 border-ops text-ops dark:text-ops-luminous hover:bg-ops-tint dark:hover:bg-ops/20 disabled:opacity-60 font-bold text-sm transition-colors"
          >
            {loading && <span className="w-4 h-4 rounded-full border-2 border-ops/40 border-t-ops animate-spin" />}
            {loading ? t.auth.connecting : t.auth.demoButton}
          </button>
          <p className="text-[11px] text-center text-slate-500 dark:text-slate-400">{t.auth.demoHint}</p>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="max-w-md mx-auto py-12 h-96 rounded-3xl bg-white dark:bg-obsidian-surface animate-pulse" />}>
      <AuthPortalContent />
    </Suspense>
  );
}
