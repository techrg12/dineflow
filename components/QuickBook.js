// Hero ke neeche chhota booking box. Ye simple HTML form hai (koi JavaScript nahi):
// "Find a table" dabate hi /reservations?date=...&guests=...&time=... khulta hai,
// aur wahan ka form ye values pehle se bhar deta hai.
import { booking } from "@/lib/site";

export default function QuickBook() {
  const field = "bg-transparent border-b border-sand-beige/40 h-11 text-warm-ivory focus:outline-none focus:border-warm-ivory w-full";
  const label = "text-label-md font-bold uppercase tracking-widest text-sand-beige";
  return (
    <form action="/reservations" method="get" className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 items-end bg-charcoal/70 backdrop-blur-md border border-warm-ivory/15 rounded p-5 md:p-6">
      <label className="flex flex-col gap-1 col-span-2 md:col-span-1">
        <span className={label}>Date</span>
        <input type="date" name="date" className={`${field} [color-scheme:dark]`} />
      </label>
      <label className="flex flex-col gap-1">
        <span className={label}>Guests</span>
        <select name="guests" defaultValue="2" className={field}>
          {Array.from({ length: booking.maxGuests }, (_, i) => i + 1).map((n) => (
            <option key={n} value={n} className="text-charcoal">{n} {n === 1 ? "guest" : "guests"}</option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-1">
        <span className={label}>Time</span>
        <select name="time" defaultValue="20:00" className={field}>
          {booking.times.map((t) => (
            <option key={t} value={t} className="text-charcoal">{t}</option>
          ))}
        </select>
      </label>
      <button type="submit" className="col-span-2 md:col-span-1 h-12 bg-primary text-white rounded text-label-lg font-bold uppercase tracking-widest hover:bg-warm-ivory hover:text-charcoal transition-colors">
        Find a table
      </button>
    </form>
  );
}
