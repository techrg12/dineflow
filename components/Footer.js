import Link from "next/link";
import Logo from "./Logo";
import { restaurant, getHours } from "@/lib/site";
import { getSettings } from "@/lib/content";

export default async function Footer() {
  const { address, phone, email, schedule } = await getSettings();

  return (
    <footer className="bg-charcoal text-warm-ivory">
      <div className="max-w-7xl mx-auto px-5 md:px-12 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="flex flex-col gap-3">
            <Logo light />
            <p className="text-body-sm text-sand-beige">
              {restaurant.tagline}
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="text-label-md font-bold uppercase tracking-widest text-primary-container">Location</h3>
            <p className="text-body-sm text-sand-beige">
              {address[0]}
              <br />
              {address[1]}
            </p>
            <a href={`tel:${phone.replaceAll(" ", "")}`} className="py-2.5 lg:py-0 font-mono text-warm-ivory hover:text-primary-container">
              {phone}
            </a>
            <a href={`mailto:${email}`} className="py-3 lg:py-0 text-body-sm text-primary-container hover:text-warm-ivory">
              {email}
            </a>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="text-label-md font-bold uppercase tracking-widest text-primary-container">Opening Hours</h3>
            <dl className="flex flex-col gap-1 text-body-sm text-sand-beige tabular-nums">
              {getHours(schedule).map((row) => (
                <div key={row.days} className="flex justify-between gap-4">
                  <dt>{row.days}</dt>
                  <dd>{row.time}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="text-label-md font-bold uppercase tracking-widest text-primary-container">Explore</h3>
            {/* Phone par links ke beech zyada jagah, taaki ungli se aasani se dab jayein */}
            <ul className="flex flex-col lg:gap-1 text-body-sm text-sand-beige">
              <li><Link href="/menu" className="block py-3 lg:py-0 hover:text-warm-ivory">Seasonal Menu</Link></li>
              <li><Link href="/about" className="block py-3 lg:py-0 hover:text-warm-ivory">Chef &amp; Philosophy</Link></li>
              <li><Link href="/reservations" className="block py-3 lg:py-0 hover:text-warm-ivory">Reservations</Link></li>
              <li><Link href="/contact" className="block py-3 lg:py-0 hover:text-warm-ivory">Contact &amp; Private Dining</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-muted flex flex-col sm:flex-row items-center justify-between gap-2 text-body-sm text-sand-beige">
          <p>© 2026 {restaurant.name}. {restaurant.footerNote}</p>
          <p>
            Photos from{" "}
            <a href="https://unsplash.com" target="_blank" rel="noopener noreferrer" className="inline-block py-3 lg:py-0 underline hover:text-warm-ivory">
              Unsplash
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
