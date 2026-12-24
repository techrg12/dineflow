// Form check karne ke simple rules.
// Ye file browser (form) aur server (app/api) dono mein use hoti hai, taaki rules ek hi jagah rahein.

import { booking } from "./site";
import { isBookableDate } from "./availability";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Internet se aaye data mein se sirf apne fields lo, saaf text bana kar.
// Isse form mein chhupa kar bheji hui koi extra cheez database tak nahi pahunchti.
export function cleanForm(body, fields) {
  const data = {};
  for (const field of fields) data[field] = String(body?.[field] ?? "").trim();
  return data;
}

// Bahut lamba text (spam) rokne ke liye
const isTooLong = (text, max) => (text || "").length > max;

// Har function ek "errors" object deta hai. Khaali object {} matlab sab theek hai.
export function validateReservation(data) {
  const errors = {};
  if (!data.name || data.name.trim().length < 2) errors.name = "Please enter your full name.";
  if (isTooLong(data.name, 100)) errors.name = "Please use a shorter name.";
  if (!emailPattern.test(data.email || "") || isTooLong(data.email, 200)) errors.email = "Please enter a valid email address.";
  if (!data.phone || data.phone.replace(/\D/g, "").length < 6 || isTooLong(data.phone, 40)) errors.phone = "Please enter a valid phone number.";
  if (!data.date) errors.date = "Please select a dining date.";
  else if (!isBookableDate(data.date)) errors.date = `Please choose a date within the next ${booking.daysAhead} days.`;
  if (!data.time) errors.time = "Please choose a seating time.";
  const guests = Number(data.guests);
  if (!Number.isInteger(guests) || guests < 1 || guests > booking.maxGuests) errors.guests = `We seat 1 to ${booking.maxGuests} guests online.`;
  if (isTooLong(data.notes, 1000) || isTooLong(data.occasion, 50)) errors.notes = "Please keep your note under 1000 characters.";
  return errors;
}

export function validateContact(data) {
  const errors = {};
  if (!data.name || data.name.trim().length < 2) errors.name = "Please enter your name.";
  if (isTooLong(data.name, 100)) errors.name = "Please use a shorter name.";
  if (!emailPattern.test(data.email || "") || isTooLong(data.email, 200)) errors.email = "Please enter a valid email address.";
  if (!data.message || data.message.trim().length < 5) errors.message = "Please include a short message.";
  if (isTooLong(data.message, 5000) || isTooLong(data.subject, 100)) errors.message = "Please keep your message under 5000 characters.";
  return errors;
}

// ---------- Admin panel ke forms ----------

export function validateDish(dish) {
  const errors = {};
  if (!dish.name) errors.name = "Please enter the dish name.";
  if (!dish.price) errors.price = "Please enter a price, e.g. €24.";
  if (!dish.description) errors.description = "Please add a short description.";
  if (dish.photo && !/^(https:\/\/|\/)/.test(dish.photo)) errors.photo = "Use a link starting with https:// or a path like /images/dish.jpg.";
  // Home page par dish badi photo ke saath dikhti hai
  if (dish.signature && !dish.photo) errors.photo = "Dishes on the home page need a photo.";
  return errors;
}

export function validateSettings(settings) {
  const errors = {};
  if (!settings.address[0]) errors.street = "Please enter the street address.";
  if (!settings.address[1]) errors.city = "Please enter the postcode and city.";
  if (settings.phone.replace(/\D/g, "").length < 6) errors.phone = "Please enter a valid phone number.";
  if (!emailPattern.test(settings.email)) errors.email = "Please enter a valid email address.";
  const perSlot = settings.guestsPerSlot;
  if (!Number.isInteger(perSlot) || perSlot < booking.maxGuests || perSlot > 500) {
    errors.guestsPerSlot = `Please enter a whole number, ${booking.maxGuests} or more.`;
  }
  const time = /^([01]\d|2[0-3]):[0-5]\d$/;
  for (const day of Object.values(settings.schedule)) {
    if (day && !(time.test(day.open) && time.test(day.close) && day.open < day.close)) {
      errors.schedule = "Closing time must be later than opening time on the same day (23:59 at the latest).";
    }
  }
  return errors;
}

// Kya koi error hai?
export function hasErrors(errors) {
  return Object.keys(errors).length > 0;
}
