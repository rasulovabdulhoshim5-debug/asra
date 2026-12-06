# ASRA — Vercel deploy paketi (1.5.0)

Loyiha: oddiy HTML/CSS/JS frontend + Vercel Node.js Functions + Telegram Bot API.

## GitHub'ga joylash

ZIP'ni kompyuterga yuklab, avval oching. ZIP faylni o‘zini repository'ga qo‘ymang. Ichidagi barcha fayl va papkalarni GitHub repository'ning **eng yuqori qismiga** yuklang. `index.html`, `package.json`, `vercel.json`, `app.js`, `styles.css`, `assets/`, `api/`, `tests/` bir darajada turishi kerak.

```text
repository-root/
  index.html
  app.js
  styles.css
  package.json
  vercel.json
  assets/
  api/
    health.js
    telegram.js
  tests/
```

`api/` papkasini `public`, `dist`, `src` yoki yana bir ichki loyiha papkasiga ko‘chirmang.

## Vercel sozlamalari

Vercel Project → Settings → Build and Development Settings:
- Root Directory: `./` (repository root)
- Framework Preset: `Other`
- Build Command: bo‘sh / Override OFF
- Output Directory: bo‘sh / Override OFF
- Install Command: bo‘sh / Override OFF

So‘ng Deployments → Redeploy. Agar GitHub'da o‘zgarishlar yangi commit sifatida yuborilsa, Vercel odatda avtomatik deploy qiladi.

## Telegram botni sozlash

1. Telegram'dagi BotFather orqali bot yarating va token oling.
2. O‘zingizning akkauntingizdan bot chatiga `/start` yuboring.
3. Xabar kelishi kerak bo‘lgan shaxsiy chat yoki guruhning chat ID'sini aniqlang. Guruh uchun botni guruhga qo‘shing.
4. Vercel → Project → Settings → Environment Variables:
   - `TELEGRAM_BOT_TOKEN` = BotFather tokeni
   - `TELEGRAM_CHAT_ID` = qabul qiluvchi chat ID
5. Environment tanlovida Production belgilang (Preview'da ham ishlatmoqchi bo‘lsangiz Preview'ni ham belgilang).
6. Saqlang va **Redeploy** qiling. Environment Variables yangi deploy'dan keyin kuchga kiradi.

Tokenni hech qachon HTML, `app.js`, GitHub yoki ommaviy chatga yozmang. Token oshkor bo‘lgan bo‘lsa BotFather orqali yangilang.

## 3 ta endpoint tekshiruvi

Saytingiz domeniga quyidagi yo‘llarni qo‘shib oching:

- `/api/health` — API va bot sozlamalarining holati.
- `/api/telegram` — order endpoint mavjudligini tasdiqlaydi (GET).
- `/api/telegram` — formadan yuboriladigan buyurtma (POST).

`/api/health` javobidagi `diagnostic`:
- `ENV_MISSING`: API ishga tushgan, lekin Vercel'da token/chat ID yo‘q yoki noto‘g‘ri environment scope'da.
- `TOKEN_INVALID`: BotFather tokeni noto‘g‘ri.
- `CHAT_NOT_ACCESSIBLE`: chat ID noto‘g‘ri, botga `/start` yuborilmagan yoki bot guruhga qo‘shilmagan.
- `CONNECTED`: Telegram bot va chat tekshiruvdan o‘tgan.
- `TELEGRAM_UNREACHABLE`: server Telegram API'ga vaqtincha ulana olmadi.

Agar `/api/health` `404 NOT_FOUND` bersa, odatda `api/` papkasi Vercel project root'da emas yoki Root Directory noto‘g‘ri. ZIP'ni repository'ga ochmasdan yuklash ham noto‘g‘ri. Agar `500 FUNCTION_INVOCATION_FAILED` chiqsa, Vercel → Functions → Runtime Logs ichidagi xato matnini ko‘ring.

## Lokal test

Node.js 20 yoki undan yangisi bilan:

```bash
npm test
```

Sinovlar Telegram'ga haqiqiy xabar yubormaydi; Telegram javobi mock qilinadi. Haqiqiy xabarni tasdiqlash uchun Vercel'da maxfiy o‘zgaruvchilarni kiritib, saytdan bitta sinov arizasini yuboring.

## Xizmat ko‘rsatish qoidasi

Uydan olib ketish varianti faqat 100 kg va undan ortiq miqdorda qabul qilinadi. Bu qoida frontendda ham, server API'da ham tekshiriladi.
