"use client";

import { useState } from "react";
import Field from "./Field";
import Button from "./Button";
import { validateContact, hasErrors } from "@/lib/validate";

const emptyForm = { name: "", email: "", subject: "Private Dining", message: "" };

const subjects = [
  { value: "Private Dining", label: "Private Dining & Cellar Table" },
  { value: "Dietary Inquiry", label: "Dietary & Allergy Inquiry" },
  { value: "Press", label: "Press & Partnerships" },
  { value: "Gift voucher", label: "Gift Voucher" },
  { value: "General", label: "General Question" },
];

export default function ContactForm() {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // "idle" | "sending" | "done" | "failed"

  function update(e) {
    const { name, value } = e.target;
    // f = sabse taaza form (browser autofill ek saath kai fields bharta hai)
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((old) => ({ ...old, [name]: undefined }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    const found = validateContact(form);
    setErrors(found);
    if (hasErrors(found)) return;

    setStatus("sending");
    try {
      // Server ko bhejo (app/api/contact/route.js)
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const data = await res.json();
        setErrors(data.errors || {});
        setStatus("failed");
        return;
      }
      setStatus("done");
    } catch {
      setStatus("failed");
    }
  }

  if (status === "done") {
    return (
      <div className="flex flex-col gap-4" role="status">
        <span className="self-start text-label-md font-bold uppercase tracking-widest text-secondary bg-secondary-container px-3 py-1 rounded-sm">
          Message Received
        </span>
        <h2 className="font-display text-headline-lg">Thank You for Writing.</h2>
        <p className="text-body-md text-muted">Our concierge has received your note and will reply within one business day.</p>
        <div>
          <Button
            variant="outline"
            type="button"
            onClick={() => {
              setForm(emptyForm);
              setStatus("idle");
            }}
          >
            Send Another Note
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-6">
      <div>
        <h2 className="font-display text-headline-md">Send a Message</h2>
        <p className="text-body-sm text-muted mt-1">We reply personally to every inquiry.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="Your Name" name="name" value={form.name} onChange={update} error={errors.name} placeholder="Sébastien Moreau" autoComplete="name" />
        <Field label="Email Address" name="email" type="email" value={form.email} onChange={update} error={errors.email} placeholder="sebastien@domain.fr" autoComplete="email" />
      </div>

      <Field label="Subject" name="subject" as="select" value={form.subject} onChange={update}>
        {subjects.map((s) => (
          <option key={s.value} value={s.value}>{s.label}</option>
        ))}
      </Field>

      <Field
        label="Message"
        name="message"
        as="textarea"
        rows={5}
        value={form.message}
        onChange={update}
        error={errors.message}
        placeholder="Share preferred dates, party size, or details of your inquiry..."
      />

      {status === "failed" && !Object.values(errors).some(Boolean) && (
        <p className="text-body-sm text-error">Something went wrong. Please try again, or email us directly.</p>
      )}

      <div className="flex justify-end">
        <Button type="submit" disabled={status === "sending"} className="disabled:opacity-60">
          {status === "sending" ? "Sending…" : "Send Message"}
        </Button>
      </div>
    </form>
  );
}
