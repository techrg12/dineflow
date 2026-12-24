// Saari photos ek jagah. Ye sab Unsplash se hain (free, Unsplash License: commercial use bhi allowed).
// Credit dena zaroori nahi, phir bhi har photo ke saath photographer ka naam aur link rakha hai.
// Apni photos lagani hon to public/images/ mein daalo aur "src" badlo, jaise "/images/hero.jpg"

// Unsplash URL mein width de sakte hain, wo utni hi badi photo bhejta hai (page fast rehta hai)
function unsplash(id, width = 1200) {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=80`;
}

export const images = {
  hero: {
    src: unsplash("1774989423979-6a7bf5add3f0", 2000),
    alt: "Warm, softly lit dining room with amber pendant lamps",
    credit: { name: "Leonardo Ziaja", link: "https://unsplash.com/photos/Ph7Y42lXzyw" },
  },
  diningRoom: {
    src: unsplash("1766832255363-c9f060ade8b0", 1600),
    alt: "Dining tables laid with white linen in a cosy wood-panelled room",
    credit: { name: "Tanja Tepavac", link: "https://unsplash.com/photos/jSH-7IjJVsQ" },
  },
  hearth: {
    src: unsplash("1558030089-02acba3c214e", 1600),
    alt: "Meat roasting over an open wood fire",
    credit: { name: "Emerson Vieira", link: "https://unsplash.com/photos/_aR4l6fj6wQ" },
  },
  chef: {
    src: unsplash("1577219491135-ce391730fb2c", 1200),
    alt: "Chef in an apron plating a dish under copper lamps",
    credit: { name: "Louis Hansel", link: "https://unsplash.com/photos/v3OlBE6-fhU" },
  },
  cellar: {
    src: unsplash("1765850258613-9e671f59a9ad", 1600),
    alt: "Rows of wine bottles resting in a dark cellar",
    credit: { name: "Joao Vitor Marcilio", link: "https://unsplash.com/photos/ixVqS-tgSrg" },
  },
  scallops: {
    src: unsplash("1659275797510-24c70f1b67d2"),
    alt: "Seared scallops topped with caviar in a golden sauce",
    credit: { name: "Luna Wang", link: "https://unsplash.com/photos/cyLmeVrFO3I" },
  },
  turbot: {
    src: unsplash("1660652377925-d615178531db"),
    alt: "Roasted white fish with microgreens and charred lemon on a blue plate",
    credit: { name: "Jessica Hearn", link: "https://unsplash.com/photos/2LXuRH4JCEM" },
  },
  venison: {
    src: unsplash("1600663791817-d74f5196ba29"),
    alt: "Dark jus being spooned over roasted meat and vegetables",
    credit: { name: "Carla Martinesi", link: "https://unsplash.com/photos/ZW9CSUdANqw" },
  },
  dessert: {
    src: unsplash("1556940185-a527df03afcd"),
    alt: "Warm chocolate sauce poured over a dark chocolate dome",
    credit: { name: "Zahir Namane", link: "https://unsplash.com/photos/Ug-k7cBJgz8" },
  },
  privateDining: {
    src: unsplash("1759774310887-1c62776ba950", 1600),
    alt: "Candlelit private dining table set for a group in a wood-panelled room",
    credit: { name: "Magic Fan", link: "https://unsplash.com/photos/JlHPjprSd20" },
  },
  candleTable: {
    src: unsplash("1775340965364-64be29c25f1c", 1400),
    alt: "A single candle glowing on a linen-covered table in a dim dining room",
    credit: { name: "Sara Abilova", link: "https://unsplash.com/photos/9jNYTFpa2gs" },
  },
};
