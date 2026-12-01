"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Expand } from "lucide-react";
import { RevealSection } from "@/components/MotionPrimitives";
import { GalleryLightbox } from "@/components/GalleryLightbox";
import {
  galleryCategories,
  galleryItems,
  type GalleryCategory,
  type GalleryItem,
} from "@/data/gallery";
import { cn } from "@/lib/utils";

const EDITORIAL_SPAN_CLASSES = [
  "md:col-span-6 lg:col-span-5", // 0: Tall featured portrait
  "md:col-span-6 lg:col-span-4", // 1: Square/balanced
  "md:col-span-6 lg:col-span-3", // 2: Supporting portrait
  "md:col-span-6 lg:col-span-4", // 3: Supporting portrait
  "md:col-span-12 lg:col-span-8", // 4: Wide editorial highlight
  "md:col-span-6 lg:col-span-4", // 5: Portrait
  "md:col-span-6 lg:col-span-4", // 6: Square
  "md:col-span-6 lg:col-span-4", // 7: Portrait
  "md:col-span-6 lg:col-span-7", // 8: Wide/editorial highlight
  "md:col-span-12 lg:col-span-5", // 9: Closing portrait
];

const EDITORIAL_ASPECT_CLASSES = [
  "aspect-[4/5]",
  "aspect-square",
  "aspect-[3/4]",
  "aspect-[4/5]",
  "aspect-[16/10]",
  "aspect-[4/5]",
  "aspect-square",
  "aspect-[4/5]",
  "aspect-[16/11]",
  "aspect-[4/5]",
];

export function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (selectedCategory === "All") return galleryItems;
    return galleryItems.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const handleRequestLook = (item: GalleryItem) => {
    setLightboxIndex(null);
    window.dispatchEvent(
      new CustomEvent("velvet:select-look", {
        detail: {
          service: item.suggestedService,
          design: `Inspired by "${item.title}" (${item.category} — ${item.finish}).`,
        },
      })
    );
    const bookingEl = document.getElementById("booking");
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="gallery"
      className="border-b border-[#28201F]/10 bg-[#FCFAF7] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <RevealSection>
          <div className="flex flex-col justify-between gap-8 border-b border-[#28201F]/10 pb-10 lg:flex-row lg:items-end">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="h-[1px] w-7 bg-[#B77D83]" aria-hidden="true" />
                <span className="editorial-label text-[#B77D83]">THE LOOKBOOK</span>
              </div>
              <h2 className="font-serif text-3xl font-normal tracking-[-0.015em] text-[#28201F] sm:text-5xl">
                Little Details. Lasting Impressions.
              </h2>
            </div>

            {/* Category Filters */}
            <div
              role="tablist"
              aria-label="Filter nail art gallery by style"
              className="flex flex-wrap gap-2"
            >
              {galleryCategories.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setSelectedCategory(category);
                      setLightboxIndex(null);
                    }}
                    className={cn(
                      "px-4 py-2 text-xs font-medium tracking-[0.16em] uppercase transition-colors duration-200",
                      isActive
                        ? "bg-[#28201F] text-[#F8F5F0]"
                        : "border border-[#28201F]/15 bg-[#F8F5F0] text-[#28201F]/80 hover:border-[#28201F]/40 hover:bg-[#F1E4E2]/50"
                    )}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </RevealSection>

        {/* Asymmetric Editorial Gallery Grid */}
        <div
          className={cn(
            "mt-12 grid grid-cols-1 gap-6 sm:gap-7",
            selectedCategory === "All"
              ? "md:grid-cols-12"
              : "md:grid-cols-2 lg:grid-cols-3"
          )}
        >
          {filteredItems.map((item, idx) => {
            const isAll = selectedCategory === "All";
            const spanClass = isAll
              ? EDITORIAL_SPAN_CLASSES[idx % EDITORIAL_SPAN_CLASSES.length]
              : "";
            const aspectClass = isAll
              ? EDITORIAL_ASPECT_CLASSES[idx % EDITORIAL_ASPECT_CLASSES.length]
              : "aspect-[4/5]";

            return (
              <RevealSection
                key={item.id}
                delay={Math.min(idx * 0.04, 0.25)}
                className={spanClass}
              >
                <figure className="group h-full">
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`Enlarge ${item.title} (${item.category})`}
                    className="relative block w-full overflow-hidden border border-[#28201F]/10 bg-[#F1E4E2]/30 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B77D83]"
                  >
                    <div className={cn("relative w-full overflow-hidden", aspectClass)}>
                      <Image
                        src={item.src}
                        alt={item.alt}
                        fill
                        sizes={
                          isAll
                            ? "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
                            : "(max-width: 768px) 100vw, 33vw"
                        }
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                      <div
                        className="pointer-events-none absolute inset-0 bg-[#28201F]/0 transition-colors duration-300 group-hover:bg-[#28201F]/12"
                        aria-hidden="true"
                      />
                      <span
                        className="pointer-events-none absolute bottom-3 right-3 inline-flex h-9 w-9 items-center justify-center bg-[#F8F5F0]/92 text-[#28201F] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                        aria-hidden="true"
                      >
                        <Expand className="h-4 w-4" />
                      </span>
                    </div>
                  </button>

                  <figcaption className="mt-3 flex items-baseline justify-between gap-4 px-0.5">
                    <div>
                      <p className="font-serif text-xl text-[#28201F]">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs text-[#81736D]">{item.finish}</p>
                    </div>
                    <span className="shrink-0 text-[10px] font-medium tracking-[0.2em] uppercase text-[#B77D83]">
                      {item.category}
                    </span>
                  </figcaption>
                </figure>
              </RevealSection>
            );
          })}
        </div>
      </div>

      <GalleryLightbox
        items={filteredItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(nextIdx) => setLightboxIndex(nextIdx)}
        onRequestLook={handleRequestLook}
      />
    </section>
  );
}
