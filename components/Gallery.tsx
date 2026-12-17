"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Sparkles, X } from "lucide-react";
import { useBooking } from "./BookingProvider";

type Category = "All" | "Extensions" | "Gel Polish" | "Nail Art" | "Press-Ons";

interface GalleryPhoto {
  src: string;
  title: string;
  category: Exclude<Category, "All">;
  service: string;
  className: string;
}

const CATEGORIES: Category[] = ["All", "Extensions", "Gel Polish", "Nail Art", "Press-Ons"];

const PHOTOS: GalleryPhoto[] = [
  { src: "/images/real-gallery-7.jpeg", title: "Signature Glam Set", category: "Extensions", service: "Nail Extension", className: "col-span-2 row-span-2" },
  { src: "/images/new-nails-1.jpeg", title: "Glossy Gel Finish", category: "Gel Polish", service: "Gel Polish", className: "col-span-1 row-span-1" },
  { src: "/images/new-nails-2.jpeg", title: "Minimalist Chic", category: "Nail Art", service: "Gel Polish", className: "col-span-1 row-span-1" },
  { src: "/images/new-nails-3.jpeg", title: "Soft Pink Elegance", category: "Gel Polish", service: "Gel Polish", className: "col-span-1 row-span-1" },
  { src: "/images/new-nails-4.jpeg", title: "Custom Press-On Set", category: "Press-Ons", service: "Press-ON Nail Set", className: "col-span-1 row-span-1" },
  { src: "/images/real-gallery-4.jpeg", title: "Sculpted Almond Tips", category: "Extensions", service: "Nail Extension", className: "col-span-2 row-span-2 md:col-span-1 md:row-span-2" },
  { src: "/images/real-gallery-5.jpeg", title: "Statement Nail Art", category: "Nail Art", service: "Nail Extension", className: "col-span-2 row-span-1" },
  { src: "/images/real-gallery-6.jpeg", title: "Classic French Glow", category: "Gel Polish", service: "Gel Polish", className: "col-span-1 row-span-1" },
  { src: "/images/new-nails-5.jpeg", title: "Modern Pastel Art", category: "Nail Art", service: "Gel Polish", className: "col-span-1 row-span-1" },
  { src: "/images/new-nails-6.jpeg", title: "Luxe Extension Look", category: "Extensions", service: "Nail Extension", className: "col-span-2 row-span-1" },
  { src: "/images/new-nails-7.jpeg", title: "Reusable Studio Press-Ons", category: "Press-Ons", service: "Press-ON Nail Set", className: "col-span-1 row-span-1" },
  { src: "/images/new-nails-8.jpeg", title: "Shimmer & Shine", category: "Nail Art", service: "Gel Polish", className: "col-span-1 row-span-1" },
  { src: "/images/new-nails-9.jpeg", title: "Editorial Gel Set", category: "Extensions", service: "Nail Extension", className: "col-span-2 row-span-1" },
];

export function Gallery() {
  const { openBooking } = useBooking();
  const [activeCategory, setActiveCategory] = React.useState<Category>("All");
  const [lightboxIndex, setLightboxIndex] = React.useState<number | null>(null);

  const filteredPhotos = React.useMemo(
    () => (activeCategory === "All" ? PHOTOS : PHOTOS.filter((p) => p.category === activeCategory)),
    [activeCategory]
  );

  React.useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % filteredPhotos.length));
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, filteredPhotos.length]);

  const activePhoto = lightboxIndex !== null ? filteredPhotos[lightboxIndex] : null;

  return (
    <section id="gallery" className="w-full py-24">
      <div className="container px-4 md:px-6 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center justify-center space-y-4 text-center mb-10"
        >
          <div className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-bold text-primary dark:bg-primary/20 dark:text-primary-foreground">
            Our Work
          </div>
          <h2 className="text-4xl font-serif tracking-tight sm:text-5xl md:text-5xl">
            Nail Art Gallery
          </h2>
          <p className="max-w-[700px] text-muted-foreground md:text-lg">
            A glimpse into the stunning nail art, extensions, and custom press-ons we&apos;ve created. Click any look to view or book it.
          </p>
        </motion.div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setActiveCategory(category);
                  setLightboxIndex(null);
                }}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all cursor-pointer border ${
                  active
                    ? "bg-primary text-primary-foreground border-primary shadow-md shadow-primary/20"
                    : "bg-card text-muted-foreground border-border hover:text-foreground hover:border-primary/40"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 grid-flow-dense gap-4 md:gap-6 max-w-5xl mx-auto auto-rows-[180px] md:auto-rows-[240px]">
          {filteredPhotos.map((photo, idx) => (
            <motion.button
              type="button"
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35 }}
              key={photo.src}
              onClick={() => setLightboxIndex(idx)}
              className={`relative w-full h-full min-h-[180px] md:min-h-[240px] rounded-3xl overflow-hidden group bg-muted border border-border/50 text-left cursor-pointer ${
                activeCategory === "All" ? photo.className : "col-span-1 row-span-1"
              }`}
              aria-label={`View ${photo.title}`}
            >
              <Image
                src={photo.src}
                alt={photo.title}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4">
                <div className="flex justify-end">
                  <span className="text-xs font-semibold text-white bg-white/20 backdrop-blur-md border border-white/25 px-3 py-1 rounded-full">
                    {photo.category}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-white font-serif font-semibold text-sm md:text-base truncate">
                    {photo.title}
                  </span>
                  <span className="shrink-0 text-xs text-white font-bold bg-primary/90 px-3 py-1.5 rounded-full shadow">
                    View
                  </span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl bg-card border border-border rounded-3xl overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/50 text-white hover:bg-black/70 flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close lightbox"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative w-full aspect-[4/3] sm:aspect-[16/11] bg-black">
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 800px"
                  className="object-contain"
                />

                {filteredPhotos.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex((lightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length)
                      }
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 text-white hover:bg-black/75 flex items-center justify-center transition-colors cursor-pointer"
                      aria-label="Previous image"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 text-white hover:bg-black/75 flex items-center justify-center transition-colors cursor-pointer"
                      aria-label="Next image"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-card">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-primary">
                    {activePhoto.category}
                  </span>
                  <h3 className="text-xl font-serif font-bold">{activePhoto.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const photo = activePhoto;
                    setLightboxIndex(null);
                    openBooking({
                      service: photo.service,
                      lookNote: `Inspired by "${photo.title}" from the gallery`,
                    });
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-transform cursor-pointer"
                >
                  <Sparkles className="h-4 w-4" />
                  Book This Look
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
