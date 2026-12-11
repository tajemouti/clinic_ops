'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useI18n } from '@/context/I18nContext';
import { useAuth } from '@/context/AuthContext';
import { Locale } from '@/i18n/translations';
import { localizeUserName } from '@/types/clinicOps';

export interface NavItem {
  key: string;
  href: string;
  label: string;
  iconPath: string;
}

export function MobileDrawer({
  open,
  onClose,
  navItems,
}: {
  open: boolean;
  onClose: () => void;
  navItems: NavItem[];
}) {
  const pathname = usePathname();
  const {
    locale, isRtl, setLocale, t, theme, toggleTheme,
  } = useI18n();
  const {
    user, loading, demoAdminLogin, logout,
  } = useAuth();

  useEffect(() => {
    onClose();
  }, [pathname, onClose]);

  useEffect(() => {
    if (!open) return undefined;
    document.body.classList.add('overflow-hidden');
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.classList.remove('overflow-hidden');
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const closedTransform = isRtl ? 'translate-x-full' : '-translate-x-full';

  return (
    <div
      aria-hidden={!open}
      className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-300 ${
        open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
    >
      <div
        role="presentation"
        onClick={onClose}
        className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className={`fixed top-0 bottom-0 ${isRtl ? 'right-0 border-l' : 'left-0 border-r'} w-80 max-w-[85vw] bg-white dark:bg-obsidian-surface border-hairline dark:border-obsidian-border shadow-2xl flex flex-col transform transition-transform duration-300 ease-out ${
          open ? 'translate-x-0' : closedTransform
        }`}
      >
        <div className="flex items-center justify-between px-5 h-16 border-b border-hairline dark:border-obsidian-border shrink-0">
          <Link href="/" onClick={onClose} className="flex items-center gap-2.5">
            <img src="/favicon.svg" alt="ClinicOps" className="w-8 h-8 rounded-xl shadow-sm" />
            <span dir="ltr" className="text-base font-extrabold tracking-tight text-ink dark:text-white">
              Clinic<span className="text-ops dark:text-ops-luminous">Ops</span>
            </span>
          </Link>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="p-2 rounded-xl border border-hairline dark:border-obsidian-border text-slate-600 dark:text-slate-300 hover:border-red-500 hover:text-red-500 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-4 py-4 space-y-1.5">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  active
                    ? 'bg-ops/15 text-ops dark:text-ops-luminous'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-alabaster dark:hover:bg-obsidian-canvas'
                }`}
              >
                <svg className="w-5 h-5 shrink-0 opacity-80" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d={item.iconPath} />
                </svg>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-hairline dark:border-obsidian-border space-y-3 bg-alabaster/70 dark:bg-obsidian-canvas/70 shrink-0">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">{t.nav.language}</span>
            <div className="flex items-center rounded-xl border border-hairline dark:border-obsidian-border bg-white dark:bg-obsidian-surface p-0.5 text-xs font-bold">
              {([
                { code: 'en', label: 'EN' },
                { code: 'fr', label: 'FR' },
                { code: 'ar', label: 'عربي' },
              ] as { code: Locale; label: string }[]).map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => setLocale(lang.code)}
                  className={`px-2.5 py-1 rounded-lg transition-colors ${
                    locale === lang.code
                      ? 'bg-ops text-white'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-hairline dark:border-obsidian-border bg-white dark:bg-obsidian-surface text-xs font-bold"
          >
            <span>{theme === 'dark' ? t.nav.lightMode : t.nav.darkMode}</span>
            <span className="text-ops dark:text-ops-luminous">{theme === 'dark' ? '☀' : '☾'}</span>
          </button>

          {user ? (
            <div className="space-y-2 pt-1">
              <div className="px-3.5 py-2 rounded-xl bg-ops-tint dark:bg-ops/20 text-ops dark:text-ops-luminous text-xs font-bold text-center">
                {localizeUserName(user, locale)}
              </div>
              <button
                type="button"
                onClick={() => {
                  logout();
                  onClose();
                }}
                className="w-full py-2.5 rounded-xl border border-red-400/50 text-red-600 dark:text-red-400 text-sm font-bold hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
              >
                {t.nav.logout}
              </button>
            </div>
          ) : (
            <div className="space-y-2 pt-1">
              <button
                type="button"
                disabled={loading}
                onClick={async () => {
                  const ok = await demoAdminLogin();
                  if (ok) onClose();
                }}
                className="w-full py-2.5 rounded-xl bg-ops hover:bg-ops-bright disabled:opacity-60 text-white text-sm font-bold transition-colors"
              >
                {loading ? t.auth.connecting : t.nav.demoAdmin}
              </button>
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/login"
                  onClick={onClose}
                  className="py-2 text-center rounded-xl border border-hairline dark:border-obsidian-border bg-white dark:bg-obsidian-surface text-xs font-bold"
                >
                  {t.nav.login}
                </Link>
                <Link
                  href="/login?mode=signup"
                  onClick={onClose}
                  className="py-2 text-center rounded-xl bg-ops-tint dark:bg-ops/20 text-ops dark:text-ops-luminous text-xs font-bold"
                >
                  {t.nav.signup}
                </Link>
              </div>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
