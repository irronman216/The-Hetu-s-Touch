"use client";

import Image from "next/image";
import { useScroll, useTransform, motion } from "framer-motion";
import { useRef } from "react";
import { Sparkles, Star } from "lucide-react";
import { useBooking } from "./BookingProvider";

const MARQUEE_ITEMS = [
  "Gel Polish",
  "Nail Extensions",
  "Custom Press-Ons",
  "Bridal Nail Art",
  "Toe Gel",
  "French & Chrome",
];

export function Hero() {
  const { openBooking } = useBooking();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  
  return (
    <section ref={ref} className="relative w-full pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      <div className="container px-4 md:px-6 mx-auto relative z-10">
        <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px] items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col justify-center space-y-8"
          >
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-bold text-primary dark:bg-primary/20 dark:text-primary-foreground border border-primary/20">
                <Sparkles className="h-3.5 w-3.5" />
                Premium Nail Art &amp; Services
              </div>
              <h1 className="text-5xl font-serif tracking-tight sm:text-6xl xl:text-7xl/none">
                Elegance at your <span className="text-primary italic">fingertips.</span>
              </h1>
              <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-lg/relaxed xl:text-xl/relaxed">
                Your nails, your canvas. Let&apos;s create a masterpiece together. Nailing perfection, one stroke at a time.
              </p>
            </div>
            <div className="flex flex-col gap-3 min-[400px]:flex-row">
              <button
                type="button"
                onClick={() => openBooking()}
                className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-8 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/25 transition-transform hover:scale-105 active:scale-95 cursor-pointer"
              >
                Book Appointment
              </button>
              <a
                href="#services"
                className="inline-flex h-12 items-center justify-center rounded-full border border-border bg-background/80 backdrop-blur-sm px-8 text-sm font-medium shadow-sm transition-colors hover:bg-secondary/20 hover:text-secondary-foreground"
              >
                See prices
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-6 pt-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <span className="font-semibold text-foreground">5.0</span>
                <span>Client Rated</span>
              </div>
              <span className="hidden sm:inline text-border">•</span>
              <span>Hygienic &amp; Sanitized Tools</span>
              <span className="hidden sm:inline text-border">•</span>
              <span>100% Custom Designs</span>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative mx-auto w-full max-w-[400px] lg:max-w-none aspect-[4/5] lg:aspect-[4/4] rounded-3xl overflow-hidden shadow-2xl"
          >
            <motion.div style={{ y, height: "120%", top: "-10%" }} className="absolute inset-0 w-full">
              <Image
                src="/images/real-gallery-1.jpeg"
                alt="Beautiful gel nails"
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
                className="object-cover object-bottom transition-transform duration-700 hover:scale-105"
                priority
              />
            </motion.div>
            <div className="absolute inset-0 ring-1 ring-inset ring-foreground/10 rounded-3xl pointer-events-none" />
            <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-background/80 backdrop-blur-md border border-border/60 px-4 py-3 shadow-lg flex items-center justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-primary">Starting at ₹299</p>
                <p className="text-sm font-serif font-semibold text-foreground">Bespoke Gel, Extensions &amp; Press-Ons</p>
              </div>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary/15 text-primary">
                <Sparkles className="h-4 w-4" />
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Subtle Specialty Marquee */}
      <div className="mt-16 border-y border-border/60 bg-background/60 backdrop-blur-sm py-3.5 overflow-hidden">
        <div className="animate-marquee flex items-center gap-8 text-sm font-medium text-muted-foreground">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((label, idx) => (
            <span key={idx} className="inline-flex items-center gap-8 whitespace-nowrap">
              <span className="font-serif tracking-wide text-foreground/80">{label}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-primary/60" />
            </span>
          ))}
        </div>
      </div>
      
      {/* Decorative background elements */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[600px] h-[600px] bg-secondary/20 blur-[120px] rounded-full -z-10 opacity-60 dark:opacity-20 pointer-events-none" />
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-primary/10 blur-[100px] rounded-full -z-10 opacity-50 dark:opacity-10 pointer-events-none" />
    </section>
  );
}
