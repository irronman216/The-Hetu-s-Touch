"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "How long do Gel Polish and Nail Extensions last?",
    a: "Gel Polish typically stays glossy and chip-free for 2–3 weeks, while Nail Extensions last 3–4 weeks with proper care. Toe Gel can easily last 4+ weeks.",
  },
  {
    q: "Are the Press-ON Nail Sets reusable?",
    a: "Yes! Every Press-ON Nail Set (₹349) is custom-crafted to your nail sizes and includes a prep kit. With gentle removal, you can reuse your set multiple times.",
  },
  {
    q: "Can I share a Pinterest or Instagram reference design?",
    a: "Absolutely. Use the Book Now button to pick your service, then share your reference photo directly in our WhatsApp chat so we can match colors, shape, and nail art.",
  },
  {
    q: "How do you maintain hygiene and nail health?",
    a: "All metal tools are thoroughly cleaned and sanitized between every client, and we use gentle prep techniques so your natural nails stay strong and healthy.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);

  return (
    <section id="faq" className="w-full py-24 bg-muted/30">
      <div className="container px-4 md:px-6 mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center text-center space-y-3 mb-12"
        >
          <div className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-bold text-primary dark:bg-primary/20 dark:text-primary-foreground">
            Questions
          </div>
          <h2 className="text-3xl font-serif tracking-tight sm:text-5xl">
            Frequently Asked
          </h2>
        </motion.div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className="rounded-2xl bg-card border border-border overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 p-5 text-left font-serif font-bold text-base sm:text-lg cursor-pointer hover:text-primary transition-colors"
                  aria-expanded={isOpen}
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-primary" : ""
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 text-sm sm:text-base text-muted-foreground leading-relaxed">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
