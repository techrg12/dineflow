// Dishes ab lib/data/menu.json mein hain aur /admin page se badalti hain (padhne ke liye: lib/content.js ka getMenu).
//
// Har dish mein:
//   id, name, price, description
//   tags        -> neeche wali list se (filter aur AI ke kaam aayega)
//   image       -> { src, alt } ya null (photo ho to bada card banta hai)
//   signature   -> true ho to home page par bhi dikhegi

export const dishTags = ["Vegetarian", "Plant-Based", "Non-Alcoholic"];

// Tasting menu abhi admin panel mein nahi hai, ise yahin badlo
export const tastingMenu = {
  title: "Seven Courses",
  price: "€165",
  pairing: "Optional Sommelier Wine Pairing €95",
  note: "Served to the whole table. Last seating 21:00. Allow around two and a half hours.",
  // Aaj raat ka tasting menu, course by course
  courses: [
    { name: "Gougère & Comté 36 mois", detail: "Warm from the hearth, with a glass of grower Champagne" },
    { name: "Orkney Scallop", detail: "Saffron velouté, crisp leek, Oscietra caviar" },
    { name: "Celeriac & Périgord Truffle", detail: "Salt-baked over embers, aged Comté espuma" },
    { name: "Brittany Turbot", detail: "Roasted on the bone, sea fennel beurre blanc" },
    { name: "Sologne Venison", detail: "Charred winter roots, wild blackberry jus" },
    { name: "Comice Pear", detail: "Poached in Sauternes, crème fraîche sorbet" },
    { name: "Hazelnut & Valrhona", detail: "Mille-feuille, smoked vanilla ice cream" },
  ],
};
