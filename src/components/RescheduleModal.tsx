'use client';

import React, { useEffect, useState } from 'react';
import { clinicOpsApi } from '@/lib/api';
import { useI18n } from '@/context/I18nContext';
import { AvailabilitySlot, Reservation } from '@/types/clinicOps';

export function RescheduleModal({
  reservation,
  onClose,
  onSaved,
}: {
  reservation: Reservation | null;
  onClose: () => void;
  onSaved: (updated: Reservation) => void;
}) {
  const { t } = useI18n();
  const [date, setDate] = useState('');
  const [slot, setSlot] = useState('');
  const [slots, setSlots] = useState<AvailabilitySlot[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (reservation) {
      setDate(reservation.date || new Date().toISOString().split('T')[0]);
      setSlot(reservation.time_slot || '');
      setError(null);
    }
  }, [reservation]);

  useEffect(() => {
    if (!reservation || !date) return;
    setLoadingSlots(true);
    clinicOpsApi
      .getDoctorAvailability(reservation.doctor_id, date)
      .then((res) => setSlots(res.slots || []))
      .catch(() => setSlots([]))
      .finally(() => setLoadingSlots(false));
  }, [reservation, date]);

  if (!reservation) return null;

  const handleSave = async () => {
    if (!date || !slot) return;
    setSaving(true);
    setError(null);
    try {
      const updated = await clinicOpsApi.updateReservation(reservation.id, {
        date,
        time_slot: slot,
        status: 'confirmed',
      });
      onSaved(updated);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to reschedule');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-3xl bg-white dark:bg-obsidian-surface border border-hairline dark:border-obsidian-border p-6 space-y-4 shadow-2xl">
        <h3 className="text-lg font-extrabold text-ink dark:text-white">{t.queue.rescheduleTitle}</h3>

        <input
          type="date"
          min={new Date().toISOString().split('T')[0]}
          value={date}
          onChange={(e) => {
            setDate(e.target.value);
            setSlot('');
          }}
          className="w-full px-3.5 py-2.5 rounded-xl border border-hairline dark:border-obsidian-border bg-alabaster dark:bg-obsidian-canvas text-sm font-mono"
        />

        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-wide text-slate-500">{t.queue.selectSlot}</span>
          {loadingSlots ? (
            <div className="grid grid-cols-3 gap-2">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div key={n} className="h-9 rounded-xl bg-alabaster dark:bg-obsidian-canvas animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-2">
              {slots.map((s) => (
                <button
                  key={s.time}
                  type="button"
                  disabled={!s.available}
                  onClick={() => setSlot(s.time)}
                  className={`py-2 rounded-xl text-xs font-mono font-bold border transition-colors ${
                    !s.available
                      ? 'opacity-40 cursor-not-allowed line-through'
                      : slot === s.time
                        ? 'bg-ops text-white border-ops'
                        : 'border-hairline dark:border-obsidian-border hover:border-ops'
                  }`}
                >
                  {s.time}
                </button>
              ))}
            </div>
          )}
        </div>

        {error && <p className="text-xs font-semibold text-red-600">{error}</p>}

        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-hairline dark:border-obsidian-border text-xs font-bold"
          >
            {t.queue.close}
          </button>
          <button
            type="button"
            disabled={saving || !slot}
            onClick={handleSave}
            className="px-4 py-2 rounded-xl bg-ops hover:bg-ops-bright disabled:opacity-50 text-white text-xs font-bold"
          >
            {t.queue.save}
          </button>
        </div>
      </div>
    </div>
  );
}
