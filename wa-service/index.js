// require("dotenv").config();
// const express = require("express");
// const qrcode = require("qrcode-terminal");
// const { Client, LocalAuth } = require("whatsapp-web.js");

// const PORT = process.env.PORT || 4000;
// const API_KEY = process.env.WA_API_KEY;
// if (!API_KEY) throw new Error("WA_API_KEY .env mein set nahi hai");

// let isReady = false;

// const client = new Client({
//   authStrategy: new LocalAuth({ dataPath: "./.wwebjs_auth" }),
//   webVersionCache: {
//     type: "remote",
//     remotePath:
//       "https://raw.githubusercontent.com/wppconnect-team/wa-version/main/html/WA_VERSION.html",
//   },
//   puppeteer: {
//     headless: true,
//     executablePath: process.env.CHROME_PATH || undefined,
//     timeout: 120000,
//     args: [
//       "--no-sandbox",
//       "--disable-setuid-sandbox",
//       "--disable-dev-shm-usage",
//       "--disable-gpu",
//     ],
//   },
// });
// client.on("qr", (qr) => {
//   console.log("WhatsApp se yeh QR scan karein (Linked Devices):");
//   qrcode.generate(qr, { small: true });
// });

// client.on("ready", () => {
//   isReady = true;
//   console.log("WhatsApp client ready ✅");
// });

// client.on("auth_failure", (msg) => {
//   isReady = false;
//   console.error("Auth failure:", msg);
// });

// client.on("disconnected", (reason) => {
//   isReady = false;
//   console.error("Disconnected:", reason, "— dobara start ho raha hai");
//   client.destroy().finally(() => client.initialize());
// });

// client.initialize();

// const app = express();
// app.use(express.json());

// app.get("/health", (_req, res) => {
//   res.json({ ready: isReady });
// });

// app.post("/send", async (req, res) => {
//   if (req.headers["x-api-key"] !== API_KEY) {
//     return res.status(401).json({ ok: false, error: "Unauthorized" });
//   }
//   if (!isReady) {
//     return res.status(503).json({ ok: false, error: "WhatsApp not ready" });
//   }

//   const { to, message } = req.body ?? {};
//   const digits = String(to ?? "").replace(/\D/g, "");

//   if (!digits || !message) {
//     return res
//       .status(400)
//       .json({ ok: false, error: "to aur message zaroori hain" });
//   }

//   try {
//     const numberId = await client.getNumberId(digits);
//     if (!numberId) {
//       return res
//         .status(404)
//         .json({ ok: false, error: "Number WhatsApp par nahi hai" });
//     }

//     await client.sendMessage(numberId._serialized, message);
//     res.json({ ok: true });
//   } catch (err) {
//     console.error("Send error:", err);
//     res.status(500).json({ ok: false, error: String(err) });
//   }
// });

// app.listen(PORT, () => {
//   console.log(`WA service running on http://localhost:${PORT}`);
// });

// require("dotenv").config();
// const express = require("express");
// const qrcode = require("qrcode-terminal");
// const { Client, LocalAuth } = require("whatsapp-web.js");

// const PORT = process.env.PORT || 4000;
// const API_KEY = process.env.WA_API_KEY;
// if (!API_KEY) throw new Error("WA_API_KEY Variables mein set nahi hai");

// let isReady = false;

// const client = new Client({
//   authStrategy: new LocalAuth({ dataPath: "./.wwebjs_auth" }),
//   authTimeoutMs: 120000,
//   puppeteer: {
//     headless: true,
//     executablePath: process.env.CHROME_PATH || undefined,
//     timeout: 120000,
//     args: [
//       "--no-sandbox",
//       "--disable-setuid-sandbox",
//       "--disable-dev-shm-usage",
//       "--disable-gpu",
//     ],
//   },
// });

// client.on("qr", (qr) => {
//   console.log("WhatsApp se yeh QR scan karein (Linked Devices):");
//   qrcode.generate(qr, { small: true });
// });

// client.on("ready", () => {
//   isReady = true;
//   console.log("WhatsApp client ready ✅");
// });

