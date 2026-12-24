"use client";

import { useState } from "react";

// Chhota button jo ek server function chalata hai. "confirm" diya ho to pehle poochhta hai.
export default function ActionButton({ action, confirm, children }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function onClick() {
    if (confirm && !window.confirm(confirm)) return;
    setBusy(true);
    setError("");
    try {
      const answer = await action();
      if (!answer.ok) setError(answer.message);
    } catch {
      setError("Something went wrong. Please try again.");
    }
    setBusy(false);
  }

  return (
    <span className="inline-flex items-center gap-3">
      <button type="button" onClick={onClick} disabled={busy} className="h-11 text-body-sm font-bold underline underline-offset-4 text-primary hover:text-charcoal disabled:opacity-60">
        {children}
      </button>
      {error && <span role="status" className="text-body-sm text-error">{error}</span>}
    </span>
  );
}
