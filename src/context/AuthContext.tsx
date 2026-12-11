'use client';

import React, {
  createContext, useCallback, useContext, useEffect, useMemo, useState,
} from 'react';
import { clinicOpsApi } from '@/lib/api';
import { Clinic, UserProfile } from '@/types/clinicOps';

interface AuthContextValue {
  user: UserProfile | null;
  token: string | null;
  loading: boolean;
  error: string | null;
  clinics: Clinic[];
  selectedClinicSlug: string;
  setSelectedClinicSlug: (slug: string) => void;
  refreshClinics: () => Promise<void>;
  login: (username: string, password: string) => Promise<boolean>;
  adminSignup: (payload: { name: string; username: string; email?: string; password: string }) => Promise<boolean>;
  demoAdminLogin: () => Promise<boolean>;
  clearError: () => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [clinics, setClinics] = useState<Clinic[]>([]);
  const [selectedClinicSlug, setSelectedClinicSlug] = useState<string>('');

  const refreshClinics = useCallback(async () => {
    try {
      const list = await clinicOpsApi.getClinics();
      setClinics(Array.isArray(list) ? list : []);
    } catch {
      // ignore if offline
    }
  }, []);

  useEffect(() => {
    try {
      const savedToken = localStorage.getItem('co_token');
      const savedUser = localStorage.getItem('co_user');
      if (savedToken && savedUser) {
        setToken(savedToken);
        setUser(JSON.parse(savedUser) as UserProfile);
      }
    } catch {
      // ignore storage errors
    }
    refreshClinics();
  }, [refreshClinics]);

  const persistSession = (nextToken: string, nextUser: UserProfile) => {
    setToken(nextToken);
    setUser(nextUser);
    try {
      localStorage.setItem('co_token', nextToken);
      localStorage.setItem('co_user', JSON.stringify(nextUser));
    } catch {
      // ignore storage errors
    }
  };

  const login = useCallback(async (username: string, password: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await clinicOpsApi.login(username, password);
      persistSession(data.token, data.user);
      await refreshClinics();
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
      return false;
    } finally {
      setLoading(false);
    }
  }, [refreshClinics]);

  const demoAdminLogin = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await clinicOpsApi.adminDemoLogin();
      persistSession(data.token, data.user);
      await refreshClinics();
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Demo login failed');
      return false;
    } finally {
      setLoading(false);
    }
  }, [refreshClinics]);

  const adminSignup = useCallback(async (payload: { name: string; username: string; email?: string; password: string }) => {
    setLoading(true);
    setError(null);
    try {
      const data = await clinicOpsApi.adminSignup(payload);
      persistSession(data.token, data.user);
      await refreshClinics();
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed');
      return false;
    } finally {
      setLoading(false);
    }
  }, [refreshClinics]);

  const clearError = useCallback(() => setError(null), []);

  const logout = useCallback(() => {
    setToken(null);
    setUser(null);
    setError(null);
    try {
      localStorage.removeItem('co_token');
      localStorage.removeItem('co_user');
    } catch {
      // ignore storage errors
    }
  }, []);

  const value = useMemo<AuthContextValue>(() => ({
    user,
    token,
    loading,
    error,
    clinics,
    selectedClinicSlug,
    setSelectedClinicSlug,
    refreshClinics,
    login,
    adminSignup,
    demoAdminLogin,
    clearError,
    logout,
  }), [user, token, loading, error, clinics, selectedClinicSlug, refreshClinics, login, adminSignup, demoAdminLogin, clearError, logout]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
