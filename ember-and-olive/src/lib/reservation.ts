import { z } from "zod";

export const reservationSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(80),
  email: z.email("Please enter a valid email address"),
  phone: z
    .string()
    .transform((v) => v.replace(/[\s\-()]/g, ""))
    .pipe(
      z
        .string()
        .regex(
          /^\+?[1-9]\d{7,14}$/,
          "Phone number country code ke sath likhein, e.g. +923001234567",
        ),
    ),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Please select a date"),
  time: z.string().regex(/^\d{2}:\d{2}$/, "Please select a time"),
  guests: z.coerce.number().int().min(1, "Select at least 1 guest").max(8),
  notes: z.string().max(500).optional().default(""),
});

export type ReservationInput = z.infer<typeof reservationSchema>;
