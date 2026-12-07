require("dotenv").config();
const express = require("express");
const qrcode = require("qrcode-terminal");
const { Client, LocalAuth } = require("whatsapp-web.js");

const PORT = process.env.PORT || 4000;
const API_KEY = process.env.WA_API_KEY;
if (!API_KEY) throw new Error("WA_API_KEY .env mein set nahi hai");

let isReady = false;

// const client = new Client({
//   authStrategy: new LocalAuth({ dataPath: "./.wwebjs_auth" }),
//   puppeteer: {
//     headless: true,
//     args: ["--no-sandbox", "--disable-setuid-sandbox"],
//     executablePath: process.env.CHROME_PATH || undefined,
//   },
// });

// const client = new Client({
//   authStrategy: new LocalAuth({ dataPath: "./.wwebjs_auth" }),
//   puppeteer: {
//     headless: true,
//     executablePath: process.env.CHROME_PATH || undefined,
//     args: [
//       "--no-sandbox",
//       "--disable-setuid-sandbox",
//       "--disable-dev-shm-usage",
//     ],
//   },
// });
const client = new Client({
  authStrategy: new LocalAuth({ dataPath: "./.wwebjs_auth" }),
  webVersionCache: {
    type: "remote",
    remotePath:
      "https://raw.githubusercontent.com/wppconnect-team/wa-version/main/html/WA_VERSION.html",
  },
  puppeteer: {
    headless: true,
    executablePath: process.env.CHROME_PATH || undefined,
    timeout: 120000,
    args: [
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--disable-dev-shm-usage",
      "--disable-gpu",
    ],
  },
});
client.on("qr", (qr) => {
  console.log("WhatsApp se yeh QR scan karein (Linked Devices):");
  qrcode.generate(qr, { small: true });
});

client.on("ready", () => {
  isReady = true;
  console.log("WhatsApp client ready ✅");
});

client.on("auth_failure", (msg) => {
  isReady = false;
  console.error("Auth failure:", msg);
});

client.on("disconnected", (reason) => {
  isReady = false;
  console.error("Disconnected:", reason, "— dobara start ho raha hai");
  client.destroy().finally(() => client.initialize());
});

client.initialize();

const app = express();
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ ready: isReady });
});

app.post("/send", async (req, res) => {
  if (req.headers["x-api-key"] !== API_KEY) {
    return res.status(401).json({ ok: false, error: "Unauthorized" });
  }
  if (!isReady) {
    return res.status(503).json({ ok: false, error: "WhatsApp not ready" });
  }

  const { to, message } = req.body ?? {};
  const digits = String(to ?? "").replace(/\D/g, "");

  if (!digits || !message) {
    return res
      .status(400)
      .json({ ok: false, error: "to aur message zaroori hain" });
  }

  try {
    // Check karta hai ke number WhatsApp par hai ya nahi
    const numberId = await client.getNumberId(digits);
    if (!numberId) {
      return res
        .status(404)
        .json({ ok: false, error: "Number WhatsApp par nahi hai" });
    }

    await client.sendMessage(numberId._serialized, message);
    res.json({ ok: true });
  } catch (err) {
    console.error("Send error:", err);
    res.status(500).json({ ok: false, error: String(err) });
  }
});

app.listen(PORT, () => {
  console.log(`WA service running on http://localhost:${PORT}`);
});
