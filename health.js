// ASRA health endpoint for Vercel Node.js Functions.
// GET /api/health — reports API status and verifies Telegram configuration.
const json = (body, status = 200) => Response.json(body, {
  status,
  headers: { "Cache-Control": "no-store, max-age=0" }
});

async function telegramRequest(token, method, payload) {
  const response = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
    method: payload ? "POST" : "GET",
    headers: payload ? { "Content-Type": "application/json" } : undefined,
    body: payload ? JSON.stringify(payload) : undefined,
    signal: AbortSignal.timeout(7000)
  });
  const data = await response.json().catch(() => ({}));
  return { ok: response.ok && data.ok === true, data };
}

export async function GET() {
  const token = String(process.env.TELEGRAM_BOT_TOKEN || "").trim();
  const chatId = String(process.env.TELEGRAM_CHAT_ID || "").trim();
  const missing = [];
  if (!token) missing.push("TELEGRAM_BOT_TOKEN");
  if (!chatId) missing.push("TELEGRAM_CHAT_ID");

  // The serverless endpoint itself is alive even when bot secrets are not set yet.
  if (missing.length) {
    return json({
      ok: true,
      api: "online",
      telegramConfigured: false,
      missing,
      diagnostic: "ENV_MISSING",
      message: "API ishlayapti. Vercel Environment Variables sozlamalari kerak."
    });
  }

  try {
    const me = await telegramRequest(token, "getMe");
    if (!me.ok || !me.data.result?.is_bot) {
      return json({
        ok: true, api: "online", telegramConfigured: true,
        telegramTokenValid: false, telegramChatValid: null,
        diagnostic: "TOKEN_INVALID",
        message: "Bot tokeni noto‘g‘ri yoki bekor qilingan."
      });
    }

    const chat = await telegramRequest(token, "getChat", { chat_id: chatId });
    if (!chat.ok || !chat.data.result?.id) {
      return json({
        ok: true, api: "online", telegramConfigured: true,
        telegramTokenValid: true, telegramChatValid: false,
        botUsername: me.data.result.username || null,
        diagnostic: "CHAT_NOT_ACCESSIBLE",
        message: "Chat ID noto‘g‘ri yoki bot chatga kira olmaydi. Shaxsiy chatda botga /start yuboring."
      });
    }

    return json({
      ok: true,
      api: "online",
      telegramConfigured: true,
      telegramTokenValid: true,
      telegramChatValid: true,
      botUsername: me.data.result.username || null,
      chatTitle: chat.data.result.title || chat.data.result.first_name || "Telegram chat",
      diagnostic: "CONNECTED",
      message: "ASRA API va Telegram bot tekshiruvdan o‘tdi."
    });
  } catch (error) {
    console.error("ASRA health check error:", error?.message || error);
    return json({
      ok: true, api: "online", telegramConfigured: true,
      telegramTokenValid: null, telegramChatValid: null,
      diagnostic: "TELEGRAM_UNREACHABLE",
      message: "ASRA API ishlayapti, ammo Telegram serverini tekshirib bo‘lmadi."
    });
  }
}

export function HEAD() {
  return new Response(null, {
    status: 200,
    headers: { "Cache-Control": "no-store, max-age=0", "X-ASRA-API": "online" }
  });
}
