"use server";

// Admin panel ke buttons yahan aate hain. Ye saara code server par chalta hai.
// Har function sabse pehle login check karta hai, kyunki in functions ko
// koi bhi seedha call kar sakta hai, bina /admin page khole.

import { randomUUID } from "node:crypto";
import { refresh, updateTag } from "next/cache";
import { checkPassword, isLoggedIn, startSession, endSession } from "@/lib/auth";
import { readMenu, saveMenu, readSettings, saveSettings } from "@/lib/content";
import { cancelBooking, setMessageHandled } from "@/lib/bookings";
import { db, run } from "@/lib/db";
import { allowed, clearAttempts } from "@/lib/limit";
import { dishTags } from "@/lib/menu";
import { validateDish, validateSettings, hasErrors } from "@/lib/validate";

const notLoggedIn = { ok: false, message: "Your session has ended. Please refresh the page and log in again." };
const saveFailed = { ok: false, message: "Could not save. Please try again. If it keeps failing, check the database connection." };

// Form se aayi value ko saaf text banao
const text = (value) => String(value ?? "").trim();

// oldResult = pichhla jawab (useActionState deta hai, yahan kaam nahi aata)
export async function login(oldResult, formData) {
  try {
    // 15 minute mein 5 koshish, uske baad sahi password bhi nahi chalega
    if (!(await allowed("login", 5, 15))) {
      return { ok: false, message: "Too many attempts. Please wait 15 minutes and try again." };
    }
    if (!checkPassword(formData.get("password"))) return { ok: false, message: "Wrong password." };
    await clearAttempts("login");
  } catch (error) {
    console.error("Login check nahi hua:", error);
    return { ok: false, message: "Could not log in right now. Please try again in a minute." };
  }
  await startSession();
  return { ok: true };
}

export async function logout() {
  await endSession();
}

// Nayi dish jodo (id khaali) ya purani badlo (id ke saath)
export async function saveDish(form) {
  if (!(await isLoggedIn())) return notLoggedIn;

  const data = {
    name: text(form.name),
    price: text(form.price),
    description: text(form.description),
    photo: text(form.photo),
    signature: form.signature === true,
    tags: dishTags.filter((tag) => form.tags?.includes(tag)),
  };
  const errors = validateDish(data);
  if (hasErrors(errors)) return { ok: false, errors };

  try {
    const menu = await readMenu();
    const category = menu.find((c) => c.id === form.categoryId);
    if (!category) return { ok: false, message: "Please choose a category." };

    const oldCategory = menu.find((c) => c.dishes.some((d) => d.id === form.id));
    const oldDish = oldCategory?.dishes.find((d) => d.id === form.id);
    if (form.id && !oldDish) return { ok: false, message: "This dish was already deleted. Please refresh the page." };

    // alt = photo ka description (andhe users ke liye). Photo wahi hai to purana alt rakho.
    let image = null;
    if (data.photo) image = data.photo === oldDish?.image?.src ? oldDish.image : { src: data.photo, alt: data.name };

    const dish = {
      id: oldDish ? oldDish.id : randomUUID(),
      name: data.name,
      price: data.price,
      description: data.description,
      tags: data.tags,
      image,
      signature: data.signature,
    };

    if (oldCategory === category) {
      category.dishes[category.dishes.indexOf(oldDish)] = dish; // usi jagah par badlo
    } else {
      if (oldCategory) oldCategory.dishes = oldCategory.dishes.filter((d) => d.id !== dish.id);
      category.dishes.push(dish);
    }
    await saveMenu(menu);
  } catch (error) {
    console.error("Dish save nahi hui:", error);
    return saveFailed;
  }

  updateTag("menu"); // purana cache hatao, taaki site par turant dikhe
  return { ok: true, message: "Saved. The site is updated." };
}

export async function deleteDish(id) {
  if (!(await isLoggedIn())) return notLoggedIn;

  try {
    const menu = await readMenu();
    for (const category of menu) {
      category.dishes = category.dishes.filter((d) => d.id !== id);
    }
    await saveMenu(menu);
  } catch (error) {
    console.error("Dish delete nahi hui:", error);
    return saveFailed;
  }

  updateTag("menu");
  return { ok: true };
}

export async function updateSettings(form) {
  if (!(await isLoggedIn())) return notLoggedIn;

  const schedule = {};
  for (let day = 0; day < 7; day++) {
    const row = form.schedule?.[day];
    schedule[day] = row ? { open: text(row.open), close: text(row.close) } : null; // null = band
  }
  const data = {
    address: [text(form.street), text(form.city)],
    phone: text(form.phone),
    email: text(form.email),
    guestsPerSlot: Number(form.guestsPerSlot),
    schedule,
  };
  const errors = validateSettings(data);
  if (hasErrors(errors)) return { ok: false, errors };

  try {
    // "...": file mein baad mein koi aur setting jodo to wo bhi bachi rahe
    await saveSettings({ ...(await readSettings()), ...data });
  } catch (error) {
    console.error("Settings save nahi hui:", error);
    return saveFailed;
  }

  updateTag("settings");
  return { ok: true, message: "Saved. The site is updated." };
}

// ---------- Photo, bookings aur messages ----------

// Browser photo ko pehle hi chhoti JPEG bana deta hai (components/admin/PhotoField.js).
// Yahan use Supabase Storage mein rakhte hain aur uska link wapas dete hain.
export async function uploadPhoto(formData) {
  if (!(await isLoggedIn())) return notLoggedIn;
  if (!db) return { ok: false, message: "Photo upload needs the database. Please paste a photo link instead." };

  try {
    const file = formData.get("photo");
    const bytes = Buffer.from(await file.arrayBuffer());
    // Har asli JPEG file FF D8 FF se shuru hoti hai
    if (bytes.subarray(0, 3).toString("hex") !== "ffd8ff") return { ok: false, message: "Please choose a photo." };

    const name = `${randomUUID()}.jpg`; // har photo ka naya naam, taaki purani photo cache se na dikhe
    const folder = db.storage.from("dishes");
    await run(folder.upload(name, bytes, { contentType: "image/jpeg", cacheControl: "31536000" }));
    return { ok: true, url: folder.getPublicUrl(name).data.publicUrl };
  } catch (error) {
    console.error("Photo upload nahi hui:", error);
    return { ok: false, message: "Could not upload the photo. Please try again." };
  }
}

export async function cancelReservation(id) {
  if (!(await isLoggedIn())) return notLoggedIn;
  try {
    await cancelBooking(Number(id));
  } catch (error) {
    console.error("Booking cancel nahi hui:", error);
    return saveFailed;
  }
  refresh(); // admin page ki list dobara lao
  return { ok: true };
}

export async function markMessage(id, handled) {
  if (!(await isLoggedIn())) return notLoggedIn;
  try {
    await setMessageHandled(Number(id), handled === true);
  } catch (error) {
    console.error("Message update nahi hua:", error);
    return saveFailed;
  }
  refresh();
  return { ok: true };
}
