"use client";

import { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryItem } from "@/data/gallery";

interface GalleryLightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
  onRequestLook: (item: GalleryItem) => void;
}

export function GalleryLightbox({
  items,
  activeIndex,
  onClose,
  onNavigate,
  onRequestLook,
}: GalleryLightboxProps) {
  const shouldReduceMotion = useReducedMotion();
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const activeItem = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowRight") {
        onNavigate((activeIndex + 1) % items.length);
      } else if (event.key === "ArrowLeft") {
        onNavigate((activeIndex - 1 + items.length) % items.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, activeIndex, items.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {isOpen && activeItem && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Nail art lookbook viewer: ${activeItem.title}`}
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#28201F]/88 p-4 backdrop-blur-sm sm:p-8"
        >
          <motion.div
            initial={
              shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.98 }
            }
            animate={{ opacity: 1, scale: 1 }}
            exit={
              shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }
            }
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid w-full max-w-5xl grid-cols-1 overflow-hidden border border-[#F8F5F0]/15 bg-[#F8F5F0] text-[#28201F] shadow-2xl lg:grid-cols-12"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close gallery lightbox"
              className="absolute right-3 top-3 z-20 inline-flex h-10 w-10 items-center justify-center border border-[#28201F]/15 bg-[#F8F5F0]/95 text-[#28201F] transition-colors hover:bg-[#F1E4E2]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            {/* Enlarged Photo */}
            <div className="relative flex items-center justify-center bg-[#28201F] lg:col-span-7">
              <div className="relative aspect-[4/5] max-h-[75vh] w-full">
                <Image
                  src={activeItem.src}
                  alt={activeItem.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover"
                />
              </div>

              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate((activeIndex - 1 + items.length) % items.length)
                    }
                    aria-label="Previous nail art photograph"
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center border border-[#F8F5F0]/25 bg-[#28201F]/70 text-[#F8F5F0] transition-colors hover:bg-[#28201F]"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate((activeIndex + 1) % items.length)}
                    aria-label="Next nail art photograph"
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center border border-[#F8F5F0]/25 bg-[#28201F]/70 text-[#F8F5F0] transition-colors hover:bg-[#28201F]"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {/* Editorial Metadata & Request Action */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-10">
              <div>
                <div className="flex items-center gap-3 pr-10">
                  <span className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#B77D83]">
                    {activeItem.category}
                  </span>
                  <span className="text-xs text-[#81736D]">
                    {String(activeIndex + 1).padStart(2, "0")} /{" "}
                    {String(items.length).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="mt-4 font-serif text-3xl font-normal leading-tight text-[#28201F]">
                  {activeItem.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-[#81736D]">
                  {activeItem.caption}
                </p>

                <dl className="mt-6 space-y-3 border-t border-[#28201F]/10 pt-5 text-xs">
                  <div className="flex justify-between gap-4">
                    <dt className="tracking-[0.14em] uppercase text-[#81736D]">
                      Suggested Service
                    </dt>
                    <dd className="font-medium text-[#28201F]">
                      {activeItem.suggestedService}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="tracking-[0.14em] uppercase text-[#81736D]">
                      Finish Notes
                    </dt>
                    <dd className="font-medium text-[#28201F]">
                      {activeItem.finish}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-8 space-y-3 border-t border-[#28201F]/10 pt-6">
                <button
                  type="button"
                  onClick={() => onRequestLook(activeItem)}
                  className="inline-flex w-full items-center justify-center gap-2 bg-[#28201F] px-5 py-3.5 text-xs font-medium tracking-[0.18em] uppercase text-[#F8F5F0] transition-colors hover:bg-[#381D28]"
                >
                  <span>Request a Similar Set</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <p className="text-center text-[11px] text-[#81736D]">
                  Use arrow keys to browse · Press Esc to close
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
