import test from "node:test";
import assert from "node:assert/strict";
import { GET as healthGET } from "../api/health.js";
import { GET as telegramGET, POST as telegramPOST } from "../api/telegram.js";

const oldFetch = globalThis.fetch;
const oldToken = process.env.TELEGRAM_BOT_TOKEN;
const oldChat = process.env.TELEGRAM_CHAT_ID;
const restoreEnv = () => {
  if (oldToken === undefined) delete process.env.TELEGRAM_BOT_TOKEN; else process.env.TELEGRAM_BOT_TOKEN = oldToken;
  if (oldChat === undefined) delete process.env.TELEGRAM_CHAT_ID; else process.env.TELEGRAM_CHAT_ID = oldChat;
  globalThis.fetch = oldFetch;
};
const request = (body) => new Request("https://asra.test/api/telegram", {
  method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body)
});
const validOrder = {
  product: "Baklashka", firstName: "Ali", lastName: "Valiyev", phone: "+998 90 123 45 67",
  amount: "120", region: "Andijon viloyati", district: "Baliqchi tumani",
  address: "Baliqchi, Mustaqillik ko‘chasi 1", delivery: "Uydan olib ketish", note: ""
};

test("health reports API online when Telegram secrets are missing", async () => {
  delete process.env.TELEGRAM_BOT_TOKEN; delete process.env.TELEGRAM_CHAT_ID;
  const response = await healthGET(); const body = await response.json();
  assert.equal(response.status, 200); assert.equal(body.api, "online");
  assert.equal(body.diagnostic, "ENV_MISSING"); assert.deepEqual(body.missing.sort(), ["TELEGRAM_BOT_TOKEN", "TELEGRAM_CHAT_ID"].sort());
  restoreEnv();
});

test("health validates bot and target chat", async () => {
  process.env.TELEGRAM_BOT_TOKEN = "test-token"; process.env.TELEGRAM_CHAT_ID = "123456";
  globalThis.fetch = async (url) => url.endsWith("/getMe")
    ? Response.json({ ok: true, result: { is_bot: true, username: "asra_test_bot" } })
    : Response.json({ ok: true, result: { id: 123456, first_name: "ASRA Test" } });
  const response = await healthGET(); const body = await response.json();
  assert.equal(response.status, 200); assert.equal(body.diagnostic, "CONNECTED");
  restoreEnv();
});

test("telegram GET confirms endpoint exists", async () => {
  const response = await telegramGET(); const body = await response.json();
  assert.equal(response.status, 200); assert.equal(body.api, "online");
  restoreEnv();
});

test("telegram rejects missing environment variables", async () => {
  delete process.env.TELEGRAM_BOT_TOKEN; delete process.env.TELEGRAM_CHAT_ID;
  const response = await telegramPOST(request(validOrder)); const body = await response.json();
  assert.equal(response.status, 503); assert.equal(body.code, "TELEGRAM_NOT_CONFIGURED");
  restoreEnv();
});

test("telegram enforces the 100 kg pickup minimum", async () => {
  process.env.TELEGRAM_BOT_TOKEN = "test-token"; process.env.TELEGRAM_CHAT_ID = "123456";
  const response = await telegramPOST(request({ ...validOrder, amount: "99", delivery: "Uydan olib ketish" }));
  const body = await response.json();
  assert.equal(response.status, 400); assert.equal(body.code, "PICKUP_MINIMUM");
  restoreEnv();
});

test("telegram sends a valid order to Telegram", async () => {
  process.env.TELEGRAM_BOT_TOKEN = "test-token"; process.env.TELEGRAM_CHAT_ID = "123456";
  let sent = null;
  globalThis.fetch = async (url, options) => {
    assert.equal(url, "https://api.telegram.org/bottest-token/sendMessage");
    sent = JSON.parse(options.body);
    return Response.json({ ok: true, result: { message_id: 77 } });
  };
  const response = await telegramPOST(request(validOrder)); const body = await response.json();
  assert.equal(response.status, 200); assert.equal(body.code, "SENT");
  assert.equal(sent.chat_id, "123456"); assert.match(sent.text, /Baklashka/);
  restoreEnv();
});
