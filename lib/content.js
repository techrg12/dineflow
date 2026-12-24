// Menu aur restaurant settings yahan se padhte aur save karte hain (sirf server par chalta hai).
// Asli data database (Supabase) mein hai. Admin panel (/admin) wahin save karta hai.
// lib/data/ ki JSON files shuruaati data hain: jab tak admin se kuch save na ho, ya database juda na ho, wahi dikhta hai.
// AI features bhi yahi use karein: const menu = await getMenu();

import { readFile, writeFile, rename } from "node:fs/promises";
import path from "node:path";
import { cacheTag } from "next/cache";
import { db, run } from "./db";

const menuFile = path.join(process.cwd(), "lib", "data", "menu.json");
const settingsFile = path.join(process.cwd(), "lib", "data", "settings.json");

// ---------- Site ke pages ke liye ----------
// "use cache" = baar baar database se nahi padhte, isliye pages fast hain.
// cacheTag = is cache ka naam. Admin save karta hai to isi naam se cache saaf hota hai (app/admin/actions.js).

export async function getMenu() {
  "use cache";
  cacheTag("menu");
  return readMenu();
}

export async function getSettings() {
  "use cache";
  cacheTag("settings");
  return readSettings();
}

// Home page ke liye: saari signature dishes, unke course ke naam ke saath
export async function getSignatureDishes() {
  const list = [];
  for (const category of await getMenu()) {
    for (const dish of category.dishes) {
      if (dish.signature) list.push({ ...dish, course: category.course });
    }
  }
  return list;
}

// ---------- Admin ke liye: seedha padho aur save karo ----------

export async function readMenu() {
  return (await readFromDb("menu")) || readJson(menuFile);
}

export async function readSettings() {
  // Pehle file ki default settings, phir unke upar database wali
  return { ...(await readJson(settingsFile)), ...(await readFromDb("settings")) };
}

export async function saveMenu(menu) {
  await save("menu", menuFile, menu);
}

export async function saveSettings(settings) {
  await save("settings", settingsFile, settings);
}

// Database mein abhi kuch save nahi hua (ya database juda nahi) to null
async function readFromDb(key) {
  if (!db) return null;
  const row = await run(db.from("site_content").select("data").eq("key", key).maybeSingle());
  return row?.data || null;
}

async function readJson(file) {
  return JSON.parse(await readFile(file, "utf8"));
}

// Database juda hai to wahan, warna local file mein (Vercel par bina database ke save nahi hoga)
async function save(key, file, data) {
  if (db) await run(db.from("site_content").upsert({ key, data, updated_at: new Date().toISOString() }));
  else await saveJson(file, data);
}

// Pehle nayi file likho, phir purani ki jagah rakho. Beech mein kuch ruk jaye to bhi data kharab nahi hota.
async function saveJson(file, data) {
  await writeFile(file + ".tmp", JSON.stringify(data, null, 2) + "\n");
  await rename(file + ".tmp", file);
}
