"use client";

import { useState } from "react";
import Field from "@/components/Field";
import Button from "@/components/Button";
import SaveMessage from "./SaveMessage";
import { updateSettings } from "@/app/admin/actions";
import { dayNames } from "@/lib/site";

const weekOrder = [1, 2, 3, 4, 5, 6, 0]; // Monday se shuru, Sunday (0) aakhir mein

export default function SettingsForm({ settings }) {
  const [form, setForm] = useState({
    street: settings.address[0],
    city: settings.address[1],
    phone: settings.phone,
    email: settings.email,
    guestsPerSlot: settings.guestsPerSlot,
    schedule: settings.schedule, // jaise { 0: null, 2: { open: "18:00", close: "22:30" } }
  });
  const [result, setResult] = useState(null); // server ka jawab
  const [busy, setBusy] = useState(false);
  const errors = result?.errors || {};

  function update(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setResult(null);
  }

  // Ek din ka time badlo. value null = us din band.
  function updateDay(day, value) {
    setForm({ ...form, schedule: { ...form.schedule, [day]: value } });
    setResult(null);
  }

  async function onSubmit(e) {
    e.preventDefault();
    setBusy(true);
    try {
      setResult(await updateSettings(form));
    } catch {
      setResult({ ok: false, message: "Something went wrong. Please try again." });
    }
    setBusy(false);
  }

  // text 16px se chhota ho to iPhone tap karte hi page zoom kar deta hai, isliye text-body-md
  const timeInput = "flex-1 min-w-0 sm:flex-none h-11 bg-white border border-outline-variant rounded px-2 sm:px-3 font-mono text-body-md";

  return (
    <form onSubmit={onSubmit} noValidate className="bg-surface-low border border-outline-variant rounded p-5 md:p-8 flex flex-col gap-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="Street address" name="street" value={form.street} onChange={update} error={errors.street} />
        <Field label="Postcode and city" name="city" value={form.city} onChange={update} error={errors.city} />
        <Field label="Phone" name="phone" type="tel" value={form.phone} onChange={update} error={errors.phone} />
        <Field label="Email" name="email" type="email" value={form.email} onChange={update} error={errors.email} />
        <div>
          <Field label="Guests per booking time" name="guestsPerSlot" type="number" min="1" value={form.guestsPerSlot} onChange={update} error={errors.guestsPerSlot} />
          <p className="text-body-sm text-muted mt-1.5">How many guests can book online for the same time, e.g. 20:00.</p>
        </div>
      </div>

      <fieldset className="min-w-0 flex flex-col gap-2">
        <legend className="text-label-lg font-bold uppercase tracking-wider mb-3">Opening hours</legend>
        {weekOrder.map((day) => {
          const hours = form.schedule[day];
          return (
            <div key={day} className="flex flex-wrap items-center gap-x-4 gap-y-1 min-h-11">
              <label className="flex items-center gap-2 w-36 h-11">
                <input
                  type="checkbox"
                  checked={hours !== null}
                  onChange={(e) => updateDay(day, e.target.checked ? { open: "18:00", close: "22:30" } : null)}
                  className="w-5 h-5 accent-primary"
                />
                {dayNames[day]}
              </label>
              {hours ? (
                <span className="flex items-center gap-2 w-full sm:w-auto">
                  <input type="time" aria-label={`${dayNames[day]} opens`} value={hours.open} onChange={(e) => updateDay(day, { ...hours, open: e.target.value })} className={timeInput} />
                  –
                  <input type="time" aria-label={`${dayNames[day]} closes`} value={hours.close} onChange={(e) => updateDay(day, { ...hours, close: e.target.value })} className={timeInput} />
                </span>
              ) : (
                <span className="text-body-sm text-muted">Closed</span>
              )}
            </div>
          );
        })}
        {errors.schedule && <p className="text-body-sm text-error">{errors.schedule}</p>}
      </fieldset>

      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" disabled={busy} className="disabled:opacity-60">
          {busy ? "Saving…" : "Save settings"}
        </Button>
        <SaveMessage result={result} />
      </div>
    </form>
  );
}
