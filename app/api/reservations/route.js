import { validateReservation, hasErrors } from "@/lib/validate";
import { getSlots } from "@/lib/availability";
import { getSettings } from "@/lib/content";

// POST /api/reservations
// Abhi ye sirf demo hai: data check karta hai aur ek booking number deta hai.
// Baad mein yahin database mein save karenge, ya email bhejenge, ya AI se confirmation message likhwayenge.
export async function POST(request) {
  const data = await request.json();

  // Server par bhi check karna zaroori hai (browser wala check koi bhi skip kar sakta hai)
  const errors = validateReservation(data);
  if (hasErrors(errors)) {
    return Response.json({ ok: false, errors }, { status: 400 });
  }

  // Wo time slot sach mein khaali hai? (koi purana page khula reh gaya ho to)
  const { schedule } = await getSettings();
  const slot = getSlots(data.date, schedule).find((s) => s.time === data.time);
  if (!slot || slot.status === "full") {
    return Response.json({ ok: false, errors: { time: "Sorry, that time is no longer available." } }, { status: 409 });
  }

  const ref = "DF-" + Math.floor(1000 + Math.random() * 9000);
  console.log("New reservation:", ref, data.name, data.date, data.time);

  return Response.json({ ok: true, ref });
}
