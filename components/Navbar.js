"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import Button from "./Button";
import { navLinks } from "@/lib/site";

export default function Navbar() {
  const pathname = usePathname(); // abhi kaunsa page khula hai
  const [open, setOpen] = useState(false); // mobile menu khula hai ya nahi
  const [scrolled, setScrolled] = useState(false); // page scroll hua ya nahi

  // Page badalte hi mobile menu band karo
  useEffect(() => setOpen(false), [pathname]);

  // Scroll karne par navbar ke neeche halki shadow
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 bg-surface/95 backdrop-blur border-b transition-shadow ${
        scrolled ? "border-outline-variant shadow-[0_2px_12px_rgba(36,35,31,0.06)]" : "border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-12 h-20 flex items-center justify-between gap-4">
        <Logo />

        {/* Desktop links */}
        <nav aria-label="Main" className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`text-label-lg font-bold uppercase tracking-widest pb-1 border-b transition-colors ${
                  active ? "text-primary border-primary" : "text-charcoal border-transparent hover:text-primary"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          {/* Desktop par hi dikhega (mobile menu mein alag button hai) */}
          <div className="hidden lg:block">
            <Button href="/reservations">Reserve a Table</Button>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="lg:hidden w-11 h-11 flex items-center justify-center rounded border border-outline-variant"
          >
            <span className="relative block w-5 h-3.5" aria-hidden="true">
              <span className={`absolute left-0 h-0.5 w-5 bg-charcoal transition-all ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 top-1.5 h-0.5 w-5 bg-charcoal transition-opacity ${open ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 h-0.5 w-5 bg-charcoal transition-all ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="lg:hidden border-t border-outline-variant bg-surface-low px-5 md:px-12 pt-3 pb-6 flex flex-col">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`text-label-lg font-bold uppercase tracking-widest py-3 ${
                pathname === link.href ? "text-primary" : "text-charcoal"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Button href="/reservations" onClick={() => setOpen(false)} className="mt-3">Reserve a Table</Button>
        </nav>
      )}
    </header>
  );
}
