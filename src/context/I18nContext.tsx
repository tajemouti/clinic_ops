'use client';

import React, {
  createContext, useContext, useEffect, useMemo, useState,
} from 'react';
import { Locale, TRANSLATIONS, Translations } from '@/i18n/translations';

interface I18nContextValue {
  locale: Locale;
  isRtl: boolean;
  setLocale: (loc: Locale) => void;
  t: Translations;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('en');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    try {
      const savedLoc = localStorage.getItem('co_locale');
      if (savedLoc === 'en' || savedLoc === 'fr' || savedLoc === 'ar') {
        setLocaleState(savedLoc);
      }
      const savedTheme = localStorage.getItem('co_theme');
      if (savedTheme === 'dark') {
        setTheme('dark');
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem('co_locale', locale);
    } catch {
      // ignore storage errors
    }
  }, [locale]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem('co_theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const setLocale = (next: Locale) => setLocaleState(next);
  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  const value = useMemo<I18nContextValue>(() => ({
    locale,
    isRtl: locale === 'ar',
    setLocale,
    t: TRANSLATIONS[locale],
    theme,
    toggleTheme,
  }), [locale, theme]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
}
