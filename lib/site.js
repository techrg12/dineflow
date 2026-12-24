// Website ki basic info ek jagah. Naam ya tagline badalna ho to yahan badlo.
// Address, phone, email aur hours /admin page se badalte hain (lib/data/settings.json).
// Baad mein AI concierge bhi yahi info padh kar sawaalon ke jawab de sakta hai.

// Upar ke menu ke links. Naya page add karna ho to yahan add karo.
export const navLinks = [
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "Our Story" },
  { href: "/contact", label: "Visit" },
];

export const restaurant = {
  name: "Dineflow",
  tagline: "A thirty-eight seat dining room on Rue Saint-Honoré, cooking over a single white oak hearth since 2021.",
  instagram: "@dineflow.paris",
  footerNote: "A portfolio demo.", // asli client ke liye "All rights reserved." kar do
  metro: "Palais Royal – Musée du Louvre (lines 1, 7)",
};

// Din ke naam. 0 = Sunday, 6 = Saturday (JavaScript ka getDay() bhi yahi number deta hai)
export const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

// Schedule se "Tue – Thu  18:00 – 22:30" jaisi lines banata hai (Footer aur Contact page ke liye).
// Jin dino ka time same hai wo ek line mein jud jaate hain.
export function getHours(schedule) {
  const timeOf = (day) => (schedule[day] ? `${schedule[day].open} – ${schedule[day].close}` : "Closed");
  const shortName = (day) => dayNames[day].slice(0, 3);

  // Wahan se shuru karo jahan time badalta hai, taaki "Sun – Mon" jaisa group toote nahi
  let start = 1;
  while (start < 7 && timeOf(start) === timeOf(start - 1)) start++;

  const groups = [];
  for (let i = 0; i < 7; i++) {
    const day = (start + i) % 7;
    const last = groups[groups.length - 1];
    if (last && last.time === timeOf(day)) last.to = day;
    else groups.push({ from: day, to: day, time: timeOf(day) });
  }
  return groups.map((g) => ({
    days: g.from === g.to ? shortName(g.from) : `${shortName(g.from)} – ${shortName(g.to)}`,
    time: g.time,
  }));
}

// Upar ki patti mein chhota sa announcement. Na chahiye to null kar do.
export const announcement = {
  text: "Réveillon, 31 December: a nine-course New Year's Eve menu by the hearth, €295.",
  linkLabel: "Book now",
  href: "/reservations?date=2026-12-31",
};

// Online booking ke rules (reservation form aur server dono yahi use karte hain)
export const booking = {
  times: ["18:00", "18:30", "19:15", "20:00", "20:45", "21:30"],
  maxGuests: 6,
  daysAhead: 60, // kitne din aage tak booking khuli hai
};
