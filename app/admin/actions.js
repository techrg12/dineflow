"use server";

// Admin panel ke buttons yahan aate hain. Ye saara code server par chalta hai.
// Har function sabse pehle login check karta hai, kyunki in functions ko
// koi bhi seedha call kar sakta hai, bina /admin page khole.

import { randomUUID } from "node:crypto";
import { updateTag } from "next/cache";
import { checkPassword, isLoggedIn, startSession, endSession } from "@/lib/auth";
import { readMenu, saveMenu, readSettings, saveSettings } from "@/lib/content";
import { dishTags } from "@/lib/menu";
import { validateDish, validateSettings, hasErrors } from "@/lib/validate";

const notLoggedIn = { ok: false, message: "Your session has ended. Please refresh the page and log in again." };
const saveFailed = { ok: false, message: "Could not save. This server may not allow saving files (Vercel does not)." };

// Form se aayi value ko saaf text banao
const text = (value) => String(value ?? "").trim();

// oldResult = pichhla jawab (useActionState deta hai, yahan kaam nahi aata)
export async function login(oldResult, formData) {
  if (!checkPassword(formData.get("password"))) {
    // 1 second ruko, taaki koi program jaldi jaldi password guess na kar sake
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return { ok: false, message: "Wrong password." };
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
