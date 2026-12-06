// ASRA Telegram order endpoint for Vercel Node.js Functions.
// Configure TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID in Vercel Environment Variables.

const REQUIRED_FIELDS = [
  "product", "firstName", "lastName", "phone", "amount",
  "region", "district", "address", "delivery"
];

function clean(value, maxLength = 500) {
  return String(value ?? "").trim().slice(0, maxLength);
}

function escapeHtml(value) {
  return clean(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

async function readJsonBody(req) {
  // Vercel's Node helper normally parses JSON into req.body. This fallback
  // also supports a raw Node request stream when running locally.
  if (req.body && typeof req.body === "object") return req.body;
  let raw = "";
  for await (const chunk of req) {
    raw += chunk.toString();
    if (raw.length > 20_000) throw new Error("Ariza hajmi juda katta.");
  }
  if (!raw) return {};
  try { return JSON.parse(raw); }
  catch { throw new Error("JSON formatidagi ariza yuborilmadi."); }
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "Faqat POST so‘rovi qabul qilinadi." });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    return res.status(503).json({
      ok: false,
      error: "Telegram hali sozlanmagan. Vercel Environment Variables bo‘limiga TELEGRAM_BOT_TOKEN va TELEGRAM_CHAT_ID kiriting."
    });
  }

  let data;
  try { data = await readJsonBody(req); }
  catch (error) { return res.status(400).json({ ok: false, error: error.message }); }

  const missing = REQUIRED_FIELDS.filter((field) => !clean(data[field]));
  if (missing.length) {
    return res.status(400).json({ ok: false, error: "Majburiy maydonlarni to‘liq to‘ldiring." });
  }

  const amount = Number(data.amount);
  if (!Number.isFinite(amount) || amount <= 0 || amount > 1_000_000) {
    return res.status(400).json({ ok: false, error: "Mahsulot miqdorini to‘g‘ri kiriting." });
  }
  if (data.delivery === "Uydan olib ketish" && amount < 100) {
    return res.status(400).json({ ok: false, error: "Uydan olib ketish uchun kamida 100 kg bo‘lishi kerak." });
  }
  if (!["Uydan olib ketish", "O‘zim olib boraman"].includes(data.delivery)) {
    return res.status(400).json({ ok: false, error: "Topshirish usulini to‘g‘ri tanlang." });
  }

  const fields = [
    "♻️ <b>YANGI ASRA ARIZASI</b>",
    "",
    `📦 <b>Mahsulot:</b> ${escapeHtml(data.product)}`,
    `⚖️ <b>Miqdori:</b> ${amount} kg`,
    `👤 <b>Mijoz:</b> ${escapeHtml(data.firstName)} ${escapeHtml(data.lastName)}`,
    `📞 <b>Telefon:</b> ${escapeHtml(data.phone)}`,
    `📍 <b>Hudud:</b> ${escapeHtml(data.region)}, ${escapeHtml(data.district)}`,
    `🏠 <b>Manzil:</b> ${escapeHtml(data.address)}`,
    `🚚 <b>Topshirish:</b> ${escapeHtml(data.delivery)}`,
    `📝 <b>Izoh:</b> ${escapeHtml(data.note || "Yo‘q")}`,
    "",
    "ASRA saytidan yuborildi."
  ];

  try {
    const telegramResponse = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text: fields.join("\n"), parse_mode: "HTML" }),
      signal: AbortSignal.timeout(10000)
    });
    const telegramResult = await telegramResponse.json().catch(() => ({}));
    if (!telegramResponse.ok || !telegramResult.ok) {
      // Keep Telegram's technical response out of the public client response.
      console.error("ASRA Telegram send failed:", telegramResult.description || telegramResponse.status);
      return res.status(502).json({ ok: false, error: "Telegram xabarni qabul qilmadi. Bot tokeni va chat ID ni tekshiring." });
    }
    return res.status(200).json({ ok: true, message: "Ariza Telegram botga yuborildi." });
  } catch (error) {
    console.error("ASRA Telegram request error:", error.message);
    return res.status(502).json({ ok: false, error: "Telegram bilan bog‘lanib bo‘lmadi. Keyinroq qayta urinib ko‘ring." });
  }
}
