// Ek hi jagah se baar baar koshish ko rokta hai (login guess karna, form spam).
// Use: if (!(await allowed("login", 5, 15))) -> 15 minute mein 5 se zyada koshish ho gayi

import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { db, run } from "./db";

const memory = new Map(); // database na ho (local) to ginti yahan rehti hai

// Visitor ka IP address. Hash karke rakhte hain, taaki asli IP database mein save na ho.
async function keyFor(name) {
  const list = await headers();
  const ip = list.get("x-real-ip") || list.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  return name + ":" + createHash("sha256").update(ip).digest("hex").slice(0, 32);
}

export async function allowed(name, max, minutes) {
  const key = await keyFor(name);
  if (db) return run(db.rpc("count_attempt", { p_key: key, p_max: max, p_minutes: minutes }));

  const old = memory.get(key);
  const entry = old && old.resetAt > Date.now() ? old : { count: 0, resetAt: Date.now() + minutes * 60000 };
  entry.count++;
  memory.set(key, entry);
  return entry.count <= max;
}

// Sahi login ke baad ginti zero karo
export async function clearAttempts(name) {
  const key = await keyFor(name);
  if (db) await run(db.from("rate_limits").delete().eq("key", key));
  else memory.delete(key);
}
