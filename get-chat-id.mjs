import { createInterface } from 'node:readline/promises';
import { stdin, stdout } from 'node:process';

const rl = createInterface({ input: stdin, output: stdout });
try {
  console.log('\nASRA — Telegram Chat ID aniqlash');
  console.log('1) Avval Telegramda o‘z botingizga /start yuboring.');
  console.log('2) Guruh bo‘lsa, botni guruhga qo‘shib, guruhga bitta xabar yuboring.');
  const token = (await rl.question('\nBotFather tokenini shu kompyuter terminaliga kiriting (hech kimga yubormang): ')).trim();
  if (!/^\d+:[A-Za-z0-9_-]{20,}$/.test(token)) {
    console.error('\nToken ko‘rinishi noto‘g‘ri. BotFather bergan tokenni tekshiring.');
    process.exitCode = 1;
  } else {
    const response = await fetch(`https://api.telegram.org/bot${token}/getUpdates`, {
      signal: AbortSignal.timeout(12000)
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok || !result.ok) {
      console.error('\nTelegram tokenni qabul qilmadi. Tokenni tekshiring yoki BotFather orqali yangilang.');
      process.exitCode = 1;
    } else {
      const chats = new Map();
      for (const update of result.result || []) {
        const chat = update.message?.chat || update.edited_message?.chat || update.channel_post?.chat || update.my_chat_member?.chat;
        if (chat?.id !== undefined) chats.set(String(chat.id), {
          id: String(chat.id),
          type: chat.type || 'chat',
          title: chat.title || [chat.first_name, chat.last_name].filter(Boolean).join(' ') || chat.username || 'Telegram chat'
        });
      }
      if (!chats.size) {
        console.log('\nHozircha yangilanish topilmadi. Botga /start yuboring (guruhda botga xabar yozing), keyin skriptni yana ishga tushiring.');
      } else {
        console.log('\nTopilgan chatlar — Vercel TELEGRAM_CHAT_ID uchun kerakli ID ni nusxalang:\n');
        for (const chat of chats.values()) console.log(`Chat: ${chat.title}\nTuri: ${chat.type}\nID: ${chat.id}\n`);
      }
    }
  }
} catch (error) {
  console.error('\nUlanishda xatolik:', error.message);
  process.exitCode = 1;
} finally {
  rl.close();
}
