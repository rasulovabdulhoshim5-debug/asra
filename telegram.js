// ASRA order endpoint for Vercel Node.js Functions.
// POST /api/telegram — validates an order and forwards it to the configured Telegram chat.
const json = (body, status = 200) => Response.json(body, {
  status,
  headers: { "Cache-Control": "no-store, max-age=0" }
});

const REQUIRED = [
  "product", "firstName", "lastName", "phone", "amount",
  "region", "district", "address", "delivery"
];

function text(value, maxLength = 500) {
  return String(value ?? "").trim().slice(0, maxLength);
}

function html(value, maxLength = 500) {
  return text(value, maxLength)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function GET() {
  return json({
    ok: true,
    api: "online",
    endpoint: "/api/telegram",
    method: "POST",
    message: "Telegram buyurtma endpointi ishlayapti. Ariza yuborish uchun POST ishlating."
  });
}

export async function POST(request) {
  const token = text(process.env.TELEGRAM_BOT_TOKEN, 300);
  const chatId = text(process.env.TELEGRAM_CHAT_ID, 100);
  if (!token || !chatId) {
    const missing = [];
    if (!token) missing.push("TELEGRAM_BOT_TOKEN");
    if (!chatId) missing.push("TELEGRAM_CHAT_ID");
    return json({
      ok: false,
      code: "TELEGRAM_NOT_CONFIGURED",
      missing,
      error: "Telegram sozlanmagan. Vercel → Settings → Environment Variables ichida ko‘rsatilgan qiymatlarni kiriting va Redeploy qiling."
    }, 503);
  }

  const contentType = request.headers.get("content-type") || "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return json({ ok: false, code: "INVALID_CONTENT_TYPE", error: "So‘rov JSON formatida bo‘lishi kerak." }, 415);
  }

  let data;
  try {
    data = await request.json();
  } catch {
    return json({ ok: false, code: "INVALID_JSON", error: "Ariza ma’lumotlarini o‘qib bo‘lmadi. Formani qayta yuboring." }, 400);
  }
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return json({ ok: false, code: "INVALID_BODY", error: "Ariza ma’lumotlari noto‘g‘ri formatda." }, 400);
  }

  const missing = REQUIRED.filter((key) => !text(data[key]));
  if (missing.length) {
    return json({ ok: false, code: "REQUIRED_FIELDS", missing, error: "Majburiy maydonlarni to‘liq to‘ldiring." }, 400);
  }

  const firstName = text(data.firstName, 60);
  const lastName = text(data.lastName, 60);
  const phone = text(data.phone, 40);
  const phoneDigits = phone.replace(/\D/g, "");
  if (firstName.length < 2 || lastName.length < 2) {
    return json({ ok: false, code: "INVALID_NAME", error: "Ism va familiyani to‘liq kiriting." }, 400);
  }
  if (phoneDigits.length < 9 || phoneDigits.length > 15) {
    return json({ ok: false, code: "INVALID_PHONE", error: "Telefon raqamini to‘g‘ri kiriting." }, 400);
  }

  const amount = Number(data.amount);
  if (!Number.isFinite(amount) || amount <= 0 || amount > 1000000) {
    return json({ ok: false, code: "INVALID_AMOUNT", error: "Mahsulot miqdorini to‘g‘ri kiriting." }, 400);
  }

  const delivery = text(data.delivery, 50);
  if (!["Uydan olib ketish", "O‘zim olib boraman"].includes(delivery)) {
    return json({ ok: false, code: "INVALID_DELIVERY", error: "Topshirish usulini tanlang." }, 400);
  }
  if (delivery === "Uydan olib ketish" && amount < 100) {
    return json({ ok: false, code: "PICKUP_MINIMUM", error: "Uydan olib ketish xizmati uchun kamida 100 kg bo‘lishi kerak." }, 400);
  }

  const message = [
    "♻️ <b>YANGI ASRA ARIZASI</b>",
    "",
    `📦 <b>Mahsulot:</b> ${html(data.product, 150)}`,
    `⚖️ <b>Miqdori:</b> ${amount} kg`,
    `👤 <b>Mijoz:</b> ${html(firstName, 60)} ${html(lastName, 60)}`,
    `📞 <b>Telefon:</b> ${html(phone, 40)}`,
    `📍 <b>Hudud:</b> ${html(data.region, 100)}, ${html(data.district, 100)}`,
    `🏠 <b>Manzil:</b> ${html(data.address, 220)}`,
    `🚚 <b>Topshirish:</b> ${html(delivery, 50)}`,
    `📝 <b>Izoh:</b> ${html(data.note || "Yo‘q", 700)}`,
    "",
    "ASRA saytidan yuborildi."
  ].join("\n");

  try {
    const tgResponse = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text: message, parse_mode: "HTML" }),
      signal: AbortSignal.timeout(12000)
    });
    const tgResult = await tgResponse.json().catch(() => ({}));
    if (!tgResponse.ok || tgResult.ok !== true) {
      console.error("ASRA Telegram send failed:", tgResult.description || tgResponse.status);
      return json({
        ok: false,
        code: "TELEGRAM_SEND_FAILED",
        error: "Telegram xabarni yubormadi. Botga /start yuborilganini, Chat ID to‘g‘riligini va bot guruhga qo‘shilganini tekshiring."
      }, 502);
    }
    return json({ ok: true, code: "SENT", message: "Arizangiz qabul qilindi va Telegram botga yuborildi." });
  } catch (error) {
    console.error("ASRA Telegram network error:", error?.message || error);
    return json({
      ok: false,
      code: "TELEGRAM_NETWORK_ERROR",
      error: "Telegram serveriga ulanishda vaqtinchalik xatolik. Birozdan keyin qayta urinib ko‘ring."
    }, 502);
  }
}
