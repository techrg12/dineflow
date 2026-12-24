import Button from "@/components/Button";
import Eyebrow from "@/components/Eyebrow";
import Reveal from "@/components/Reveal";
import { images } from "@/lib/images";
import { restaurant } from "@/lib/site";

export const metadata = {
  title: "Our Story",
  description: "Chef Henri Delacroix, the white oak hearth and the limestone cellar.",
};

// Teen cheezein jo har service ko guide karti hain
const pillars = [
  {
    icon: "01",
    title: "Seasonal Provenance",
    text: "Line-caught fish arrives daily from small day-boats in Finistère, paired with heirloom roots and herbs from biodynamic growers in Normandy.",
  },
  {
    icon: "02",
    title: "White Oak Hearth",
    text: "Seasoned Loire white oak and fruitwood embers give subtle smoke and caramelization without masking delicate coastal flavours.",
  },
  {
    icon: "03",
    title: "Cellar & Hospitality",
    text: "Head Sommelier Camille Laurent curates 480 old-world vintages and house-made botanical infusions tailored to each course.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Story heading + photo */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-5 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="flex flex-col gap-6">
            <Eyebrow>Our Story</Eyebrow>
            <h1 className="font-display text-display-md md:text-display-lg font-medium text-balance">
              A House Built Around Live Fire &amp; Quiet Craft.
            </h1>
            <p className="text-body-lg text-muted">
              Henri and Camille opened {restaurant.name} in March 2021, in a former bookbinder's workshop off Rue Saint-Honoré. There is one hearth, one sitting per table and thirty-eight seats, so nothing leaves the fire and waits.
            </p>
          </div>
          <div className="aspect-[4/3] rounded overflow-hidden bg-sand-beige">
            <img src={images.hearth.src} alt={images.hearth.alt} className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* Chef */}
      <section className="py-16 md:py-24 bg-surface-low">
        <div className="max-w-7xl mx-auto px-5 md:px-12 grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-2 aspect-[4/5] rounded overflow-hidden bg-sand-beige">
            <img src={images.chef.src} alt={images.chef.alt} loading="lazy" className="w-full h-full object-cover" />
          </div>
          <div className="lg:col-span-3 flex flex-col gap-6">
            <Eyebrow>Chef-Patron</Eyebrow>
            <h2 className="font-display text-headline-lg md:text-display-md font-medium">Henri Delacroix</h2>
            <p className="text-body-lg text-muted">
              Born in Annecy and trained in classical French brigades in Lyon before six years in Piedmont and Copenhagen, Henri developed a cuisine defined by restraint: intense stocks, precise open-ember roasting and bright coastal acidity.
            </p>
            <blockquote className="font-display text-headline-md italic border-l-2 border-muted-bronze pl-6">
              “A great dish never needs more than three voices on the plate. Our role is simply to let the turbot, the winter truffle or the aged Burgundy speak clearly.”
            </blockquote>
          </div>
        </div>
      </section>

      {/* Teen pillars */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-5 md:px-12">
          <div className="text-center flex flex-col gap-3 mb-12">
            <Eyebrow>Craft &amp; Provenance</Eyebrow>
            <h2 className="font-display text-headline-lg">What Guides Every Service</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 120}>
                <article className="h-full flex flex-col gap-4 p-8 border-t-2 border-muted-bronze bg-surface-low">
                  <span className="font-mono text-body-sm text-muted-bronze" aria-hidden="true">{p.icon}</span>
                  <h3 className="font-display text-headline-sm">{p.title}</h3>
                  <p className="text-body-md text-muted">{p.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Cellar */}
      <section className="bg-charcoal text-warm-ivory">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 items-stretch">
          <div className="aspect-[4/3] lg:aspect-auto">
            <img src={images.cellar.src} alt={images.cellar.alt} loading="lazy" className="w-full h-full object-cover" />
          </div>
          <div className="px-5 md:px-12 py-16 md:py-24 flex flex-col gap-6 justify-center">
            <Eyebrow light>The Limestone Cellar</Eyebrow>
            <h2 className="font-display text-headline-lg md:text-display-md font-medium">480 Vintages &amp; Private Tastings</h2>
            <p className="text-body-lg text-sand-beige">
              Beneath the main dining room sits our 18th-century vaulted cellar, housing grower Champagnes, mature white Burgundies and Barolo vintages alongside a private twelve-seat tasting table.
            </p>
            <div>
              <Button href="/reservations" variant="light">Reserve a Table</Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
