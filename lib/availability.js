import { booking } from "./site";

// "schedule" (kis din kab khulta hai) lib/content.js ke getSettings() se aata hai.
// Kisi date par kaunse time slots khaali hain.
// Abhi asli database nahi hai, isliye date ke hisaab se ek "fixed" pattern banate hain:
// same date par hamesha same slots full dikhenge (random nahi), taaki demo asli lage.
// Baad mein yahan database ya booking API (jaise TheFork / SevenRooms) se data aayega.

// "2026-12-24" -> us din ka weekday (0-6)
function weekdayOf(dateString) {
  const [y, m, d] = dateString.split("-").map(Number);
  return new Date(y, m - 1, d).getDay();
}

export function isOpenOn(dateString, schedule) {
  return schedule[weekdayOf(dateString)] !== null;
}

// Har slot: { time: "19:15", status: "open" | "few" | "full" }
export function getSlots(dateString, schedule) {
  if (!dateString || !isOpenOn(dateString, schedule)) return [];

  const day = Number(dateString.slice(-2)); // mahine ki tareekh, jaise 24
  const weekend = weekdayOf(dateString) >= 5; // Fri/Sat zyada busy

  const { open, close } = schedule[weekdayOf(dateString)];

  const slots = booking.times.map((time, i) => {
    const score = (day * 7 + i * 3) % 10; // 0-9, har slot ka alag number
    let status = "open";
    if (score < (weekend ? 4 : 2)) status = "full";
    else if (score < (weekend ? 6 : 4)) status = "few";
    // 20:00 sabse popular time hai, weekend par hamesha full
    if (weekend && time === "20:00") status = "full";
    return { time, status };
  });
  // Sirf wahi times jab restaurant khula hai
  return slots.filter((s) => s.time >= open && s.time < close);
}
