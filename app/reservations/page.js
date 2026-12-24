import Eyebrow from "@/components/Eyebrow";
import ReservationForm from "@/components/ReservationForm";
import { images } from "@/lib/images";
import { getHours } from "@/lib/site";
import { getSettings } from "@/lib/content";

export const metadata = {
  title: "Book a Table",
  description: "Book a table for one to six guests online.",
};

const notes = [
  "The tasting menu is served to the whole table.",
  "We hold tables for 15 minutes past the booking time.",
  "Smart, comfortable dress. No jackets required.",
];

export default async function ReservationsPage() {
  const { address, phone, schedule } = await getSettings();
  // Jaise "Dinner Tue – Thu 18:00 – 22:30, Fri – Sat 18:00 – 23:30."
  const openDays = getHours(schedule).filter((row) => row.time !== "Closed");
  const hoursNote = openDays.length
    ? `Dinner ${openDays.map((row) => `${row.days} ${row.time}`).join(", ")}.`
    : "We are closed at the moment.";

  // Desktop par left side mein, phone par form ke neeche (taaki form jaldi dikhe)
  const noteList = (
    <ul className="flex flex-col gap-3 text-body-sm text-muted">
      {[hoursNote, ...notes].map((n) => (
        <li key={n} className="flex gap-3">
          <span className="mt-2 w-1.5 h-1.5 rotate-45 bg-muted-bronze shrink-0" aria-hidden="true" />
          {n}
        </li>
      ))}
    </ul>
  );

  return (
    <section className="py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-5 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        {/* Left: info (desktop par scroll ke saath chipki rehti hai) */}
        <aside className="lg:col-span-4 flex flex-col gap-8 lg:sticky lg:top-28">
          <div className="flex flex-col gap-4">
            <Eyebrow>Book a Table</Eyebrow>
            <h1 className="font-display text-display-md font-medium">Reserve your evening</h1>
            <p className="text-body-md text-muted">
              Tables open sixty days ahead. For seven to twelve guests, the cellar table is booked by phone on <a href={`tel:${phone.replaceAll(" ", "")}`} className="whitespace-nowrap text-primary underline underline-offset-4">{phone}</a>.
            </p>
          </div>
          {/* Photo sirf desktop par, taaki phone aur tablet par form jaldi dikhe */}
          <div className="aspect-[4/3] rounded overflow-hidden bg-sand-beige hidden lg:block">
            <img src={images.candleTable.src} alt={images.candleTable.alt} className="w-full h-full object-cover" />
          </div>
          <div className="hidden lg:block">{noteList}</div>
        </aside>

        {/* Right: booking form */}
        <div className="lg:col-span-8 bg-surface-low border border-outline-variant rounded p-6 md:p-10">
          <ReservationForm address={address} phone={phone} schedule={schedule} />
        </div>
        <div className="lg:hidden">{noteList}</div>
      </div>
    </section>
  );
}
