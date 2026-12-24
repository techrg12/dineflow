import Eyebrow from "@/components/Eyebrow";
import ContactForm from "@/components/ContactForm";
import { restaurant, getHours } from "@/lib/site";
import { getSettings } from "@/lib/content";

export const metadata = {
  title: "Contact",
  description: "Private dining, press and dietary inquiries. Address, phone and opening hours.",
};

// Chhota heading jo har info block ke upar aata hai
function InfoTitle({ children }) {
  return <h2 className="text-label-md font-bold uppercase tracking-widest text-primary mb-2">{children}</h2>;
}

export default async function ContactPage() {
  const { address, phone, email, schedule } = await getSettings();
  const mapQuery = encodeURIComponent(address.join(", ")); // address ko URL mein daalne layak banao

  return (
    <section className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-5 md:px-12 flex flex-col gap-12">
        <div className="max-w-2xl flex flex-col gap-4">
          <Eyebrow>Visit &amp; Inquiries</Eyebrow>
          <h1 className="font-display text-display-md md:text-display-lg font-medium">Come and find us</h1>
          <p className="text-body-lg text-muted">
            Questions about allergies, the cellar table or a gift voucher? Write to us and Camille or Hugo will reply within a day. For tonight, it&apos;s quicker to call.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Left: address, phone, hours, map card */}
          <div className="flex flex-col gap-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div>
                <InfoTitle>Address</InfoTitle>
                <p className="text-body-md">{address[0]}</p>
                <p className="text-body-md">{address[1]}</p>
              </div>
              <div>
                <InfoTitle>Concierge</InfoTitle>
                <a href={`tel:${phone.replaceAll(" ", "")}`} className="block py-2.5 lg:py-0 font-mono text-body-md hover:text-primary">
                  {phone}
                </a>
                <a href={`mailto:${email}`} className="block py-2.5 lg:py-0 text-body-md text-primary hover:text-charcoal">
                  {email}
                </a>
              </div>
              <div className="sm:col-span-2">
                <InfoTitle>Opening Hours</InfoTitle>
                <dl className="flex flex-col gap-1 max-w-xs tabular-nums">
                  {getHours(schedule).map((row) => (
                    <div key={row.days} className="flex justify-between gap-4 text-body-md">
                      <dt>{row.days}</dt>
                      <dd className={row.time === "Closed" ? "text-muted" : "font-mono"}>{row.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Asli Google map (iframe), koi API key nahi chahiye */}
            <div className="rounded overflow-hidden border border-outline-variant">
              <iframe
                title={`Map showing ${restaurant.name}, ${address[0]}`}
                src={`https://maps.google.com/maps?q=${mapQuery}&z=16&output=embed`}
                className="w-full h-72 grayscale-[60%] contrast-[1.05]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="bg-surface-low px-5 py-4 flex flex-wrap items-center justify-between gap-3">
                <p className="text-body-sm text-muted">Metro {restaurant.metro}. Valet at the Place Vendôme entrance.</p>
                <a
                  href={`https://maps.google.com/?q=${mapQuery}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 -my-3 text-label-lg font-bold uppercase tracking-widest text-primary hover:text-charcoal"
                >
                  Directions ↗
                </a>
              </div>
            </div>
          </div>

          {/* Right: form */}
          <div className="bg-surface-low border border-outline-variant rounded p-6 md:p-10">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
