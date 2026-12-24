// Form check karne ke simple rules.
// Ye file browser (form) aur server (app/api) dono mein use hoti hai, taaki rules ek hi jagah rahein.

import { booking } from "./site";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Har function ek "errors" object deta hai. Khaali object {} matlab sab theek hai.
export function validateReservation(data) {
  const errors = {};
  if (!data.name || data.name.trim().length < 2) errors.name = "Please enter your full name.";
  if (!emailPattern.test(data.email || "")) errors.email = "Please enter a valid email address.";
  if (!data.phone || data.phone.replace(/\D/g, "").length < 6) errors.phone = "Please enter a valid phone number.";
  if (!data.date) errors.date = "Please select a dining date.";
  if (!data.time) errors.time = "Please choose a seating time.";
  const guests = Number(data.guests);
  if (!guests || guests < 1 || guests > booking.maxGuests) errors.guests = `We seat 1 to ${booking.maxGuests} guests online.`;
  return errors;
}

export function validateContact(data) {
  const errors = {};
  if (!data.name || data.name.trim().length < 2) errors.name = "Please enter your name.";
  if (!emailPattern.test(data.email || "")) errors.email = "Please enter a valid email address.";
  if (!data.message || data.message.trim().length < 5) errors.message = "Please include a short message.";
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
