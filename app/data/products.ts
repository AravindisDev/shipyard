export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  category: string;
  emoji: string;
  description: string;
  specs: string[];
}

export const products: Product[] = [
  {
    id: "wave-runner",
    name: "Wave Runner",
    tagline: "Move freely. Go further.",
    price: 129,
    category: "Footwear",
    emoji: "👟",
    description: "Comfortable running shoes made for daily use and long walks.",
    specs: ["Lightweight design", "Breathable material", "Flexible sole"],
  },
  {
    id: "pulse-buds",
    name: "Pulse Buds",
    tagline: "Sound without limits.",
    price: 89,
    category: "Audio",
    emoji: "🎧",
    description: "Wireless earbuds with clear sound and a compact charging case.",
    specs: ["Bluetooth connection", "Touch controls", "Long battery life"],
  },
  {
    id: "smart-watch",
    name: "Smart Watch",
    tagline: "Stay connected.",
    price: 159,
    category: "Wearables",
    emoji: "⌚",
    description: "A smart watch to track your activity and daily routine.",
    specs: ["Activity tracking", "Heart rate monitor", "Water resistant"],
  },
  {
    id: "mini-drone",
    name: "Mini Drone",
    tagline: "See the world differently.",
    price: 199,
    category: "Gadgets",
    emoji: "🚁",
    description: "A compact drone for fun flights and aerial photos.",
    specs: ["Compact design", "HD camera", "Easy controls"],
  },
  {
    id: "street-sneakers",
    name: "Street Sneakers",
    tagline: "Your style. Your streets.",
    price: 109,
    category: "Footwear",
    emoji: "👞",
    description: "Everyday sneakers that match comfort with street style.",
    specs: ["Soft cushioning", "Durable upper", "Rubber outsole"],
  },
  {
    id: "boom-speaker",
    name: "Boom Speaker",
    tagline: "Bring the beat.",
    price: 119,
    category: "Audio",
    emoji: "🔊",
    description: "A portable speaker made for music at home or outdoors.",
    specs: ["Portable design", "Wireless audio", "Rechargeable battery"],
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}