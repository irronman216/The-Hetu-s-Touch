"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Calendar, MessageCircle, Sparkles, X } from "lucide-react";
import { SERVICES, buildWhatsAppUrl } from "@/lib/data";

interface BookingOptions {
  service?: string;
  lookNote?: string;
}

interface BookingContextValue {
  openBooking: (opts?: BookingOptions) => void;
}

const BookingContext = React.createContext<BookingContextValue | undefined>(undefined);

export function useBooking() {
  const ctx = React.useContext(BookingContext);
  if (!ctx) {
    throw new Error("useBooking must be used within a BookingProvider");
  }
  return ctx;
}

const NAIL_SHAPES = ["Almond", "Coffin / Ballerina", "Square", "Oval", "Stiletto", "Natural / Short"];

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [selectedService, setSelectedService] = React.useState(SERVICES[1].title);
  const [nailShape, setNailShape] = React.useState("Almond");
  const [preferredDate, setPreferredDate] = React.useState("");
  const [clientName, setClientName] = React.useState("");
  const [notes, setNotes] = React.useState("");

  const openBooking = React.useCallback((opts?: BookingOptions) => {
    if (opts?.service) {
      setSelectedService(opts.service);
    }
    if (opts?.lookNote) {
      setNotes(opts.lookNote);
    }
    setIsOpen(true);
  }, []);

  React.useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const serviceObj = SERVICES.find((s) => s.title === selectedService);
    const lines = [
      `Hi Hetu! I'd like to book an appointment at The Hetu's Touch.`,
      ``,
      `• Service: ${selectedService}${serviceObj ? ` (${serviceObj.price})` : ""}`,
      `• Preferred Shape: ${nailShape}`,
      preferredDate ? `• Preferred Date/Time: ${preferredDate}` : null,
      clientName ? `• Name: ${clientName}` : null,
      notes ? `• Design / Notes: ${notes}` : null,
    ].filter(Boolean);

    window.open(buildWhatsAppUrl(lines.join("\n")), "_blank", "noopener,noreferrer");
    setIsOpen(false);
  };

  return (
    <BookingContext.Provider value={{ openBooking }}>
      {children}

      {/* Floating Quick-Book Pill */}
      <motion.button
        type="button"
        onClick={() => openBooking()}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.4 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-primary px-5 py-3 text-sm font-bold text-primary-foreground shadow-xl shadow-primary/30 cursor-pointer"
        aria-label="Quick Book Appointment"
      >
        <MessageCircle className="h-4 w-4" />
        <span>Book Now</span>
      </motion.button>

      {/* Booking Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-3xl bg-card border border-border p-6 md:p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="absolute top-5 right-5 w-9 h-9 rounded-full bg-muted hover:bg-muted/80 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                aria-label="Close booking modal"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="space-y-1.5 mb-6 pr-8">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                  <Sparkles className="h-3.5 w-3.5" />
                  Instant WhatsApp Booking
                </div>
                <h3 className="text-2xl md:text-3xl font-serif font-bold">
                  Reserve Your Nail Session
                </h3>
                <p className="text-sm text-muted-foreground">
                  Customize your appointment details and send them directly to Hetu on WhatsApp.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">
                    Select Service
                  </label>
                  <div className="grid grid-cols-2 gap-2.5">
                    {SERVICES.map((service) => {
                      const active = selectedService === service.title;
                      return (
                        <button
                          key={service.title}
                          type="button"
                          onClick={() => setSelectedService(service.title)}
                          className={`text-left p-3 rounded-2xl border transition-all cursor-pointer ${
                            active
                              ? "border-primary bg-primary/10 shadow-sm"
                              : "border-border bg-background hover:border-primary/40"
                          }`}
                        >
                          <div className="font-semibold text-sm">{service.title}</div>
                          <div className="text-xs text-primary font-bold mt-0.5">
                            {service.price}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">
                    Preferred Shape
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {NAIL_SHAPES.map((shape) => {
                      const active = nailShape === shape;
                      return (
                        <button
                          key={shape}
                          type="button"
                          onClick={() => setNailShape(shape)}
                          className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                            active
                              ? "bg-primary text-primary-foreground border-primary"
                              : "bg-background border-border text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          {shape}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="e.g. Riya"
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="booking-date"
                      className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1.5"
                    >
                      Preferred Date &amp; Time
                    </label>
                    <div className="relative">
                      <Calendar className="h-4 w-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="booking-date"
                        type="text"
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        placeholder="e.g. Sat, 4 PM"
                        className="w-full rounded-xl border border-border bg-background pl-9 pr-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-notes"
                    className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1.5"
                  >
                    Design Ideas / Notes (Optional)
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. French tips, chrome finish, bridal set, or custom press-on size..."
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/20 transition-transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4" />
                  Continue to WhatsApp
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </BookingContext.Provider>
  );
}
