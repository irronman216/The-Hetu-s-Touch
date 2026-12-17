export interface ServiceItem {
  title: string;
  price: string;
  duration: string;
  description: string;
  features: string[];
  popular: boolean;
}

export const SERVICES: ServiceItem[] = [
  {
    title: "Press-ON Nail Set",
    price: "₹349",
    duration: "Custom sizing",
    description: "Custom-made, reusable press-on nails for salon-quality looks at home.",
    features: ["Custom designs", "Includes prep kit", "Reusable sets", "Easy application"],
    popular: false,
  },
  {
    title: "Gel Polish",
    price: "₹349",
    duration: "45–60 mins",
    description: "Long-lasting, high-gloss gel polish in a wide array of premium colors.",
    features: ["Cuticle care", "Nail shaping", "Gel application", "Lasts 2-3 weeks"],
    popular: true,
  },
  {
    title: "Nail Extension",
    price: "₹649",
    duration: "90–120 mins",
    description: "Flawless, durable extensions to give your nails the perfect length and shape.",
    features: ["Custom length", "Expert shaping", "Premium finish", "Lasts 3-4 weeks"],
    popular: true,
  },
  {
    title: "Toe Gel",
    price: "₹299",
    duration: "40 mins",
    description: "Elegant gel application for your toes, perfect for any open-toe occasion.",
    features: ["Cuticle care", "Toe nail shaping", "Gel application", "Lasts 4+ weeks"],
    popular: false,
  },
];

export const WHATSAPP_NUMBER = "918849300600";

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
