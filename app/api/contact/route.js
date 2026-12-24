import { validateContact, hasErrors } from "@/lib/validate";

// POST /api/contact
// Abhi demo: message check karke "ok" bolta hai.
// Baad mein: email bhejna, ya AI se message ka type pehchaan kar sahi team ko bhejna.
export async function POST(request) {
  const data = await request.json();

  const errors = validateContact(data);
  if (hasErrors(errors)) {
    return Response.json({ ok: false, errors }, { status: 400 });
  }

  console.log("New contact message from:", data.name, "-", data.subject);
  return Response.json({ ok: true });
}
