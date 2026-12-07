import { restaurant } from "@/content/restaurant";
import { theme } from "@/theme/theme";
import type { PricedOrder } from "@/lib/order";
import { formatPKR } from "@/lib/currency";

const c = theme.colors;

const esc = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

function detailsHtml(pairs: [string, string][]) {
  return `<table style="width:100%;border-collapse:collapse">${pairs
    .map(
      ([k, v]) => `<tr>
        <td style="padding:6px 0;color:${c.muted};font-size:14px;width:35%">${k}</td>
        <td style="padding:6px 0;color:${c.foreground};font-size:14px;font-weight:600">${esc(v)}</td>
      </tr>`,
    )
    .join("")}</table>`;
}

function itemsHtml(o: PricedOrder) {
  const rows = o.lines
    .map(
      (l) => `<tr>
        <td style="padding:8px 0;border-bottom:1px solid ${c.border};color:${c.foreground};font-size:14px">${l.emoji} ${esc(l.name)} × ${l.qty}</td>
        <td style="padding:8px 0;border-bottom:1px solid ${c.border};color:${c.foreground};font-size:14px;text-align:right">${formatPKR(l.subtotal)}</td>
      </tr>`,
    )
    .join("");

  return `<table style="width:100%;border-collapse:collapse;margin-top:16px">
    ${rows}
    <tr>
      <td style="padding:12px 0;font-weight:bold;color:${c.foreground}">Total</td>
      <td style="padding:12px 0;font-weight:bold;color:${c.primary};text-align:right">${formatPKR(o.total)}</td>
    </tr>
  </table>`;
}

function shell(title: string, intro: string, details: string, o: PricedOrder) {
  return `<!doctype html>
<html>
<body style="margin:0;background:${c.background};font-family:Arial,Helvetica,sans-serif">
  <div style="max-width:560px;margin:0 auto;padding:32px 16px">
    <div style="background:${c.dark};color:${c.darkForeground};border-radius:16px 16px 0 0;padding:24px;text-align:center">
      <div style="font-family:Georgia,serif;font-size:26px">${restaurant.name}</div>
    </div>
    <div style="background:${c.surface};padding:28px;border:1px solid ${c.border};border-top:0;border-radius:0 0 16px 16px">
      <h1 style="font-family:Georgia,serif;color:${c.foreground};font-size:24px;margin:0 0 10px">${title}</h1>
      <p style="color:${c.muted};font-size:15px;line-height:1.6;margin:0 0 20px">${intro}</p>
      ${details}
      ${itemsHtml(o)}
    </div>
    <p style="text-align:center;color:${c.muted};font-size:12px;margin-top:20px">
      ${restaurant.address} · ${restaurant.phone}
    </p>
  </div>
</body>
</html>`;
}

// ---------- Customer ----------

export function customerOrderEmail(o: PricedOrder) {
  return {
    subject: `Order confirmed - ${restaurant.name} (${o.id})`,
    html: shell(
      "Order confirmed",
      `Thank you, ${esc(o.name)}. We have received your order and it is being prepared.`,
      detailsHtml([
        ["Order ID", o.id],
        ["Delivery address", o.address],
        ["Phone", o.phone],
        ["Special requests", o.notes || "—"],
      ]),
      o,
    ),
  };
}

export function customerOrderWhatsApp(o: PricedOrder) {
  return [
    `✅ *Order Confirmed – ${restaurant.name}*`,
    ``,
    `Hi ${o.name}, thanks for your order!`,
    ``,
    `🆔 ${o.id}`,
    ``,
    ...o.lines.map((l) => `• ${l.qty} x ${l.name} — ${formatPKR(l.subtotal)}`),
    ``,
    `💰 Total: ${formatPKR(o.total)}`,
    `📍 ${o.address}`,
    ``,
    `Any changes? Call us at ${restaurant.phone}.`,
  ].join("\n");
}

// ---------- Owner ----------

export function ownerOrderEmail(o: PricedOrder) {
  return {
    subject: `New order ${o.id}: ${o.name} — ${formatPKR(o.total)}`,
    html: shell(
      "New order 🔔",
      "A new order has been placed from the website.",
      detailsHtml([
        ["Order ID", o.id],
        ["Customer", o.name],
        ["Phone", o.phone],
        ["Email", o.email],
        ["Delivery address", o.address],
        ["Special requests", o.notes || "—"],
      ]),
      o,
    ),
  };
}

export function ownerOrderWhatsApp(o: PricedOrder) {
  return [
    `🔔 *New Order*`,
    ``,
    `🆔 ${o.id}`,
    `👤 ${o.name}`,
    `📞 ${o.phone}`,
    `📍 ${o.address}`,
    `📝 ${o.notes || "No special requests"}`,
    ``,
    ...o.lines.map((l) => `• ${l.qty} x ${l.name} — ${formatPKR(l.subtotal)}`),
    ``,
    `💰 Total: ${formatPKR(o.total)}`,
  ].join("\n");
}
