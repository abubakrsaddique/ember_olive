import { theme } from "@/theme/theme";
import { restaurant } from "@/content/restaurant";
import type { ReservationInput } from "@/lib/reservation";

const c = theme.colors;

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function rows(d: ReservationInput, id: string): [string, string][] {
  return [
    ["Reservation ID", id],
    ["Date", formatDate(d.date)],
    ["Time", d.time],
    ["Guests", String(d.guests)],
    ["Name", d.name],
    ["Phone", d.phone],
    ["Email", d.email],
    ["Special requests", d.notes || "—"],
  ];
}

function emailShell(title: string, intro: string, data: [string, string][]) {
  const table = data
    .map(
      ([k, v]) => `
      <tr>
        <td style="padding:10px 0;border-bottom:1px solid ${c.border};color:${c.muted};font-size:14px;width:40%">${k}</td>
        <td style="padding:10px 0;border-bottom:1px solid ${c.border};color:${c.foreground};font-size:15px;font-weight:600">${escapeHtml(v)}</td>
      </tr>`,
    )
    .join("");

  return `<!doctype html>
<html>
<body style="margin:0;background:${c.background};font-family:Arial,Helvetica,sans-serif">
  <div style="max-width:560px;margin:0 auto;padding:32px 16px">
    <div style="background:${c.dark};color:${c.darkForeground};border-radius:16px 16px 0 0;padding:28px;text-align:center">
      <div style="font-family:Georgia,serif;font-size:28px">${restaurant.name}</div>
      <div style="font-size:13px;opacity:.7;margin-top:6px">${restaurant.tagline}</div>
    </div>
    <div style="background:${c.surface};padding:32px 28px;border-radius:0 0 16px 16px;border:1px solid ${c.border};border-top:0">
      <h1 style="font-family:Georgia,serif;color:${c.foreground};font-size:26px;margin:0 0 12px">${title}</h1>
      <p style="color:${c.muted};font-size:15px;line-height:1.6;margin:0 0 24px">${intro}</p>
      <table style="width:100%;border-collapse:collapse">${table}</table>
    </div>
    <p style="text-align:center;color:${c.muted};font-size:12px;margin-top:20px">
      ${restaurant.address} · ${restaurant.phone}
    </p>
  </div>
</body>
</html>`;
}

// ---------- Customer ----------

export function customerEmail(d: ReservationInput, id: string) {
  return {
    subject: `Your table is reserved — ${restaurant.name} (${id})`,
    html: emailShell(
      "Your table is reserved ",
      `Thank you, ${escapeHtml(d.name)}. We look forward to hosting you.`,
      rows(d, id),
    ),
  };
}

export function customerWhatsApp(d: ReservationInput, id: string) {
  return [
    `✅ *Table Reserved – ${restaurant.name}*`,
    ``,
    `Hi ${d.name}, your table is confirmed at Ember and Olive Resturant`,
    ``,
    `🆔 ${id}`,
    `📅 ${formatDate(d.date)}`,
    `⏰ ${d.time}`,
    `👥 ${d.guests} guest(s)`,
    ``,
    `See you soon! To change or cancel, call ${restaurant.phone}.`,
  ].join("\n");
}

// ---------- Owner ----------

export function ownerEmail(d: ReservationInput, id: string) {
  return {
    subject: `New reservation: ${d.name}, ${d.guests} guests, ${formatDate(d.date)} ${d.time}`,
    html: emailShell(
      "New reservation 🔔",
      "A new table has been booked from the website.",
      rows(d, id),
    ),
  };
}

export function ownerWhatsApp(d: ReservationInput, id: string) {
  return [
    `🔔 *New Reservation*`,
    ``,
    `🆔 ${id}`,
    `👤 ${d.name}`,
    `📞 ${d.phone}`,
    `✉️ ${d.email}`,
    `📅 ${formatDate(d.date)}`,
    `⏰ ${d.time}`,
    `👥 ${d.guests} guest(s)`,
    `📝 ${d.notes || "No special requests"}`,
  ].join("\n");
}
