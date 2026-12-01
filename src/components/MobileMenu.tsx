"use client";

import { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { siteConfig } from "@/config/site";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col bg-[#F8F5F0] text-[#28201F] lg:hidden"
        >
          <div className="flex items-center justify-between border-b border-[#28201F]/10 px-5 py-4">
            <a
              href="#home"
              onClick={onClose}
              className="font-serif text-lg tracking-[0.22em] uppercase text-[#28201F]"
            >
              {siteConfig.brandName}
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center border border-[#28201F]/15 text-[#28201F] transition-colors hover:bg-[#F1E4E2]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav
            aria-label="Mobile sections"
            className="flex flex-1 flex-col justify-between overflow-y-auto px-6 py-8"
          >
            <ul className="space-y-1">
              {siteConfig.navItems.map((item, idx) => (
                <li key={item.href} className="border-b border-[#28201F]/10">
                  <a
                    href={item.href}
                    onClick={onClose}
                    className="flex items-center justify-between py-4 font-serif text-3xl font-normal tracking-tight text-[#28201F] transition-colors hover:text-[#B77D83]"
                  >
                    <span>{item.label}</span>
                    <span className="font-sans text-xs tracking-[0.2em] text-[#81736D]">
                      0{idx + 1}
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-8 space-y-4 pt-6">
              <a
                href="#booking"
                onClick={onClose}
                className="flex w-full items-center justify-center gap-2 bg-[#28201F] px-6 py-4 text-xs font-medium tracking-[0.2em] uppercase text-[#F8F5F0] transition-colors hover:bg-[#381D28]"
              >
                <span>Book Appointment</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <p className="text-center text-xs leading-relaxed text-[#81736D]">
                {siteConfig.tagline} — {siteConfig.location}
              </p>
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
