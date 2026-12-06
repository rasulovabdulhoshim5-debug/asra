// Small diagnostic endpoint. Never exposes the actual bot token or chat ID.
export default function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ ok: false, error: "Faqat GET so‘rovi qabul qilinadi." });
  }
  const tokenSet = Boolean(process.env.TELEGRAM_BOT_TOKEN);
  const chatIdSet = Boolean(process.env.TELEGRAM_CHAT_ID);
  return res.status(200).json({
    ok: true,
    service: "ASRA API",
    telegramConfigured: tokenSet && chatIdSet,
    missing: [
      ...(!tokenSet ? ["TELEGRAM_BOT_TOKEN"] : []),
      ...(!chatIdSet ? ["TELEGRAM_CHAT_ID"] : [])
    ]
  });
}
