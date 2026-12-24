import Link from "next/link";
import Button from "@/components/Button";
import Eyebrow from "@/components/Eyebrow";
import Reveal from "@/components/Reveal";
import OpenStatus from "@/components/OpenStatus";
import QuickBook from "@/components/QuickBook";
import { images } from "@/lib/images";
import { tastingMenu } from "@/lib/menu";
import { getSignatureDishes, getSettings } from "@/lib/content";
import { restaurant } from "@/lib/site";

// Chhote facts jo intro ke saath dikhte hain
const facts = [
  { number: "38", label: "seats, one sitting per table" },
  { number: "1", label: "white oak hearth, lit at 14:00 daily" },
  { number: "480", label: "wines in the vaulted cellar" },
  { number: "90 km", label: "the furthest our vegetables travel" },
];

const reviews = [
  {
    quote: "The turbot alone is worth the trip across the Channel. Warm, unhurried service that never interrupts the conversation.",
    name: "Margaux L.",
    note: "Dined in November",
  },
  {
    quote: "Our tenth anniversary at the counter by the hearth. The Jura pairing with the scallop was quietly perfect.",
    name: "Julian & Elena V.",
    note: "Dined in October",
  },
  {
    quote: "Hushed room, natural linen, sauces with real depth. We have already booked again for spring.",
    name: "Henrik L.",
    note: "Dined in September",
  },
];

// Chhota "View more →" link
function ArrowLink({ href, children, light = false }) {
  return (
    <Link
      href={href}
      className={`group self-start inline-flex items-center gap-2 py-3 -my-3 text-label-lg font-bold uppercase tracking-widest ${
        light ? "text-primary-container hover:text-warm-ivory" : "text-primary hover:text-charcoal"
      }`}
    >
      {children}
      <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
    </Link>
  );
}

