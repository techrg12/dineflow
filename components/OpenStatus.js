"use client";

import { useEffect, useState } from "react";
import { dayNames } from "@/lib/site";

// "Open now" / "Opens tonight at 18:00" / "Closed today" wala chhota badge.
// Time Paris ka liya jata hai, chahe user kahin se bhi dekh raha ho.
function getStatus(schedule) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Paris",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(new Date());
  const get = (type) => parts.find((p) => p.type === type).value;
  const todayIndex = dayNames.findIndex((name) => name.startsWith(get("weekday"))); // "Tue" -> 2
  const today = schedule[todayIndex];
  const now = `${get("hour")}:${get("minute")}`; // "19:42" jaise strings seedha compare ho jaati hain

  if (!today) {
    // Agla din dhoondo jab restaurant khula hai
    for (let i = 1; i < 7; i++) {
      const next = (todayIndex + i) % 7;
      if (schedule[next]) return { open: false, text: `Closed today · Open ${dayNames[next]} from ${schedule[next].open}` };
    }
    return { open: false, text: "Closed at the moment" };
  }
  if (now < today.open) return { open: false, text: `Opens tonight at ${today.open}` };
  if (now < today.close) return { open: true, text: `Open now · Kitchen until ${today.close}` };
  return { open: false, text: "Closed for tonight" };
}

export default function OpenStatus({ schedule, light = false }) {
  const [status, setStatus] = useState(null);

  // Time sirf browser mein nikalte hain, aur har minute update
  useEffect(() => {
    setStatus(getStatus(schedule));
    const timer = setInterval(() => setStatus(getStatus(schedule)), 60000);
    return () => clearInterval(timer);
  }, [schedule]);

  if (!status) return <span className="inline-block h-5" />; // jagah pehle se rakh lo, taaki layout na hile

  return (
    <span className={`inline-flex items-center gap-2 text-body-sm ${light ? "text-sand-beige" : "text-muted"}`}>
      <span className={`w-2 h-2 rounded-full ${status.open ? "bg-[#6f9a5b] animate-pulse" : "bg-outline"}`} aria-hidden="true" />
      {status.text}
    </span>
  );
}
