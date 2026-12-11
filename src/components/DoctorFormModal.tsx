'use client';

import React, { useEffect, useRef, useState } from 'react';
import { clinicOpsApi } from '@/lib/api';
import { useI18n } from '@/context/I18nContext';
import {
  Clinic, DEFAULT_DOCTOR_PORTRAIT, Doctor, localizeClinicName,
} from '@/types/clinicOps';

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_RAW_BYTES = 5 * 1024 * 1024;

function compressImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 480;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas unavailable'));
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = () => reject(new Error('Invalid image'));
      img.src = String(reader.result);
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}

export function DoctorFormModal({
  open,
  doctor,
  clinics,
  defaultClinicSlug,
  onClose,
  onSaved,
}: {
  open: boolean;
  doctor: Doctor | null;
  clinics: Clinic[];
  defaultClinicSlug?: string;
  onClose: () => void;
  onSaved: (saved: Doctor, isEdit: boolean) => void;
}) {
  const { t, locale } = useI18n();
  const fileRef = useRef<HTMLInputElement | null>(null);

  const [photoMode, setPhotoMode] = useState<'upload' | 'url'>('upload');
  const [name, setName] = useState('');
  const [specialization, setSpecialization] = useState('');
  const [city, setCity] = useState('');
  const [fee, setFee] = useState('90');
  const [clinicId, setClinicId] = useState('');
  const [address, setAddress] = useState('');
  const [bio, setBio] = useState('');
  const [photo, setPhoto] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setError(null);
    if (doctor) {
      setName(doctor.name || '');
      setSpecialization(doctor.specialization || '');
      setCity(doctor.city || '');
      setFee(String(doctor.fee || 90));
      setClinicId(doctor.clinic_id ? String(doctor.clinic_id) : '');
      setAddress(doctor.clinic_address || '');
      setBio(doctor.bio || '');
      setPhoto(doctor.photo || '');
    } else {
      const matched = clinics.find((c) => c.slug === defaultClinicSlug) || clinics[0];
      setName('');
      setSpecialization('');
      setCity('');
      setFee('90');
      setClinicId(matched ? String(matched.id) : '');
      setAddress('');
      setBio('');
      setPhoto('');
    }
  }, [open, doctor, clinics, defaultClinicSlug]);

  if (!open) return null;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setError(null);
    if (!file) return;
    if (!ALLOWED_TYPES.includes(file.type)) {
      setError(t.doctors.uploadHint);
      return;
    }
    if (file.size > MAX_RAW_BYTES) {
      setError(t.doctors.uploadHint);
      return;
    }
    try {
      const dataUrl = await compressImage(file);
      setPhoto(dataUrl);
    } catch {
      setError('Image processing failed');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    const payload: Partial<Doctor> = {
      name: name.trim(),
      specialization: specialization.trim(),
      city: city.trim(),
      fee: Number(fee) || 90,
      clinic_id: clinicId ? Number(clinicId) : undefined,
      clinic_address: address.trim(),
      bio: bio.trim(),
      photo: photo.trim() || undefined,
    };
    try {
      const saved = doctor
        ? await clinicOpsApi.updateDoctor(doctor.id, payload)
        : await clinicOpsApi.createDoctor(payload);
      onSaved(saved, Boolean(doctor));
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save doctor');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-lg rounded-3xl bg-white dark:bg-obsidian-surface border border-hairline dark:border-obsidian-border p-6 space-y-4 shadow-2xl my-8"
      >
        <h3 className="text-xl font-extrabold text-ink dark:text-white">
          {doctor ? t.doctors.editDoctor : t.doctors.addDoctor}
        </h3>

        <input
          type="text"
          required
          placeholder={t.doctors.name}
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full px-3.5 py-2.5 rounded-xl border border-hairline dark:border-obsidian-border bg-alabaster dark:bg-obsidian-canvas text-sm"
        />

        <div className="grid grid-cols-2 gap-3">
          <input
            type="text"
            required
            placeholder={t.doctors.specialty}
            value={specialization}
            onChange={(e) => setSpecialization(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-hairline dark:border-obsidian-border bg-alabaster dark:bg-obsidian-canvas text-sm"
          />
          <input
            type="text"
            required
            placeholder={t.doctors.city}
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-hairline dark:border-obsidian-border bg-alabaster dark:bg-obsidian-canvas text-sm"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <input
            type="number"
            min={0}
            required
            placeholder={t.doctors.fee}
            value={fee}
            onChange={(e) => setFee(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-hairline dark:border-obsidian-border bg-alabaster dark:bg-obsidian-canvas text-sm font-mono"
          />
          <select
            aria-label={t.doctors.clinic}
            value={clinicId}
            onChange={(e) => setClinicId(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-hairline dark:border-obsidian-border bg-alabaster dark:bg-obsidian-canvas text-sm"
          >
            {clinics.map((c) => (
              <option key={c.id} value={c.id}>
                {localizeClinicName(c, locale)}
              </option>
            ))}
          </select>
        </div>

        <input
          type="text"
          required
          placeholder={t.doctors.address}
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          className="w-full px-3.5 py-2.5 rounded-xl border border-hairline dark:border-obsidian-border bg-alabaster dark:bg-obsidian-canvas text-sm"
        />

        <textarea
          rows={2}
          placeholder={t.doctors.bio}
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          className="w-full px-3.5 py-2.5 rounded-xl border border-hairline dark:border-obsidian-border bg-alabaster dark:bg-obsidian-canvas text-sm"
        />

        {/* Photo Upload / URL Input */}
        <div className="p-3.5 rounded-2xl bg-alabaster dark:bg-obsidian-canvas border border-hairline dark:border-obsidian-border space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wide text-slate-500">{t.doctors.photoTitle}</span>
            {photo && (
              <button
                type="button"
                onClick={() => {
                  setPhoto('');
                  if (fileRef.current) fileRef.current.value = '';
                }}
                className="text-xs font-bold text-red-600 hover:underline"
              >
                {t.doctors.resetPhoto}
              </button>
            )}
          </div>

          <div className="flex items-center gap-3">
            <img
              src={photo || DEFAULT_DOCTOR_PORTRAIT}
              alt={name || t.doctors.photoTitle}
              onError={(e) => {
                e.currentTarget.src = DEFAULT_DOCTOR_PORTRAIT;
              }}
              className="w-14 h-14 aspect-square rounded-xl object-cover object-top border border-hairline dark:border-obsidian-border shrink-0"
            />
            <div className="flex-1 flex gap-1.5">
              <button
                type="button"
                onClick={() => setPhotoMode('upload')}
                className={`flex-1 py-1.5 rounded-xl text-xs font-bold border ${
                  photoMode === 'upload'
                    ? 'bg-ops text-white border-ops'
                    : 'bg-white dark:bg-obsidian-surface border-hairline dark:border-obsidian-border'
                }`}
              >
                {t.doctors.uploadTab}
              </button>
              <button
                type="button"
                onClick={() => setPhotoMode('url')}
                className={`flex-1 py-1.5 rounded-xl text-xs font-bold border ${
                  photoMode === 'url'
                    ? 'bg-ops text-white border-ops'
                    : 'bg-white dark:bg-obsidian-surface border-hairline dark:border-obsidian-border'
                }`}
              >
                {t.doctors.urlTab}
              </button>
            </div>
          </div>

          {photoMode === 'upload' ? (
            <div className="space-y-1">
              <input
                ref={fileRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFileChange}
                className="block w-full text-xs file:me-3 file:py-1.5 file:px-3 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-ops-tint file:text-ops"
              />
              <p className="text-[11px] text-slate-500">{t.doctors.uploadHint}</p>
            </div>
          ) : (
            <input
              type="url"
              dir="ltr"
              placeholder={t.doctors.urlPlaceholder}
              value={photo.startsWith('data:') ? '' : photo}
              onChange={(e) => setPhoto(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-hairline dark:border-obsidian-border bg-white dark:bg-obsidian-surface text-xs font-mono"
            />
          )}
        </div>

        {error && <p className="text-xs font-semibold text-red-600">{error}</p>}

        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-hairline dark:border-obsidian-border text-xs font-bold"
          >
            {t.doctors.cancel}
          </button>
          <button
            type="submit"
            disabled={saving}
            className="px-5 py-2 rounded-xl bg-ops hover:bg-ops-bright disabled:opacity-50 text-white text-xs font-bold"
          >
            {t.doctors.save}
          </button>
        </div>
      </form>
    </div>
  );
}
