// Admin login. Password .env.local file mein ADMIN_PASSWORD ke naam se rehta hai, code mein kabhi nahi.
//
// Login hone par browser ko ek cookie milti hai: "kab tak valid hai" + "signature".
// Signature password se banta hai, isliye koi nakli cookie nahi bana sakta.
// Password badalte hi purane saare logins apne aap band ho jaate hain.

import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const cookieName = "admin_session";
const oneWeek = 60 * 60 * 24 * 7; // seconds mein

function sign(text) {
  return createHmac("sha256", process.env.ADMIN_PASSWORD).update(text).digest("hex");
}

// Do strings same hain? (=== se safe, kyunki time dekh kar password guess nahi ho sakta)
function isSame(a, b) {
  return timingSafeEqual(Buffer.from(sign(a)), Buffer.from(sign(b)));
}

export function checkPassword(password) {
  if (!process.env.ADMIN_PASSWORD) return false; // password set hi nahi, to koi login nahi
  return isSame(String(password), process.env.ADMIN_PASSWORD);
}

export async function isLoggedIn() {
  if (!process.env.ADMIN_PASSWORD) return false;
  const cookie = (await cookies()).get(cookieName)?.value || "";
  const [expires, signature = ""] = cookie.split(".");
  return isSame(signature, sign(expires)) && Number(expires) > Date.now();
}

export async function startSession() {
  const expires = String(Date.now() + oneWeek * 1000);
  (await cookies()).set(cookieName, `${expires}.${sign(expires)}`, {
    httpOnly: true, // browser ka JavaScript ise padh nahi sakta
    secure: process.env.NODE_ENV === "production", // live site par sirf https
    sameSite: "lax",
    maxAge: oneWeek,
  });
}

export async function endSession() {
  (await cookies()).delete(cookieName);
}
