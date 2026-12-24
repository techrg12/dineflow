// Menu aur restaurant settings yahan se padhte aur save karte hain (sirf server par chalta hai).
// Asli data lib/data/ ki do JSON files mein hai. Admin panel (/admin) inhi files ko badalta hai.
// AI features bhi yahi use karein: const menu = await getMenu();
//
// DHYAN DO: Vercel par files save nahi hoti (wahan disk read-only hai).
// Live karne se pehle sirf is file ke read/save functions ko database se jodna hoga, baaki code same rahega.

import { readFile, writeFile, rename } from "node:fs/promises";
import path from "node:path";
import { cacheTag } from "next/cache";

const menuFile = path.join(process.cwd(), "lib", "data", "menu.json");
const settingsFile = path.join(process.cwd(), "lib", "data", "settings.json");

// ---------- Site ke pages ke liye ----------
// "use cache" = baar baar file nahi padhte, isliye pages fast hain.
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

// ---------- Admin ke liye: seedha file se padho aur save karo ----------

export async function readMenu() {
  return JSON.parse(await readFile(menuFile, "utf8"));
}

export async function readSettings() {
  return JSON.parse(await readFile(settingsFile, "utf8"));
}

export async function saveMenu(menu) {
  await saveJson(menuFile, menu);
}

export async function saveSettings(settings) {
  await saveJson(settingsFile, settings);
}

// Pehle nayi file likho, phir purani ki jagah rakho. Beech mein kuch ruk jaye to bhi data kharab nahi hota.
async function saveJson(file, data) {
  await writeFile(file + ".tmp", JSON.stringify(data, null, 2) + "\n");
  await rename(file + ".tmp", file);
}
