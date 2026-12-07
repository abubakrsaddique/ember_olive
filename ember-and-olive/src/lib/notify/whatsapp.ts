export async function sendWhatsApp(to: string, message: string) {
  const baseUrl = process.env.WA_SERVICE_URL;
  const apiKey = process.env.WA_API_KEY;

  if (!baseUrl || !apiKey)
    throw new Error("WhatsApp service env vars are missing");

  const res = await fetch(`${baseUrl}/send`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
    },
    body: JSON.stringify({ to, message }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`WhatsApp failed (${res.status}): ${text}`);
  }
}
