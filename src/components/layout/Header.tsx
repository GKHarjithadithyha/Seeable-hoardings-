"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/logo/seeable-hoardings-lockup-dark-transparent.png";
import { sectionLinks } from "@/lib/navigation";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-ink/95 backdrop-blur">
      <div className="mx-auto flex max-w-[1300px] items-center justify-between px-4 py-3 md:px-12">
        <Link href="/" className="shrink-0" onClick={() => setMenuOpen(false)}>
          <Image src={logo} alt="SEEABLE Hoardings" className="h-14 w-auto md:h-16" priority />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-12 md:flex">
          {sectionLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm uppercase tracking-[0.02em] text-white transition-colors hover:text-gold"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#cta"
          className="hidden items-center gap-2 border border-gold px-6 py-2 text-xs font-bold uppercase tracking-[0.14em] text-gold transition-colors hover:bg-gold hover:text-ink md:inline-flex"
        >
          Get started <span aria-hidden="true">→</span>
        </a>

        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
        >
          <span
            className={`block h-px w-6 bg-white transition-transform ${menuOpen ? "translate-y-[3.5px] rotate-45" : ""}`}
          />
          <span
            className={`block h-px w-6 bg-white transition-transform ${menuOpen ? "-translate-y-[3.5px] -rotate-45" : ""}`}
          />
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile primary"
          className="flex flex-col gap-6 border-t border-hairline px-4 py-6 md:hidden"
        >
          {sectionLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-base uppercase tracking-[0.02em] text-white transition-colors hover:text-gold"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#cta"
            onClick={() => setMenuOpen(false)}
            className="mt-2 inline-flex items-center justify-center gap-2 border border-gold px-6 py-4 text-xs font-bold uppercase tracking-[0.14em] text-gold transition-colors hover:bg-gold hover:text-ink"
          >
            Get started <span aria-hidden="true">→</span>
          </a>
        </nav>
      )}
    </header>
  );
}
