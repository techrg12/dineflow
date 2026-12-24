// Dineflow ka nishaan: ek lau (flame) aur uske neeche behti lehar (flow).
// Ye seedha SVG hai, isliye kisi bhi size par saaf dikhta hai. Color "currentColor" se aata hai.
export default function LogoMark({ className = "w-7 h-7" }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      {/* Flame */}
      <path
        d="M16 2.5c1.2 4.6 7.5 8 7.5 14.8a7.5 7.5 0 0 1-15 0c0-3.6 1.8-6 3.8-7.4-.1 2.9 1.2 4.3 2.7 4.9-.9-4.8.1-8.6 1-12.3z"
        fill="#a8794f"
      />
      {/* Flow (lehar) */}
      <path d="M4 28.5c2.7-1.8 5.3-1.8 8 0s5.3 1.8 8 0 5.3-1.8 8 0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
