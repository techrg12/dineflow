// Supabase (database) se connection. Sirf server par use karo, browser wale components mein kabhi nahi:
// SUPABASE_SECRET_KEY se poora database khulta hai.
//
// .env.local mein dono values na hon to db = null, aur site lib/data/ ki files se chalti hai.

import { createClient } from "@supabase/supabase-js";

const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SECRET_KEY;

export const db = url && key ? createClient(url, key, { auth: { persistSession: false } }) : null;

// Supabase error ko throw nahi karta, { data, error } mein deta hai. Ye function error ko throw kar deta hai.
// Use: const rows = await run(db.from("messages").select());
export async function run(query) {
  const { data, error } = await query;
  if (error) throw new Error("Database: " + error.message);
  return data;
}
