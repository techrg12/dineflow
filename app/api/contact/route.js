import { validateContact, cleanForm, hasErrors } from "@/lib/validate";
import { saveMessage } from "@/lib/bookings";
import { sendMessageEmail } from "@/lib/email";
import { allowed } from "@/lib/limit";
import { db } from "@/lib/db";

// POST /api/contact
// Form check karo -> database mein save karo -> owner ko email bhejo
export async function POST(request) {
  const body = await request.json().catch(() => null);
  const data = cleanForm(body, ["name", "email", "subject", "message"]);

  const errors = validateContact(data);
  if (hasErrors(errors)) return Response.json({ ok: false, errors }, { status: 400 });

  if (!db) return Response.json({ ok: false }, { status: 503 }); // database nahi juda, "mil gaya" mat bolo

  try {
    if (!(await allowed("contact", 10, 60))) return Response.json({ ok: false }, { status: 429 });
    await saveMessage(data);
    await sendMessageEmail(data); // na jaye to bhi message admin panel mein dikhega
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Message save nahi hua:", error);
    return Response.json({ ok: false }, { status: 500 });
  }
}
