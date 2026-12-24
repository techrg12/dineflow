import Button from "@/components/Button";
import Eyebrow from "@/components/Eyebrow";
import MenuTabs from "@/components/MenuTabs";
import { tastingMenu } from "@/lib/menu";
import { getMenu } from "@/lib/content";

export const metadata = {
  title: "Menu",
  description: "Seasonal à la carte, chef's tasting menu and cellar selection.",
};

export default async function MenuPage() {
  const menu = await getMenu();

  return (
    <>
      {/* Page ka heading + tasting menu box */}
      <section className="py-16 md:py-24 border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-5 md:px-12 grid grid-cols-1 lg:grid-cols-3 gap-10 items-end">
          <div className="lg:col-span-2 flex flex-col gap-4">
            <Eyebrow>Autumn – Winter 2026</Eyebrow>
            <h1 className="font-display text-display-md md:text-display-lg font-medium">La Carte &amp; Cellar</h1>
            <p className="text-body-lg text-muted max-w-xl">
              The carte changes with the morning catch from Brittany and whatever the growers in the Vexin bring us. Prices include service. Bread is baked here every afternoon; the butter is churned in-house.
            </p>
            <p className="text-body-sm text-muted">
              <span className="text-secondary font-bold">V</span> vegetarian · <span className="text-secondary font-bold">PB</span> plant-based · <span className="text-secondary font-bold">0%</span> non-alcoholic · Please tell us about allergies when you book.
            </p>
          </div>
          <div className="bg-charcoal text-warm-ivory rounded p-8 flex flex-col gap-3">
            <Eyebrow light>Chef&apos;s Tasting Menu</Eyebrow>
            <div className="flex items-baseline justify-between gap-4">
              <p className="font-display text-headline-md">{tastingMenu.title}</p>
              <span className="font-mono text-headline-sm">{tastingMenu.price}</span>
            </div>
            <ol className="flex flex-col gap-1 text-body-sm text-sand-beige border-y border-warm-ivory/10 py-4 my-1">
              {tastingMenu.courses.map((c) => (
                <li key={c.name}>{c.name}</li>
              ))}
            </ol>
            <p className="text-body-sm text-sand-beige">{tastingMenu.pairing}</p>
          </div>
        </div>
      </section>

      {/* Tabs wala menu (data lib/data/menu.json se) */}
      <section className="py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-5 md:px-12">
          <MenuTabs menu={menu} />
        </div>
      </section>

      {/* Allergy note + booking */}
      <section className="py-12 md:py-16 bg-sand-beige">
        <div className="max-w-7xl mx-auto px-5 md:px-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="font-display text-headline-md">Dietary Preferences &amp; Allergies</h2>
            <p className="text-body-md text-muted mt-2">
              Please note any allergies or plant-based preferences when booking so our kitchen can prepare an adapted menu.
            </p>
          </div>
          <div>
            <Button href="/reservations">Reserve a Table</Button>
          </div>
        </div>
      </section>
    </>
  );
}
