// Kisi date par kaunse time slots khaali hain.
// "schedule" (kis din kab khulta hai) aur "guestsPerSlot" admin panel ki settings se aate hain,
// "booked" database ki asli bookings se (app/api/availability).

import { booking } from "./site";

// Restaurant ki ghadi (Paris) ke hisaab se abhi: { date: "2026-12-24", time: "19:42" }
// Server ya guest kisi aur desh mein ho to bhi sahi rehta hai.
export function parisNow() {
  const text = new Date().toLocaleString("sv-SE", { timeZone: "Europe/Paris" }); // "2026-12-24 19:42:10"
  return { date: text.slice(0, 10), time: text.slice(11, 16) };
}

// "2026-12-24" + 3 din -> "2026-12-27"
export function addDays(dateString, days) {
  const date = new Date(dateString + "T12:00:00Z");
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

// "2026-12-24" -> us din ka weekday (0-6)
function weekdayOf(dateString) {
  return new Date(dateString + "T12:00:00Z").getUTCDay();
}

export function isOpenOn(dateString, schedule) {
  return Boolean(schedule[weekdayOf(dateString)]);
}

// Kya is date ki booking li ja sakti hai? (asli date ho, aaj ya baad ki, aur 60 din ke andar)
export function isBookableDate(dateString) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateString || "")) return false;
  const date = new Date(dateString + "T12:00:00Z");
  // "2026-02-31" jaisi nakli date ko JavaScript March bana deta hai, isliye wapas milaate hain
  if (isNaN(date) || date.toISOString().slice(0, 10) !== dateString) return false;
  const today = parisNow().date;
  return dateString >= today && dateString <= addDays(today, booking.daysAhead);
}

// Har slot: { time: "19:15", status: "open" | "few" | "full" }
// booked = us din ki bookings, jaise [{ time: "19:15", guests: 4 }]
export function getSlots(dateString, guests, settings, booked) {
  if (!isBookableDate(dateString) || !isOpenOn(dateString, settings.schedule)) return [];

  const { open, close } = settings.schedule[weekdayOf(dateString)];
  const now = parisNow();

  return booking.times
    .filter((time) => time >= open && time < close) // sirf jab restaurant khula hai
    .filter((time) => dateString > now.date || time > now.time) // aaj ke nikal chuke times nahi
    .map((time) => {
      const taken = booked.filter((b) => b.time === time).reduce((sum, b) => sum + b.guests, 0);
      const left = settings.guestsPerSlot - taken - guests; // is party ke baad kitni jagah bachegi
      return { time, status: left < 0 ? "full" : left < 2 ? "few" : "open" };
    });
}
