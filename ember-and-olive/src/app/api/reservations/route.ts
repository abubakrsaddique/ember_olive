import { NextResponse } from "next/server";
import { randomBytes } from "node:crypto";
import { reservationSchema } from "@/lib/reservation";
import { sendEmail } from "@/lib/notify/email";
import { sendWhatsApp } from "@/lib/notify/whatsapp";
import {
  customerEmail,
  customerWhatsApp,
  ownerEmail,
  ownerWhatsApp,
} from "@/lib/notify/messages";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = reservationSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid data" },
      { status: 400 },
    );
  }

  const data = parsed.data;
  const id = "EO-" + randomBytes(3).toString("hex").toUpperCase();

  const ownerEmailAddr = process.env.OWNER_EMAIL;
  const ownerPhone = process.env.OWNER_WHATSAPP;

  const results = await Promise.allSettled([
    sendEmail({ to: data.email, ...customerEmail(data, id) }),
    sendWhatsApp(data.phone, customerWhatsApp(data, id)),
    ownerEmailAddr
      ? sendEmail({ to: ownerEmailAddr, ...ownerEmail(data, id) })
      : Promise.reject(new Error("OWNER_EMAIL not set")),
    ownerPhone
      ? sendWhatsApp(ownerPhone, ownerWhatsApp(data, id))
      : Promise.reject(new Error("OWNER_WHATSAPP not set")),
  ]);

  const labels = [
    "customerEmail",
    "customerWhatsApp",
    "ownerEmail",
    "ownerWhatsApp",
  ] as const;

  const channels = {} as Record<(typeof labels)[number], boolean>;

  results.forEach((r, i) => {
    channels[labels[i]] = r.status === "fulfilled";
    if (r.status === "rejected") {
      console.error(`[reservation ${id}] ${labels[i]} failed:`, r.reason);
    }
  });

  // Agar koi bhi channel kaam na kare to client ko error dikhayein
  if (!Object.values(channels).some(Boolean)) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "We couldn't send confirmations right now. Please call us to confirm your booking.",
      },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true, id, channels });
}
