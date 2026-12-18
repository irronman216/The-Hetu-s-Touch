"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Aayushi Patel",
    service: "Nail Extension",
    quote:
      "Hetu's attention to detail is unmatched! My almond extensions lasted over three weeks without a single lift and looked so natural.",
  },
  {
    name: "Nidhi Shah",
    service: "Press-ON Nail Set",
    quote:
      "Ordered a custom press-on set for a wedding and got compliments all night. The fit was spot-on and I've already reused them twice!",
  },
  {
    name: "Krina Desai",
    service: "Gel Polish & Toe Gel",
    quote:
      "Super hygienic, calm vibe, and gorgeous color options. My gel polish stayed glossy and chip-free for weeks.",
  },
];

export function Testimonials() {
  return (
    <section className="w-full py-24">
      <div className="container px-4 md:px-6 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center text-center space-y-3 mb-14"
        >
          <div className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-bold text-primary dark:bg-primary/20 dark:text-primary-foreground">
            Client Love
          </div>
          <h2 className="text-3xl font-serif tracking-tight sm:text-5xl">
            Loved by Our Clients
          </h2>
          <p className="max-w-[640px] text-muted-foreground md:text-lg">
            Real feedback from clients who trust The Hetu&apos;s Touch for everyday glam and special occasions.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3 max-w-5xl mx-auto">
          {TESTIMONIALS.map((item, idx) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="flex flex-col justify-between rounded-3xl bg-card border border-border p-8 shadow-sm relative"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="flex gap-1 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <Quote className="h-5 w-5 text-primary/30" />
                </div>
                <p className="text-sm md:text-base text-foreground/90 leading-relaxed mb-6">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <div className="pt-4 border-t border-border flex items-center justify-between">
                <span className="font-serif font-bold text-base">{item.name}</span>
                <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                  {item.service}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
