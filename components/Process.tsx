"use client";

import { motion } from "framer-motion";
import { CalendarCheck, Palette, Sparkles } from "lucide-react";

const STEPS = [
  {
    step: "01",
    title: "Choose Your Look",
    description:
      "Pick a service and share your inspiration photos, preferred shape, or occasion with Hetu on WhatsApp.",
    icon: Palette,
  },
  {
    step: "02",
    title: "Sanitized Precision",
    description:
      "Every session starts with thorough cuticle care, gentle shaping, and 100% sanitized tools for healthy nails.",
    icon: Sparkles,
  },
  {
    step: "03",
    title: "Effortless Glow",
    description:
      "Walk out with glossy, chip-resistant nails—or receive a custom-sized, reusable Press-ON set with a full prep kit.",
    icon: CalendarCheck,
  },
];

export function Process() {
  return (
    <section className="w-full py-20 bg-muted/30">
      <div className="container px-4 md:px-6 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center text-center space-y-3 mb-14"
        >
          <div className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-bold text-primary dark:bg-primary/20 dark:text-primary-foreground">
            The Experience
          </div>
          <h2 className="text-3xl font-serif tracking-tight sm:text-5xl">
            How It Works
          </h2>
          <p className="max-w-[640px] text-muted-foreground md:text-lg">
            From your first message to the final glossy coat, every detail is crafted around comfort and artistry.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3 max-w-5xl mx-auto">
          {STEPS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className="relative rounded-3xl bg-card border border-border p-8 shadow-sm hover:border-primary/40 transition-colors"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="font-serif text-3xl font-bold text-muted-foreground/30">
                    {item.step}
                  </span>
                </div>
                <h3 className="font-serif font-bold text-xl mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
