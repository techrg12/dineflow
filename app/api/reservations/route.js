import { validateReservation, cleanForm, hasErrors } from "@/lib/validate";
import { getSlots } from "@/lib/availability";
import { getBooked, saveBooking } from "@/lib/bookings";
import { getSettings } from "@/lib/content";
import { sendBookingEmails } from "@/lib/email";
import { allowed } from "@/lib/limit";
import { db } from "@/lib/db";

const fullError = { ok: false, errors: { time: "Sorry, that time is no longer available." } };

// POST /api/reservations
// Form check karo -> database mein book karo -> owner aur guest ko email bhejo
export async function POST(request) {
  const body = await request.json().catch(() => null);
  const data = cleanForm(body, ["name", "email", "phone", "guests", "date", "time", "occasion", "notes"]);

  // Server par bhi check karna zaroori hai (browser wala check koi bhi skip kar sakta hai)
  const errors = validateReservation(data);
  if (hasErrors(errors)) return Response.json({ ok: false, errors }, { status: 400 });
  data.guests = Number(data.guests);

  if (!db) return Response.json({ ok: false }, { status: 503 }); // database nahi juda, jhooti booking mat do

  try {
    if (!(await allowed("reservation", 10, 60))) return Response.json({ ok: false }, { status: 429 });

    // Restaurant us din aur us time khula hai? (koi purana page khula reh gaya ho to)
    const settings = await getSettings();
    const slot = getSlots(data.date, data.guests, settings, await getBooked(data.date)).find((s) => s.time === data.time);
    if (!slot || slot.status === "full") return Response.json(fullError, { status: 409 });

    // Database aakhri baar khud ginta hai, taaki ek hi table do logon ko na mile
    const ref = await saveBooking(data, settings.guestsPerSlot);
    if (!ref) return Response.json(fullError, { status: 409 });

    const emailSent = await sendBookingEmails({ ...data, ref }, settings);
    return Response.json({ ok: true, ref, emailSent });
  } catch (error) {
    console.error("Booking save nahi hui:", error);
    return Response.json({ ok: false }, { status: 500 });
  }
}
