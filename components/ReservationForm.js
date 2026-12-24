"use client";

import { useState, useEffect } from "react";
import Field from "./Field";
import Button from "./Button";
import { booking, restaurant } from "@/lib/site";
import { addDays, isOpenOn, parisNow } from "@/lib/availability";
import { validateReservation, hasErrors } from "@/lib/validate";

const emptyForm = { name: "", email: "", phone: "", guests: "2", date: "", time: "", notes: "", occasion: "" };
const occasions = ["Birthday", "Anniversary", "Business", "First visit"];

// "2026-12-24" -> "Thursday 24 December"
function prettyDate(dateString) {
  if (!dateString) return "";
  const [y, m, d] = dateString.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
}

// Calendar (.ics) file banao taaki guest apne phone calendar mein add kar sake
function downloadCalendarFile(form, ref, address) {
  const start = form.date.replaceAll("-", "") + "T" + form.time.replace(":", "") + "00";
  const text = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "BEGIN:VEVENT",
    `UID:${ref}@dineflow`,
    `DTSTART;TZID=Europe/Paris:${start}`,
    "DURATION:PT2H30M",
    `SUMMARY:Dinner at ${restaurant.name} (${form.guests} guests)`,
    `LOCATION:${address.join(", ")}`,
    `DESCRIPTION:Booking ref ${ref}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([text], { type: "text/calendar" }));
  link.download = "dineflow-booking.ics";
  link.click();
}

// Step ka chhota heading: "1  When would you like to come?"
function StepTitle({ number, children }) {
  return (
    <h2 className="flex items-center gap-3 font-display text-headline-sm">
      <span className="w-7 h-7 rounded-full border border-primary text-primary font-mono text-body-sm flex items-center justify-center">{number}</span>
      {children}
    </h2>
  );
}

// address, phone, schedule page se aate hain (admin panel wali settings)
export default function ReservationForm({ address, phone, schedule }) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // "idle" | "sending" | "done" | "failed"
  const [result, setResult] = useState(null);
  const [days, setDays] = useState([]); // aane wale 14 din, date chips ke liye
  const [slots, setSlots] = useState(null); // null = abhi server se aa rahe hain
  const [slotsFailed, setSlotsFailed] = useState(false);
  const [reload, setReload] = useState(0); // badhao to slots dobara aate hain

  // Page khulte hi: agle 14 din banao, aur URL se date/guests/time bhar do (home page ka booking box)
  useEffect(() => {
    const today = parisNow().date;
    const list = Array.from({ length: 14 }, (_, i) => addDays(today, i));
    setDays(list);

    const params = new URLSearchParams(window.location.search);
    setForm((f) => ({
      ...f,
      date: params.get("date") || list.find((d) => isOpenOn(d, schedule)) || "",
      guests: params.get("guests") || f.guests,
      time: params.get("time") || "",
    }));
  }, []);

  // Date ya guests badalte hi server se poochho ki kaunse times khaali hain
  useEffect(() => {
    if (!form.date) return;
    let old = false; // jawab aane se pehle date phir badal gayi to purana jawab chhod do
    setSlots(null);
    setSlotsFailed(false);
    fetch(`/api/availability?date=${form.date}&guests=${form.guests}`)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => {
        if (old) return;
        setSlots(data.slots);
        // Chuna hua time ab khaali nahi to hata do
        setForm((f) => (data.slots.some((s) => s.time === f.time && s.status !== "full") ? f : { ...f, time: "" }));
      })
      .catch(() => {
        if (!old) setSlotsFailed(true);
      });
    return () => {
      old = true;
    };
  }, [form.date, form.guests, reload]);

  function update(e) {
    const { name, value } = e.target;
    // f = sabse taaza form. Browser autofill ek saath kai fields bharta hai, isliye purana "form" use nahi karte.
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((old) => ({ ...old, [name]: undefined }));
  }

  // Date ya guests jaise buttons ke liye
  function choose(name, value) {
    setForm((f) => ({ ...f, [name]: value, time: name === "date" ? "" : name === "time" ? value : f.time })); // date badli to time dobara chuno
    setErrors((old) => ({ ...old, [name]: undefined }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    const found = validateReservation(form);
    setErrors(found);
    if (hasErrors(found)) {
      // Phone par form lamba hai, isliye pehli galti tak khud scroll karo (setTimeout = error screen par aane do)
      setTimeout(() => document.querySelector("form .text-error")?.scrollIntoView({ block: "center" }), 50);
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrors(data.errors || {});
        setStatus("failed");
        if (data.errors?.time) setReload((n) => n + 1); // wo time abhi bhar gaya, nayi list lao
        return;
      }
      setResult(data);
      setStatus("done");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setStatus("failed");
    }
  }

  // ---------- Booking ho gayi ----------
  if (status === "done") {
    const details = [
      { label: "Date", value: prettyDate(form.date) },
      { label: "Time", value: form.time },
      { label: "Party", value: `${form.guests} ${form.guests === "1" ? "guest" : "guests"}` },
      { label: "Name", value: form.name },
    ];
    return (
      <div className="flex flex-col gap-8" role="status">
        <div>
          <span className="inline-flex items-center gap-2 text-label-md font-bold uppercase tracking-widest text-secondary bg-secondary-container px-3 py-1 rounded-sm">
            ✓ Table confirmed
          </span>
          <h2 className="font-display text-headline-lg mt-4">See you on {prettyDate(form.date).split(" ")[0]}, {form.name.split(" ")[0]}.</h2>
          <p className="text-body-md text-muted mt-2">
            {result.emailSent ? (
              <>We&apos;ve sent the details to <strong className="text-charcoal">{form.email}</strong>. If plans change, just reply to that email or call us on {phone}.</>
            ) : (
              <>Please note your booking reference below. If plans change, call us on {phone}.</>
            )}
          </p>
        </div>
        <dl className="grid grid-cols-2 gap-6 border-y border-outline-variant py-6">
          {details.map((d) => (
            <div key={d.label}>
              <dt className="text-label-md font-bold uppercase tracking-widest text-muted">{d.label}</dt>
              <dd className="font-display text-headline-sm mt-1">{d.value}</dd>
            </div>
          ))}
        </dl>
        <p className="font-mono text-body-sm text-muted">Booking reference {result.ref}</p>
        <div className="flex flex-wrap gap-3">
          <Button type="button" onClick={() => downloadCalendarFile(form, result.ref, address)}>Add to calendar</Button>
        </div>
      </div>
    );
  }

  // ---------- Booking form ----------
  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-10">
      {/* Step 1: kitne log aur kaunsa din */}
      <div className="flex flex-col gap-5">
        <StepTitle number="1">Party size</StepTitle>
        {/* Phone par 3-3 ki do lines, bade screen par ek line */}
        <div className="grid grid-cols-3 sm:flex sm:flex-wrap gap-2" role="group" aria-label="Number of guests">
          {Array.from({ length: booking.maxGuests }, (_, i) => String(i + 1)).map((n) => (
            <button
              key={n}
              type="button"
              aria-pressed={form.guests === n}
              onClick={() => choose("guests", n)}
              className={`h-12 sm:w-12 rounded border font-mono transition-colors ${
                form.guests === n ? "bg-charcoal text-warm-ivory border-charcoal" : "border-outline-variant hover:border-charcoal"
              }`}
            >
              {n}
            </button>
          ))}
          <span className="col-span-3 self-center text-body-sm text-muted sm:ml-2">Seven or more? Ask about the cellar table.</span>
        </div>
      </div>

      <div className="flex flex-col gap-5">
        <StepTitle number="2">Date</StepTitle>
        {/* Phone par side mein swipe hota hai, bade screen par poore 2 hafte calendar jaise dikhte hain */}
        <div className="flex sm:grid sm:grid-cols-7 gap-2 overflow-x-auto -mx-1 px-1 py-1">
          {days.map((d) => {
            const open = isOpenOn(d, schedule);
            const [, , dayNum] = d.split("-");
            const date = new Date(d + "T12:00");
            return (
              <button
                key={d}
                type="button"
                disabled={!open}
                aria-pressed={form.date === d}
                onClick={() => choose("date", d)}
                className={`shrink-0 w-[58px] sm:w-auto py-3 rounded border flex flex-col items-center transition-colors ${
                  form.date === d
                    ? "bg-charcoal text-warm-ivory border-charcoal"
                    : open
                    ? "border-outline-variant hover:border-charcoal"
                    : "border-transparent text-outline line-through cursor-not-allowed"
                }`}
              >
                <span className="text-label-md uppercase">{date.toLocaleDateString("en-GB", { weekday: "short" })}</span>
                <span className="font-display text-headline-sm">{Number(dayNum)}</span>
              </button>
            );
          })}
        </div>
        {/* 14 din se aage ki date chahiye to normal date picker */}
        <label className="text-body-sm text-muted flex items-center gap-3">
          Later date?
          <input type="date" name="date" min={days[0]} max={days[0] && addDays(days[0], booking.daysAhead)} value={form.date} onChange={(e) => choose("date", e.target.value)} className="bg-surface-low border border-outline-variant rounded px-3 h-11 text-body-md text-charcoal" />
        </label>
        {errors.date && <span className="text-body-sm text-error">{errors.date}</span>}
      </div>

      {/* Step 3: time slot */}
      <div className="flex flex-col gap-5">
        <StepTitle number="3">Time</StepTitle>
        {slotsFailed ? (
          <p className="text-body-md text-muted">We can&apos;t show available times right now. Please call us on {phone} to book.</p>
        ) : !slots ? (
          <p className="text-body-md text-muted" role="status">Checking available times…</p>
        ) : slots.length === 0 ? (
          <p className="text-body-md text-muted">We have no tables on this day. Please choose another day.</p>
        ) : (
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {slots.map((slot) => (
              <button
                key={slot.time}
                type="button"
                disabled={slot.status === "full"}
                aria-pressed={form.time === slot.time}
                onClick={() => choose("time", slot.time)}
                className={`py-3 rounded border flex flex-col items-center transition-colors ${
                  form.time === slot.time
                    ? "bg-primary text-white border-primary"
                    : slot.status === "full"
                    ? "border-transparent bg-sand-beige/50 text-outline cursor-not-allowed"
                    : "border-outline-variant hover:border-primary"
                }`}
              >
                <span className="font-mono">{slot.time}</span>
                <span className="text-[11px] uppercase tracking-wider">
                  {slot.status === "full" ? "Full" : slot.status === "few" ? "Few left" : "Available"}
                </span>
              </button>
            ))}
          </div>
        )}
        {errors.time && <span className="text-body-sm text-error">{errors.time}</span>}
      </div>

      {/* Step 4: guest details */}
      <div className="flex flex-col gap-5">
        <StepTitle number="4">Your details</StepTitle>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <Field label="Full name" name="name" value={form.name} onChange={update} error={errors.name} placeholder="Claire Beaumont" autoComplete="name" />
          <Field label="Phone" name="phone" type="tel" value={form.phone} onChange={update} error={errors.phone} placeholder="+33 6 12 34 56 78" autoComplete="tel" />
          <div className="sm:col-span-2">
            <Field label="Email" name="email" type="email" value={form.email} onChange={update} error={errors.email} placeholder="claire@example.com" autoComplete="email" />
          </div>
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Occasion">
          {occasions.map((o) => (
            <button
              key={o}
              type="button"
              aria-pressed={form.occasion === o}
              onClick={() => choose("occasion", form.occasion === o ? "" : o)}
              className={`px-4 h-11 rounded-full border text-body-sm transition-colors ${
                form.occasion === o ? "bg-secondary text-white border-secondary" : "border-outline-variant hover:border-secondary"
              }`}
            >
              {o}
            </button>
          ))}
        </div>
        <Field
          label="Allergies or requests (optional)"
          name="notes"
          as="textarea"
          rows={3}
          value={form.notes}
          onChange={update}
          error={errors.notes}
          placeholder="e.g. one guest is coeliac, we'd love a table by the hearth"
        />
      </div>

      {status === "failed" && !Object.values(errors).some(Boolean) && (
        <p className="text-body-sm text-error">Something went wrong. Please try again, or call us on {phone}.</p>
      )}

      {/* Summary + confirm */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-outline-variant">
        <p className="text-body-sm text-muted">
          {form.date && form.time
            ? `${prettyDate(form.date)} at ${form.time}, ${form.guests} ${form.guests === "1" ? "guest" : "guests"}`
            : "Choose a date and time to continue."}
          <br />
          No deposit for parties up to four. Free cancellation until 24 hours before.
        </p>
        <Button type="submit" disabled={status === "sending"} className="disabled:opacity-60 shrink-0">
          {status === "sending" ? "Confirming…" : "Confirm booking"}
        </Button>
      </div>
    </form>
  );
}
