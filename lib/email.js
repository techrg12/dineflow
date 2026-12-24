// Email bhejna (Resend ki API se). Sirf server par chalta hai.
// .env.local mein chahiye: RESEND_API_KEY, EMAIL_FROM aur OWNER_EMAIL.
// Ye na hon to email nahi jaata, par booking aur message phir bhi database mein save hote hain.

import { restaurant } from "./site";

// true = email chala gaya, false = nahi gaya. Kabhi error throw nahi karta,
// taaki email ki gadbad se booking fail na ho.
export async function sendEmail({ to, subject, text, replyTo }) {
  const { RESEND_API_KEY, EMAIL_FROM } = process.env;
  if (!RESEND_API_KEY || !EMAIL_FROM || !to) return false;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: EMAIL_FROM, to: [to], subject, text, reply_to: replyTo }),
      signal: AbortSignal.timeout(8000), // 8 second se zyada intezaar nahi
    });
    if (!res.ok) console.error("Email nahi gaya:", res.status, await res.text());
    return res.ok;
  } catch (error) {
    console.error("Email nahi gaya:", error.message);
    return false;
  }
}

// Nayi booking: ek email owner ko, ek guest ko. Guest wala gaya ya nahi, ye batata hai.
export async function sendBookingEmails(booking, settings) {
  const details = [
    `Date: ${booking.date}`,
    `Time: ${booking.time}`,
    `Guests: ${booking.guests}`,
    `Name: ${booking.name}`,
    `Reference: ${booking.ref}`,
  ].join("\n");

  const [guestEmailSent] = await Promise.all([
    sendEmail({
      to: booking.email,
      replyTo: settings.email,
      subject: `Your table at ${restaurant.name}, ${booking.date} at ${booking.time}`,
      text: `Hello ${booking.name},\n\nYour table is confirmed.\n\n${details}\n\n${settings.address.join(", ")}\n\nTo change or cancel, reply to this email or call ${settings.phone}.\n\n${restaurant.name}`,
    }),
    sendEmail({
      to: process.env.OWNER_EMAIL,
      replyTo: booking.email,
      subject: `New booking: ${booking.guests} guests, ${booking.date} at ${booking.time}`,
      text: `${details}\nPhone: ${booking.phone}\nEmail: ${booking.email}\nOccasion: ${booking.occasion || "-"}\nNotes: ${booking.notes || "-"}`,
    }),
  ]);
  return guestEmailSent;
}

export function sendMessageEmail(message) {
  return sendEmail({
    to: process.env.OWNER_EMAIL,
    replyTo: message.email,
    subject: `Website message: ${message.subject}`,
    text: `From: ${message.name} (${message.email})\n\n${message.message}`,
  });
}
