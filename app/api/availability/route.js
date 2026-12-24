import { getSlots, isBookableDate } from "@/lib/availability";
import { getBooked } from "@/lib/bookings";
import { getSettings } from "@/lib/content";
import { db } from "@/lib/db";

// GET /api/availability?date=2026-12-24&guests=2 -> { slots: [{ time, status }] }
export async function GET(request) {
  const params = new URL(request.url).searchParams;
  const date = params.get("date");
  const guests = Number(params.get("guests")) || 1;

  if (!isBookableDate(date)) return Response.json({ slots: [] });
  if (!db) return Response.json({ slots: [] }, { status: 503 });

  try {
    const slots = getSlots(date, guests, await getSettings(), await getBooked(date));
    return Response.json({ slots });
  } catch (error) {
    console.error("Availability nahi mili:", error);
    return Response.json({ slots: [] }, { status: 500 });
  }
}