// client.on("auth_failure", (msg) => {
//   isReady = false;
//   console.error("Auth failure:", msg);
// });

// client.on("disconnected", (reason) => {
//   isReady = false;
//   console.error("Disconnected:", reason, "- dobara start ho raha hai");
//   client.destroy().finally(() => start());
// });

// function start() {
//   console.log("WhatsApp client start ho raha hai...");
//   client.initialize().catch((err) => {
//     isReady = false;
//     console.error(
//       "Initialize failed, 15 sec baad dobara try hoga:",
//       err.message,
//     );
//     setTimeout(start, 15000);
//   });
// }

// const app = express();
// app.use(express.json());

// app.get("/", (_req, res) => {
//   res.send("Ember & Olive WA service is running");
// });

// app.get("/health", (_req, res) => {
//   res.json({ ready: isReady });
// });

// app.post("/send", async (req, res) => {
//   if (req.headers["x-api-key"] !== API_KEY) {
//     return res.status(401).json({ ok: false, error: "Unauthorized" });
//   }
//   if (!isReady) {
//     return res.status(503).json({ ok: false, error: "WhatsApp not ready" });
//   }

//   const { to, message } = req.body ?? {};
//   const digits = String(to ?? "").replace(/\D/g, "");

//   if (!digits || !message) {
//     return res
//       .status(400)
//       .json({ ok: false, error: "to aur message zaroori hain" });
//   }

//   try {
//     const numberId = await client.getNumberId(digits);
//     if (!numberId) {
//       return res
//         .status(404)
//         .json({ ok: false, error: "Number WhatsApp par nahi hai" });
//     }
//     await client.sendMessage(numberId._serialized, message);
//     res.json({ ok: true });
//   } catch (err) {
//     console.error("Send error:", err);
//     res.status(500).json({ ok: false, error: String(err) });
//   }
// });

// app.listen(PORT, "0.0.0.0", () => {
//   console.log(`WA service running on port ${PORT}`);
// });

// start();
// require("dotenv").config();
// const express = require("express");
// const qrcode = require("qrcode-terminal");
// const { Client, LocalAuth } = require("whatsapp-web.js");

// const PORT = process.env.PORT || 4000;
// const API_KEY = process.env.WA_API_KEY;
// if (!API_KEY) throw new Error("WA_API_KEY Variables mein set nahi hai");

// let isReady = false;

// const client = new Client({
//   authStrategy: new LocalAuth({ dataPath: "./.wwebjs_auth" }),
//   authTimeoutMs: 120000,
//   puppeteer: {
//     headless: true,
//     executablePath: process.env.CHROME_PATH || undefined,
//     timeout: 120000,
//     args: [
//       "--no-sandbox",
//       "--disable-setuid-sandbox",
//       "--disable-dev-shm-usage",
//       "--disable-gpu",
//     ],
//   },
// });

// function restartContainer(reason) {
//   console.error(reason, "- container restart ho raha hai");
//   setTimeout(() => process.exit(1), 2000);
// }

// client.on("qr", (qr) => {
//   console.log("WhatsApp se yeh QR scan karein (Linked Devices):");
//   qrcode.generate(qr, { small: true });
// });

// client.on("ready", () => {
//   isReady = true;
//   console.log("WhatsApp client ready ✅");
// });

// client.on("auth_failure", (msg) => {
//   isReady = false;
//   restartContainer(`Auth failure: ${msg}`);
// });

// client.on("disconnected", (reason) => {
//   isReady = false;
//   restartContainer(`Disconnected: ${reason}`);
// });

// function start() {
//   console.log("WhatsApp client start ho raha hai...");
//   client.initialize().catch((err) => {
//     isReady = false;
//     restartContainer(`Initialize failed: ${err.message}`);
//   });
// }

// const app = express();
// app.use(express.json());

// app.get("/", (_req, res) => {
//   res.send("Ember & Olive WA service is running");
// });

// app.get("/health", (_req, res) => {
//   res.json({ ready: isReady });
// });

// app.post("/send", async (req, res) => {
//   if (req.headers["x-api-key"] !== API_KEY) {
//     return res.status(401).json({ ok: false, error: "Unauthorized" });
//   }
//   if (!isReady) {
//     return res.status(503).json({ ok: false, error: "WhatsApp not ready" });
//   }

