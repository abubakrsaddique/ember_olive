import { NextResponse } from "next/server";
import { randomBytes } from "node:crypto";
import { orderSchema, priceItems, type PricedOrder } from "@/lib/order";
import { sendEmail } from "@/lib/notify/email";
import { sendWhatsApp } from "@/lib/notify/whatsapp";
import {
  customerOrderEmail,
  customerOrderWhatsApp,
  ownerOrderEmail,
  ownerOrderWhatsApp,
} from "@/lib/notify/orderMessages";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = orderSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid data" },
      { status: 400 },
    );
  }

  const data = parsed.data;

  let pricing;
  try {
    pricing = priceItems(data.items);
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        error: err instanceof Error ? err.message : "Invalid items",
      },
      { status: 400 },
    );
  }

  const order: PricedOrder = {
    id: "ORD-" + randomBytes(3).toString("hex").toUpperCase(),
    name: data.name,
    email: data.email,
    phone: data.phone,
    address: data.address,
    notes: data.notes,
    lines: pricing.lines,
    total: pricing.total,
  };

  const ownerEmailAddr = process.env.OWNER_EMAIL;
  const ownerPhone = process.env.OWNER_WHATSAPP;

  const results = await Promise.allSettled([
    sendEmail({ to: order.email, ...customerOrderEmail(order) }),
    sendWhatsApp(order.phone, customerOrderWhatsApp(order)),
    ownerEmailAddr
      ? sendEmail({ to: ownerEmailAddr, ...ownerOrderEmail(order) })
      : Promise.reject(new Error("OWNER_EMAIL not set")),
    ownerPhone
      ? sendWhatsApp(ownerPhone, ownerOrderWhatsApp(order))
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
      console.error(`[order ${order.id}] ${labels[i]} failed:`, r.reason);
    }
  });

  if (!Object.values(channels).some(Boolean)) {
    return NextResponse.json(
      {
        ok: false,
        error: "Order could not be confirmed right now. Please call us.",
      },
      { status: 502 },
    );
  }

  return NextResponse.json({
    ok: true,
    id: order.id,
    total: order.total,
    channels,
  });
}
