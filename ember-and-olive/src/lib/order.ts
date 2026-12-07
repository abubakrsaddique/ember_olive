import { z } from "zod";
import { restaurant } from "@/content/restaurant";

const phone = z
  .string()
  .transform((v) => v.replace(/[\s\-()]/g, ""))
  .pipe(
    z
      .string()
      .regex(
        /^\+?[1-9]\d{7,14}$/,
        "Phone number country code ke sath likhein, e.g. +923001234567",
      ),
  );

export const orderSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(80),
  email: z.email("Please enter a valid email address"),
  phone,
  address: z
    .string()
    .trim()
    .min(5, "Please enter your delivery address")
    .max(200),
  notes: z.string().max(500).optional().default(""),
  items: z
    .array(
      z.object({
        name: z.string(),
        qty: z.coerce.number().int().min(1).max(20),
      }),
    )
    .min(1, "Your cart is empty")
    .max(30),
});

export type OrderInput = z.infer<typeof orderSchema>;

export type PricedOrder = {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  notes: string;
  lines: {
    name: string;
    emoji: string;
    price: number;
    qty: number;
    subtotal: number;
  }[];
  total: number;
};

// Menu ko server par lookup karte hain, taake price client se na aaye
const menuByName = new Map(
  restaurant.menu.flatMap((c) => c.items).map((i) => [i.name, i] as const),
);

export function priceItems(items: { name: string; qty: number }[]) {
  const lines = items.map(({ name, qty }) => {
    const item = menuByName.get(name);
    if (!item || item.available === false) {
      throw new Error(`"${name}" abhi available nahi hai`);
    }
    return {
      name: item.name,
      emoji: item.emoji,
      price: item.price,
      qty,
      subtotal: item.price * qty,
    };
  });

  return {
    lines,
    total: lines.reduce((sum, l) => sum + l.subtotal, 0),
  };
}