//   const { to, message } = req.body ?? {};
//   const digits = String(to ?? "").replace(/\D/g, "");

//   if (!digits || !message) {
//     return res
//       .status(400)
//       .json({ ok: false, error: "to aur message zaroori hain" });
//   }

//   try {
//     const numberId = await client.getNumberId(digits);
//     if (!numberId) {
//       return res
//         .status(404)
//         .json({ ok: false, error: "Number WhatsApp par nahi hai" });
//     }
//     await client.sendMessage(numberId._serialized, message);
//     res.json({ ok: true });
//   } catch (err) {
//     console.error("Send error:", err);
//     res.status(500).json({ ok: false, error: String(err) });
//   }
// });

// app.listen(PORT, "0.0.0.0", () => {
//   console.log(`WA service running on port ${PORT}`);
// });

// start();
// require("dotenv").config();
// const express = require("express");
// const qrcode = require("qrcode-terminal");
// const { Client, LocalAuth } = require("whatsapp-web.js");

// const PORT = process.env.PORT || 4000;
// const API_KEY = process.env.WA_API_KEY;
// if (!API_KEY) throw new Error("WA_API_KEY Variables mein set nahi hai");

// let isReady = false;

// const client = new Client({
//   authStrategy: new LocalAuth({ dataPath: "./.wwebjs_auth" }),
//   authTimeoutMs: 180000,
//   userAgent:
//     "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
//   puppeteer: {
//     headless: true,
//     executablePath: process.env.CHROME_PATH || undefined,
//     timeout: 180000,
//     args: [
//       "--no-sandbox",
//       "--disable-setuid-sandbox",
//       "--disable-dev-shm-usage",
//       "--disable-gpu",
//       "--no-zygote",
//       "--lang=en-US",
//     ],
//   },
// });

// function restartContainer(reason) {
//   console.error(reason, "- container restart ho raha hai");
//   setTimeout(() => process.exit(1), 2000);
// }

// client.on("qr", (qr) => {
//   console.log("WhatsApp se yeh QR scan karein (Linked Devices):");
//   qrcode.generate(qr, { small: true });
// });

// client.on("loading_screen", (percent, message) => {
//   console.log(`WhatsApp loading: ${percent}% ${message}`);
// });

// client.on("ready", () => {
//   isReady = true;
//   console.log("WhatsApp client ready ✅");
// });

// client.on("auth_failure", (msg) => {
//   isReady = false;
//   restartContainer(`Auth failure: ${msg}`);
// });

// client.on("disconnected", (reason) => {
//   isReady = false;
//   restartContainer(`Disconnected: ${reason}`);
// });

// function start() {
//   console.log("WhatsApp client start ho raha hai...");
//   client.initialize().catch((err) => {
//     isReady = false;
//     restartContainer(`Initialize failed: ${err.message}`);
//   });
// }

// const app = express();
// app.use(express.json());

// app.get("/", (_req, res) => {
//   res.send("Ember & Olive WA service is running");
// });

// app.get("/health", (_req, res) => {
//   res.json({ ready: isReady });
// });

// // Diagnostic: container se WhatsApp Web tak network pahunch rahi hai ya nahi
// app.get("/debug", async (_req, res) => {
//   const started = Date.now();
//   try {
//     const r = await fetch("https://web.whatsapp.com/", {
//       signal: AbortSignal.timeout(20000),
//     });
//     res.json({
//       reachable: true,
//       status: r.status,
//       ms: Date.now() - started,
//     });
//   } catch (err) {
//     res.status(500).json({
//       reachable: false,
//       error: String(err),
//       ms: Date.now() - started,
//     });
//   }
// });

// app.post("/send", async (req, res) => {
//   if (req.headers["x-api-key"] !== API_KEY) {
//     return res.status(401).json({ ok: false, error: "Unauthorized" });
//   }
//   if (!isReady) {
//     return res.status(503).json({ ok: false, error: "WhatsApp not ready" });
//   }

