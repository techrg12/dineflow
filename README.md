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
| `app/api/` | Server wala code: `availability` (khaali times), `reservations` aur `contact` forms |
| `components/` | Chhote reusable parts: Navbar, Footer, Button, DishCard, Field, forms |
| `supabase/schema.sql` | Database ki tables. Supabase mein ek baar chalani hoti hai |
| `lib/db.js` | Database (Supabase) se connection |
| `lib/data/menu.json` | Shuruaati dishes. `/admin` se pehli baar save karne ke baad database wali dikhti hain |
| `lib/data/settings.json` | Shuruaati address, phone, email, hours. Ye bhi `/admin` se badalte hain |
| `lib/content.js` | Menu aur settings padhna aur save karna |
| `lib/bookings.js` | Bookings aur contact messages database mein |
| `lib/email.js` | Booking aur message ke emails (Resend) |
| `lib/limit.js` | Baar baar login ya form bhejne par rok |
| `lib/auth.js` | Admin login (password aur cookie) |
| `lib/site.js` | Restaurant ka naam, tagline, announcement, booking times |
| `lib/menu.js` | Tasting menu aur dish tags |
| `lib/availability.js` | Kaunse din/time par table khaali hai (asli bookings se) |
| `lib/images.js` | Saari photos ke links (Unsplash, free licence, photographer credit ke saath) |
| `lib/validate.js` | Form check karne ke rules (browser aur server dono use karte hain) |

**Restaurant ka naam badalna hai?** Bas `lib/site.js` mein `name` badlo.

## Admin panel

`/admin` par owner bookings aur messages dekhta hai, aur menu, photos, hours aur "Guests per booking time" badalta hai.

- Password `ADMIN_PASSWORD` mein hai aur kam se kam 12 characters ka hona chahiye, warna login band rehta hai.
- 15 minute mein 5 galat koshish ke baad login ruk jaata hai.
- Password badalte hi purane saare logins band ho jaate hain.

## Database aur email jodna

Bina database ke site chalti hai, par booking, contact form aur photo upload band rehte hain.

1. [supabase.com](https://supabase.com) par project banao (Paris ke paas wala region chuno).
2. Dashboard > SQL Editor mein `supabase/schema.sql` ki poori file paste karke Run dabao.
3. `.env.example` ko `.env.local` naam se copy karo aur values bharo. Har value kahan milegi, usi file mein likha hai.
4. `npm run dev` dobara chalao.

Email ke liye [resend.com](https://resend.com) par restaurant ka domain verify karna hoga. Email na juda ho to bookings phir bhi `/admin` mein dikhti hain.

## Vercel par live karna

1. Vercel mein GitHub repo import karo.
2. Settings > Environment Variables mein `.env.example` wali saari values dalo.
3. Deploy karo. Baad mein koi value badlo to Redeploy karna zaroori hai.
4. Ek test booking karo, dekho ki `/admin` mein aayi aur email mila, phir use cancel kar do.

## Client ko dene se pehle badalna zaroori

- `lib/site.js`: naam, tagline, metro, announcement, `footerNote`
- `app/page.js` ke `reviews` aur `facts`: ye banaye hue hain, client ke asli reviews hi lagao
- `app/about/page.js`: chef aur restaurant ki kahani
- `lib/menu.js`: tasting menu. `lib/images.js`: photos
- Site guests ka naam, phone aur email save karti hai, isliye client ko privacy policy page chahiye hoga

## AI baad mein kahan lagega

Code aise rakha hai ki AI features alag se jud sakein, baaki site ko chhede bina:

- **Chat concierge**: `app/api/chat/route.js` banao. Wo `lib/content.js` ke `getSettings()` (hours, address) aur `getMenu()` se data lekar jawab de sakta hai. AI wala code `lib/ai.js` mein rakhna.
- **Menu recommendations** ("veg kya hai?", "wine pairing?"): `getMenu()` ki har dish mein `tags` already hain, wahi AI ko bhejo.
- **Smart booking / contact**: `app/api/reservations/route.js` aur `app/api/contact/route.js` mein booking aur message save hote hain, AI wahin judega.
- API key hamesha `.env.local` mein rakhna, code mein kabhi nahi.
