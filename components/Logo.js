import Link from "next/link";
import LogoMark from "./LogoMark";
import { restaurant } from "@/lib/site";

export default function Logo({ light = false }) {
  return (
    <Link href="/" className={`flex items-center gap-2.5 py-1.5 group ${light ? "text-warm-ivory" : "text-charcoal"}`} aria-label={`${restaurant.name} home`}>
      <LogoMark className="w-8 h-8 transition-transform duration-300 group-hover:-translate-y-0.5" />
      <span className="font-display text-[28px] leading-none font-semibold tracking-wide whitespace-nowrap">
        {restaurant.name}
      </span>
    </Link>
  );
}
