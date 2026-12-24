# Dineflow

Paris ke ek open-hearth restaurant ki website. Next.js + Tailwind CSS, simple JavaScript.

## Kaise chalayein

```bash
npm install     # pehli baar sirf
npm run dev     # phir browser mein kholo: http://localhost:3000
```

## Pages

| URL | File |
| --- | --- |
| `/` | `app/page.js` |
| `/menu` | `app/menu/page.js` |
| `/about` | `app/about/page.js` |
| `/reservations` | `app/reservations/page.js` |
| `/contact` | `app/contact/page.js` |
| `/admin` | `app/admin/page.js` (password chahiye) |

## Folder kya hai

| Jagah | Kya hai |
| --- | --- |
| `app/globals.css` | Design system: saare colors, fonts, text sizes |
| `app/layout.js` | Har page ka common frame: fonts, Navbar, Footer |
| `app/api/` | Server wala code. Abhi `reservations` aur `contact` forms yahan aate hain |
| `components/` | Chhote reusable parts: Navbar, Footer, Button, DishCard, Field, forms |
| `lib/data/menu.json` | Saari dishes. `/admin` se badalti hain |
| `lib/data/settings.json` | Address, phone, email, hours. `/admin` se badalte hain |
| `lib/content.js` | Upar ki dono files ko padhna aur save karna |
| `lib/auth.js` | Admin login (password aur cookie) |
| `lib/site.js` | Restaurant ka naam, tagline, announcement, booking times |
| `lib/menu.js` | Tasting menu aur dish tags |
| `lib/availability.js` | Kaunse din/time par table khaali hai (abhi demo pattern, baad mein database) |
| `lib/images.js` | Saari photos ke links (Unsplash, free licence, photographer credit ke saath) |
| `lib/validate.js` | Form check karne ke rules (browser aur server dono use karte hain) |

**Restaurant ka naam badalna hai?** Bas `lib/site.js` mein `name` badlo.

## Admin panel

1. `.env.local` file kholo, wahan `ADMIN_PASSWORD` hai. Apna password rakh lo.
2. `http://localhost:3000/admin` kholo aur login karo.
3. Dish ya settings badlo aur Save dabao. Site par turant dikhega.

**Vercel par save nahi hoga.** Wahan files read-only hoti hain, isliye admin panel mein "Could not save" aayega.
Live karne se pehle `lib/content.js` ke `readMenu`, `saveMenu`, `readSettings` aur `saveSettings` ko database se jodna hoga.
Vercel par `ADMIN_PASSWORD` bhi Environment Variables mein dalna hoga.

## AI baad mein kahan lagega

Code aise rakha hai ki AI features alag se jud sakein, baaki site ko chhede bina:

- **Chat concierge**: `app/api/chat/route.js` banao. Wo `lib/content.js` ke `getSettings()` (hours, address) aur `getMenu()` se data lekar jawab de sakta hai. AI wala code `lib/ai.js` mein rakhna.
- **Menu recommendations** ("veg kya hai?", "wine pairing?"): `getMenu()` ki har dish mein `tags` already hain, wahi AI ko bhejo.
- **Smart booking / contact**: `app/api/reservations/route.js` aur `app/api/contact/route.js` mein comment likha hai ki kahan AI ya database judega.
- API key hamesha `.env.local` mein rakhna, code mein kabhi nahi.
