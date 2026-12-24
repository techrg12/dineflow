// Bookings aur contact messages database mein (sirf server par chalta hai).

import { randomInt } from "node:crypto";
import { db, run } from "./db";
import { parisNow } from "./availability";

// Us din ki bookings, sirf time aur guests (availability nikalne ke liye)
export function getBooked(date) {
  return run(db.from("reservations").select("time, guests").eq("date", date).eq("status", "confirmed"));
}

// Booking number, jaise "DF-7K2MXP". 0/O aur 1/I nahi hain, taaki phone par bolne mein galti na ho.
function newRef() {
  const letters = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
  let ref = "DF-";
  for (let i = 0; i < 6; i++) ref += letters[randomInt(letters.length)];
  return ref;
}

// Table book karo. Jagah thi to booking number, nahi thi to null.
export async function saveBooking(data, guestsPerSlot) {
  const ref = newRef();
  const ok = await run(
    db.rpc("book_table", {
      p_ref: ref,
      p_name: data.name,
      p_email: data.email,
      p_phone: data.phone,
      p_guests: data.guests,
      p_date: data.date,
      p_time: data.time,
      p_occasion: data.occasion,
      p_notes: data.notes,
      p_limit: guestsPerSlot,
    })
  );
  return ok ? ref : null;
}

export function saveMessage({ name, email, subject, message }) {
  return run(db.from("messages").insert({ name, email, subject, message }));
}

// ---------- Admin panel ke liye ----------

export function getUpcomingBookings() {
  return run(db.from("reservations").select().gte("date", parisNow().date).order("date").order("time").order("id"));
}

export function cancelBooking(id) {
  return run(db.from("reservations").update({ status: "cancelled" }).eq("id", id));
}

export function getMessages() {
  return run(db.from("messages").select().order("handled").order("id", { ascending: false }).limit(50));
}

export function setMessageHandled(id, handled) {
  return run(db.from("messages").update({ handled }).eq("id", id));
}