//   const { to, message } = req.body ?? {};
//   const digits = String(to ?? "").replace(/\D/g, "");

//   if (!digits || !message) {
//     return res
//       .status(400)
//       .json({ ok: false, error: "to aur message zaroori hain" });
//   }

//   try {
//     const numberId = await client.getNumberId(digits);
//     if (!numberId) {
//       return res
//         .status(404)
//         .json({ ok: false, error: "Number WhatsApp par nahi hai" });
//     }
//     await client.sendMessage(numberId._serialized, message);
//     res.json({ ok: true });
//   } catch (err) {
//     console.error("Send error:", err);
//     res.status(500).json({ ok: false, error: String(err) });
//   }
// });

// app.listen(PORT, "0.0.0.0", () => {
//   console.log(`WA service running on port ${PORT}`);
// });

// start();

// require("dotenv").config();
// const express = require("express");
// const qrcode = require("qrcode-terminal");
// const QRCode = require("qrcode");
// const { Client, LocalAuth } = require("whatsapp-web.js");

// const PORT = process.env.PORT || 4000;
// const API_KEY = process.env.WA_API_KEY;
// if (!API_KEY) throw new Error("WA_API_KEY Variables mein set nahi hai");

// let isReady = false;
// let latestQr = null;

// const client = new Client({
//   authStrategy: new LocalAuth({ dataPath: "./.wwebjs_auth" }),
//   authTimeoutMs: 180000,
//   webVersionCache: {
//     type: "remote",
//     remotePath:
//       "https://raw.githubusercontent.com/wppconnect-team/wa-version/main/html/2.3000.1023204200-alpha.html",
//   },
//   puppeteer: {
//     headless: true,
//     executablePath: process.env.CHROME_PATH || undefined,
//     timeout: 180000,
//     args: [
//       "--no-sandbox",
//       "--disable-setuid-sandbox",
//       "--disable-dev-shm-usage",
//       "--disable-gpu",
//       "--no-zygote",
//       "--lang=en-US",
//     ],
//   },
// });

// function restartContainer(reason) {
//   console.error(reason, "- container restart ho raha hai");
//   setTimeout(() => process.exit(1), 2000);
// }

// client.on("qr", (qr) => {
//   latestQr = qr;
//   console.log("QR mil gaya. /qr route kholein.");
//   qrcode.generate(qr, { small: true });
// });

// client.on("loading_screen", (percent, message) => {
//   console.log(`WhatsApp loading: ${percent}% ${message}`);
// });

// client.on("ready", () => {
//   isReady = true;
//   latestQr = null;
//   console.log("WhatsApp client ready ✅");
// });

// client.on("auth_failure", (msg) => {
//   isReady = false;
//   restartContainer(`Auth failure: ${msg}`);
// });

// client.on("disconnected", (reason) => {
//   isReady = false;
//   restartContainer(`Disconnected: ${reason}`);
// });

// function start() {
//   console.log("WhatsApp client start ho raha hai...");
//   client.initialize().catch((err) => {
//     isReady = false;
//     restartContainer(`Initialize failed: ${err.message}`);
//   });
// }

// const app = express();
// app.use(express.json());

// app.get("/", (_req, res) => {
//   res.send("Ember & Olive WA service is running");
// });

// app.get("/health", (_req, res) => {
//   res.json({ ready: isReady });
// });

// app.get("/qr", async (_req, res) => {
//   if (isReady) return res.send("Already connected ✅");
//   if (!latestQr) {
//     return res.send("QR abhi nahi aaya. 30 second baad refresh karein.");
//   }
//   const img = await QRCode.toDataURL(latestQr, { width: 320 });
//   res.send(
//     `<html><body style="display:flex;justify-content:center;align-items:center;height:100vh;margin:0;background:#fff">
//       <img src="${img}" width="320" alt="WhatsApp QR" />
//     </body></html>`,
//   );
// });

// app.post("/send", async (req, res) => {
//   if (req.headers["x-api-key"] !== API_KEY) {
//     return res.status(401).json({ ok: false, error: "Unauthorized" });
//   }
//   if (!isReady) {
//     return res.status(503).json({ ok: false, error: "WhatsApp not ready" });
//   }

