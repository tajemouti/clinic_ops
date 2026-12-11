'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useI18n } from '@/context/I18nContext';
import { useAuth } from '@/context/AuthContext';
import { Locale } from '@/i18n/translations';
import { localizeClinicName, localizeUserName } from '@/types/clinicOps';
import { MobileDrawer, NavItem } from '@/components/MobileDrawer';
import { WakeUpBanner, ToastBanner } from '@/components/UiPrimitives';
import { Footer } from '@/components/Footer';

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const {
    locale, setLocale, t, theme, toggleTheme,
  } = useI18n();
  const {
    user, loading, error, clearError, clinics, selectedClinicSlug, setSelectedClinicSlug, demoAdminLogin, logout,
  } = useAuth();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  useEffect(() => {
    if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
      navigator.serviceWorker.register('/sw.js').catch(() => null);
    }
  }, []);

  const navItems: NavItem[] = [
    {
      key: 'overview',
      href: '/',
      label: t.nav.overview,
      iconPath: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6',
    },
    {
      key: 'queue',
      href: '/queue',
      label: t.nav.queue,
      iconPath: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4',
    },
    {
      key: 'doctors',
      href: '/doctors',
      label: t.nav.doctors,
      iconPath: 'M17 20h5v-2a4 4 0 00-4-4h-1m-4 6H2v-2a4 4 0 014-4h7a4 4 0 014 4v2zM9 10a4 4 0 100-8 4 4 0 000 8z',
    },
    {
      key: 'clinics',
      href: '/clinics',
      label: t.nav.clinics,
      iconPath: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4',
    },
    {
      key: 'reviews',
      href: '/reviews',
      label: t.nav.reviews,
      iconPath: 'M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-alabaster dark:bg-obsidian-canvas text-ink dark:text-slate-100">
      <header className="sticky top-0 z-40 border-b border-hairline dark:border-obsidian-border bg-white/95 dark:bg-obsidian-surface/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Link href="/" className="flex items-center gap-2 shrink-0 whitespace-nowrap">
              <img src="/favicon.svg" alt="ClinicOps" className="w-8 h-8 rounded-xl shadow-sm shrink-0" />
              <span dir="ltr" className="text-lg font-extrabold tracking-tight text-ink dark:text-white whitespace-nowrap">
                Clinic<span className="text-ops dark:text-ops-luminous">Ops</span>
              </span>
            </Link>

            <nav className="hidden lg:flex items-center gap-1 ms-2">
              {navItems.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`px-3 py-1.5 rounded-xl text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'bg-ops text-white shadow-sm'
                        : 'text-slate-700 dark:text-slate-200 hover:bg-ops-tint dark:hover:bg-obsidian-border'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* Multi-Clinic Network Switcher */}
            <select
              aria-label={t.nav.allClinics}
              value={selectedClinicSlug}
              onChange={(e) => setSelectedClinicSlug(e.target.value)}
              className="max-w-[175px] px-2.5 py-1.5 rounded-xl border border-hairline dark:border-obsidian-border bg-alabaster dark:bg-obsidian-canvas text-xs font-semibold truncate"
            >
              <option value="">{t.nav.allClinics}</option>
              {clinics.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {localizeClinicName(c, locale)}
                </option>
              ))}
            </select>

            <div className="hidden sm:flex items-center rounded-xl border border-hairline dark:border-obsidian-border bg-alabaster dark:bg-obsidian-canvas p-0.5 text-xs font-bold shrink-0">
              {([
                { code: 'en', label: 'EN' },
                { code: 'fr', label: 'FR' },
                { code: 'ar', label: 'عربي' },
              ] as { code: Locale; label: string }[]).map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => setLocale(lang.code)}
                  className={`px-2 py-1 rounded-lg whitespace-nowrap transition-colors ${
                    locale === lang.code
                      ? 'bg-ops text-white'
                      : 'text-slate-600 dark:text-slate-300 hover:text-ops'
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="p-2 rounded-xl border border-hairline dark:border-obsidian-border bg-alabaster dark:bg-obsidian-canvas text-slate-700 dark:text-ops-luminous hover:border-ops transition-colors shrink-0"
            >
              {theme === 'dark' ? (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2m0 14v2m9-9h-2M5 12H3m15.364 6.364l-1.414-1.414M7.05 7.05L5.636 5.636m12.728 0l-1.414 1.414M7.05 16.95l-1.414 1.414M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
                </svg>
              )}
            </button>

            {user ? (
              <div className="hidden md:flex items-center gap-2 shrink-0">
                <span className="px-2.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap bg-ops-tint dark:bg-ops/20 text-ops dark:text-ops-luminous">
                  {localizeUserName(user, locale)}
                </span>
                <button
                  type="button"
                  onClick={logout}
                  className="px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap border border-hairline dark:border-obsidian-border hover:border-red-500 hover:text-red-500 transition-colors"
                >
                  {t.nav.logout}
                </button>
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  disabled={loading}
                  onClick={demoAdminLogin}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap bg-ops hover:bg-ops-bright disabled:opacity-60 text-white transition-colors"
                >
                  {loading && <span className="w-3 h-3 rounded-full border-2 border-white/40 border-t-white animate-spin" />}
                  {loading ? t.auth.connecting : t.nav.demoAdmin}
                </button>
                <Link
                  href="/login"
                  className="px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap border border-hairline dark:border-obsidian-border hover:border-ops transition-colors"
                >
                  {t.nav.login}
                </Link>
                <Link
                  href="/login?mode=signup"
                  className="px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap bg-ops-tint dark:bg-ops/20 text-ops dark:text-ops-luminous hover:bg-ops/15 transition-colors"
                >
                  {t.nav.signup}
                </Link>
              </div>
            )}

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden p-2 rounded-xl border border-hairline dark:border-obsidian-border bg-alabaster dark:bg-obsidian-canvas"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <WakeUpBanner />
      <MobileDrawer open={drawerOpen} onClose={closeDrawer} navItems={navItems} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-7">
        {children}
      </main>

      <Footer />
      <ToastBanner message={error} onClose={clearError} />
    </div>
  );
}
