import ActionButton from "./ActionButton";
import { cancelReservation } from "@/app/admin/actions";

// "2026-12-24" -> "Thursday 24 December"
function prettyDate(date) {
  return new Date(date + "T12:00:00Z").toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });
}

// Aaj aur aage ki bookings, din ke hisaab se
export default function BookingList({ bookings }) {
  if (bookings.length === 0) return <p className="text-body-md text-muted">No upcoming bookings yet.</p>;

  const dates = [...new Set(bookings.map((b) => b.date))]; // har din ek baar

  return dates.map((date) => {
    const list = bookings.filter((b) => b.date === date);
    const guests = list.filter((b) => b.status === "confirmed").reduce((sum, b) => sum + b.guests, 0);
    return (
      <section key={date} className="bg-surface-low border border-outline-variant rounded">
        <h3 className="flex flex-wrap justify-between gap-2 px-5 py-4 border-b border-outline-variant font-display text-headline-sm">
          {prettyDate(date)}
          <span className="font-body text-body-sm text-muted">{guests} guests</span>
        </h3>
        <ul>
          {list.map((b) => {
            const cancelled = b.status === "cancelled";
            return (
              <li key={b.id} className={`px-5 py-4 border-b border-outline-variant last:border-b-0 flex flex-wrap justify-between gap-x-6 gap-y-2 ${cancelled ? "text-muted" : ""}`}>
                <div className="min-w-0">
                  <p className={`text-body-md ${cancelled ? "line-through" : ""}`}>
                    <span className="font-mono">{b.time}</span> · <strong>{b.name}</strong> · {b.guests} {b.guests === 1 ? "guest" : "guests"}
                  </p>
                  <p className="text-body-sm text-muted break-words">
                    <a href={`tel:${b.phone.replaceAll(" ", "")}`} className="underline">{b.phone}</a> · <a href={`mailto:${b.email}`} className="underline">{b.email}</a> · {b.ref}
                  </p>
                  {b.occasion && <p className="text-body-sm">Occasion: {b.occasion}</p>}
                  {b.notes && <p className="text-body-sm whitespace-pre-line break-words">Note: {b.notes}</p>}
                </div>
                {cancelled ? (
                  <span className="text-body-sm">Cancelled</span>
                ) : (
                  <ActionButton action={cancelReservation.bind(null, b.id)} confirm={`Cancel the booking for ${b.name}? The guest is not told automatically, so please call or email them.`}>
                    Cancel booking
                  </ActionButton>
                )}
              </li>
            );
          })}
        </ul>
      </section>
    );
  });
}