//   const { to, message } = req.body ?? {};
//   const digits = String(to ?? "").replace(/\D/g, "");

//   if (!digits || !message) {
//     return res
//       .status(400)
//       .json({ ok: false, error: "to aur message zaroori hain" });
//   }

//   try {
//     const numberId = await client.getNumberId(digits);
//     if (!numberId) {
//       return res
//         .status(404)
//         .json({ ok: false, error: "Number WhatsApp par nahi hai" });
//     }
//     await client.sendMessage(numberId._serialized, message);
//     res.json({ ok: true });
//   } catch (err) {
//     console.error("Send error:", err);
//     res.status(500).json({ ok: false, error: String(err) });
//   }
// });

// app.listen(PORT, "0.0.0.0", () => {
//   console.log(`WA service running on port ${PORT}`);
// });

// start();

require("dotenv").config();
const express = require("express");
const qrcode = require("qrcode-terminal");
const QRCode = require("qrcode");
const { Client, LocalAuth } = require("whatsapp-web.js");

const PORT = process.env.PORT || 4000;
const API_KEY = process.env.WA_API_KEY;
if (!API_KEY) throw new Error("WA_API_KEY Variables mein set nahi hai");

let isReady = false;
let latestQr = null;

const client = new Client({
  authStrategy: new LocalAuth({ dataPath: "./.wwebjs_auth" }),
  authTimeoutMs: 180000,
  userAgent:
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
  puppeteer: {
    headless: true,
    executablePath: process.env.CHROME_PATH || undefined,
    timeout: 180000,
    args: [
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--disable-dev-shm-usage",
      "--disable-gpu",
      "--no-zygote",
      "--lang=en-US",
    ],
  },
});

function restartContainer(reason) {
  console.error(reason, "- container restart ho raha hai");
  setTimeout(() => process.exit(1), 2000);
}

client.on("qr", (qr) => {
  latestQr = qr;
  console.log("QR mil gaya. Terminal ya /qr route se scan karein.");
  qrcode.generate(qr, { small: true });
});

client.on("loading_screen", (percent, message) => {
  console.log(`WhatsApp loading: ${percent}% ${message}`);
});

client.on("authenticated", () => {
  console.log("WhatsApp authenticated ✅");
});

client.on("ready", () => {
  isReady = true;
  latestQr = null;
  console.log("WhatsApp client ready ✅");
});

client.on("auth_failure", (msg) => {
  isReady = false;
  restartContainer(`Auth failure: ${msg}`);
});

client.on("disconnected", (reason) => {
  isReady = false;
  restartContainer(`Disconnected: ${reason}`);
});

function start() {
  console.log("WhatsApp client start ho raha hai...");
  client.initialize().catch((err) => {
    isReady = false;
    restartContainer(`Initialize failed: ${err.message}`);
  });
}

const app = express();
app.use(express.json());

app.get("/", (_req, res) => {
  res.send("Ember & Olive WA service is running");
});

app.get("/health", (_req, res) => {
  res.json({ ready: isReady });
});

app.get("/qr", async (_req, res) => {
  if (isReady) return res.send("Already connected ✅");
  if (!latestQr) {
    return res.send("QR abhi nahi aaya. 30 second baad refresh karein.");
  }
  const img = await QRCode.toDataURL(latestQr, { width: 320 });
  res.send(
    `<html><body style="display:flex;justify-content:center;align-items:center;height:100vh;margin:0;background:#fff">
      <img src="${img}" width="320" alt="WhatsApp QR" />
    </body></html>`,
  );
});

app.get("/debug", async (_req, res) => {
  const started = Date.now();
  try {
    const r = await fetch("https://web.whatsapp.com/", {
      signal: AbortSignal.timeout(20000),
    });
    res.json({ reachable: true, status: r.status, ms: Date.now() - started });
  } catch (err) {
    res.status(500).json({
      reachable: false,
      error: String(err),
      ms: Date.now() - started,
    });
  }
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

app.listen(PORT, "0.0.0.0", () => {
  console.log(`WA service running on port ${PORT}`);
});

start();
