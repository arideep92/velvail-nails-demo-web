"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
import { siteConfig } from "@/config/site";
import { MobileMenu } from "@/components/MobileMenu";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#28201F]/10 bg-[#F8F5F0]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8 lg:px-12 lg:py-4">
          <a
            href="#home"
            className="group inline-flex items-center gap-2.5 text-[#28201F]"
            aria-label={`${siteConfig.brandName} Home`}
          >
            <span
              className="h-1.5 w-1.5 rotate-45 bg-[#B89A69] transition-transform duration-300 group-hover:scale-125"
              aria-hidden="true"
            />
            <span className="font-serif text-base font-medium tracking-[0.22em] uppercase sm:text-lg lg:text-xl">
              {siteConfig.brandName}
            </span>
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-8 lg:flex">
            {siteConfig.navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative py-1 text-xs font-medium tracking-[0.18em] uppercase text-[#28201F]/80 transition-colors hover:text-[#28201F] after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-full after:origin-left after:scale-x-0 after:bg-[#B77D83] after:transition-transform after:duration-300 hover:after:scale-x-100"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href="#booking"
              className="hidden bg-[#28201F] px-5 py-2.5 text-xs font-medium tracking-[0.18em] uppercase text-[#F8F5F0] transition-colors duration-300 hover:bg-[#381D28] lg:inline-flex"
            >
              Book Appointment
            </a>

            {/* Mobile quick booking CTA + menu toggle */}
            <a
              href="#booking"
              className="inline-flex bg-[#28201F] px-3.5 py-2 text-[11px] font-medium tracking-[0.16em] uppercase text-[#F8F5F0] transition-colors hover:bg-[#381D28] lg:hidden"
            >
              Book
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label="Open navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center border border-[#28201F]/15 text-[#28201F] transition-colors hover:bg-[#F1E4E2] lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
