// Heading ke upar chhota sa label, jaise "THE MAISON" ya "RESERVATIONS"
export default function Eyebrow({ children, light = false }) {
  return (
    <span className={`block text-label-md font-bold uppercase tracking-widest ${light ? "text-primary-container" : "text-primary"}`}>
      {children}
    </span>
  );
}