export default async function Home() {
  const dishes = await getSignatureDishes();
  const { phone, schedule } = await getSettings();
  const [featured, ...otherReviews] = reviews;

  return (
    <>
      {/* 1. Hero: badi photo, heading, aaj open hai ya nahi, aur booking box */}
      <section className="relative min-h-[calc(100svh-120px)] flex items-end bg-charcoal overflow-hidden">
        <img src={images.hero.src} alt={images.hero.alt} fetchPriority="high" className="absolute inset-0 w-full h-full object-cover animate-[heroZoom_12s_ease-out_forwards]" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/55 to-charcoal/10" aria-hidden="true" />
        {/* Text ke peeche halka andhera, taaki chamakti lights par bhi saaf padha jaye */}
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/70 to-transparent" aria-hidden="true" />
        <div className="relative w-full max-w-7xl mx-auto px-5 md:px-12 pb-10 md:pb-14 pt-32 flex flex-col gap-10">
          <div className="max-w-2xl flex flex-col gap-5">
            <OpenStatus schedule={schedule} light />
            <h1 className="font-display text-display-md md:text-[84px] md:leading-[88px] font-medium text-warm-ivory text-balance">
              Cooked over fire. Served without hurry.
            </h1>
            <p className="text-body-lg text-sand-beige max-w-xl">
              A thirty-eight seat dining room behind a limestone courtyard on Rue Saint-Honoré. Tasting menu and à la carte.
            </p>
          </div>
          <QuickBook />
        </div>
      </section>

      {/* 2. Intro + facts */}
      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-5 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <Reveal className="lg:col-span-7">
            <Eyebrow>The House</Eyebrow>
            <p className="font-display text-headline-lg md:text-[40px] md:leading-[50px] mt-6 text-balance">
              French classical discipline, the warmth of a Piedmontese hearth, and a kitchen that buys only what the boats and farms brought in that morning.
            </p>
          </Reveal>
          <dl className="lg:col-span-5 grid grid-cols-2 gap-x-8 gap-y-10 self-end">
            {facts.map((f, i) => (
              <Reveal key={f.label} delay={i * 100}>
                <dt className="font-display text-display-md text-primary">{f.number}</dt>
                <dd className="text-body-sm text-muted mt-1 border-t border-outline-variant pt-3">{f.label}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* 3. Aaj raat ka tasting menu */}
      <section className="bg-charcoal text-warm-ivory">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2">
          <div className="relative min-h-[420px] lg:min-h-full overflow-hidden">
            <img src={images.hearth.src} alt={images.hearth.alt} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
          </div>
          <div className="px-5 md:px-12 lg:px-16 py-16 md:py-24 flex flex-col gap-8">
            <Reveal>
              <Eyebrow light>Tonight&apos;s Tasting Menu</Eyebrow>
              <div className="flex items-baseline justify-between gap-4 mt-4">
                <h2 className="font-display text-headline-lg md:text-display-md">{tastingMenu.title}</h2>
                <span className="font-mono text-headline-sm text-primary-container">{tastingMenu.price}</span>
              </div>
            </Reveal>
            <div className="flex flex-col">
              {tastingMenu.courses.map((c, i) => (
                <Reveal key={c.name} delay={i * 60}>
                  <div className="flex gap-5 py-4 border-b border-warm-ivory/10">
                    <span className="font-mono text-body-sm text-muted-bronze pt-1 w-6">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <p className="font-display text-headline-sm">{c.name}</p>
                      <p className="text-body-sm text-sand-beige/80">{c.detail}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
            <p className="text-body-sm text-sand-beige/80">
              {tastingMenu.pairing}. {tastingMenu.note}
            </p>
            <ArrowLink href="/menu" light>See the à la carte</ArrowLink>
          </div>
        </div>
      </section>

      {/* 4. Kuch dishes, photo ke saath (card nahi, magazine jaisa) */}
      {dishes.length > 0 && (
        <section className="py-20 md:py-28">
          <div className="max-w-7xl mx-auto px-5 md:px-12">
            <div className="flex items-end justify-between gap-4 mb-10">
              <h2 className="font-display text-headline-lg md:text-display-md">From the hearth this winter</h2>
              <span className="hidden md:block"><ArrowLink href="/menu">Full menu</ArrowLink></span>
            </div>
            {/* Mobile par side mein swipe hota hai (scroll-px-5 = pehli photo kinare se chipke nahi) */}
            <div className="flex md:grid md:grid-cols-3 gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory scroll-px-5 -mx-5 px-5 md:mx-0 md:px-0 pb-6">
              {dishes.map((dish, i) => (
                <Reveal key={dish.id} delay={i * 120} className="shrink-0 w-[78%] md:w-auto snap-start">
                  <figure className="group">
                    <div className={`overflow-hidden rounded ${i === 1 ? "aspect-[4/5] md:mt-12" : "aspect-[4/5]"}`}>
                      <img src={dish.image.src} alt={dish.image.alt} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    </div>
                    <figcaption className="mt-4 flex items-baseline justify-between gap-4">
                      <span>
                        <span className="block text-label-md font-bold uppercase tracking-widest text-olive-green">{dish.course}</span>
                        <span className="font-display text-headline-sm">{dish.name}</span>
                      </span>
                      <span className="font-mono text-body-md text-primary">{dish.price}</span>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. Chef */}
      <section className="py-20 md:py-28 bg-surface-low">
        <div className="max-w-7xl mx-auto px-5 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <Reveal className="lg:col-span-5">
            <div className="aspect-[4/5] rounded overflow-hidden bg-sand-beige">
              <img src={images.chef.src} alt={images.chef.alt} loading="lazy" className="w-full h-full object-cover" />
            </div>
          </Reveal>
          <Reveal className="lg:col-span-7 flex flex-col gap-6" delay={150}>
            <Eyebrow>In the Kitchen</Eyebrow>
            <blockquote className="font-display text-headline-lg md:text-display-md font-medium text-balance">
              “Three things on the plate, never four. If the turbot is good, it does not need my help.”
            </blockquote>
            <p className="text-body-md text-muted max-w-xl">
              Henri Delacroix cooked in Lyon, Alba and Copenhagen before opening {restaurant.name} in 2021. He still lights the hearth himself every afternoon, and still answers the phone on Tuesdays.
            </p>
            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-outline-variant">
              <div>
                <p className="font-bold">Henri Delacroix</p>
                <p className="text-body-sm text-muted">Chef-Patron</p>
              </div>
              <ArrowLink href="/about">Our story</ArrowLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. Photos: dining room aur cellar */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-5 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:h-[560px]">
            <Reveal className="md:col-span-2 h-full">
              <div className="relative h-full min-h-[280px] rounded overflow-hidden group">
                <img src={images.diningRoom.src} alt={images.diningRoom.alt} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <p className="absolute left-5 bottom-5 bg-surface/90 backdrop-blur px-4 py-2 rounded text-body-sm">The main room · 32 seats</p>
              </div>
            </Reveal>
            <div className="grid grid-cols-2 md:grid-cols-1 gap-4">
              <Reveal delay={120} className="h-full">
                <div className="relative h-full min-h-[180px] rounded overflow-hidden group">
                  <img src={images.cellar.src} alt={images.cellar.alt} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <p className="absolute left-3 bottom-3 bg-surface/90 backdrop-blur px-3 py-1 rounded text-body-sm">The cellar</p>
                </div>
              </Reveal>
              <Reveal delay={240} className="h-full">
                <div className="relative h-full min-h-[180px] rounded overflow-hidden group">
                  <img src={images.dessert.src} alt={images.dessert.alt} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <p className="absolute left-3 bottom-3 bg-surface/90 backdrop-blur px-3 py-1 rounded text-body-sm">Dessert, poured tableside</p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Guests kya kehte hain: ek bada quote, do chhote */}
      <section className="py-20 md:py-28 border-t border-outline-variant">
        <div className="max-w-7xl mx-auto px-5 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <Reveal className="lg:col-span-7">
            <Eyebrow>From the guestbook</Eyebrow>
            <blockquote className="mt-6">
              <p className="font-display text-headline-lg md:text-[40px] md:leading-[50px] italic text-balance">“{featured.quote}”</p>
              <footer className="mt-6 text-body-sm text-muted">
                <span className="font-bold text-charcoal">{featured.name}</span> · {featured.note}
              </footer>
            </blockquote>
          </Reveal>
          <div className="lg:col-span-5 flex flex-col gap-8 lg:pt-12">
            {otherReviews.map((r, i) => (
              <Reveal key={r.name} delay={i * 120}>
                <blockquote className="border-l-2 border-muted-bronze pl-6">
                  <p className="text-body-md italic">“{r.quote}”</p>
                  <footer className="mt-3 text-body-sm text-muted">
                    <span className="font-bold text-charcoal">{r.name}</span> · {r.note}
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Do raaste: table book karo, ya private dining */}
      <section className="grid grid-cols-1 md:grid-cols-2">
        <div className="bg-primary text-white px-5 md:px-12 lg:px-16 py-16 md:py-24 flex flex-col gap-6 justify-center">
          <Eyebrow light>Reservations</Eyebrow>
          <h2 className="font-display text-headline-lg md:text-display-md">Join us by the hearth</h2>
          <p className="text-body-md text-primary-container max-w-md">
            Tables open sixty days ahead. Parties of one to six can book online; we hold each table for fifteen minutes.
          </p>
          <div><Button href="/reservations" variant="light">Book a table</Button></div>
        </div>
        <div className="relative min-h-[420px] flex items-end overflow-hidden group">
          <img src={images.privateDining.src} alt={images.privateDining.alt} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 to-charcoal/20" aria-hidden="true" />
          <div className="relative px-5 md:px-12 lg:px-16 py-12 flex flex-col gap-4 text-warm-ivory">
            <Eyebrow light>Private Dining</Eyebrow>
            <h2 className="font-display text-headline-lg">The cellar table, for up to twelve</h2>
            <p className="text-body-md text-sand-beige max-w-md">Birthdays, quiet business dinners, the occasional proposal. Call <a href={`tel:${phone.replaceAll(" ", "")}`} className="whitespace-nowrap underline underline-offset-4">{phone}</a> or write to us.</p>
            <ArrowLink href="/contact" light>Enquire</ArrowLink>
          </div>
        </div>
      </section>
    </>
  );
}
