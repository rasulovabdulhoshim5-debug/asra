# ASRA — Vercel + Telegram bot (1.3.0)

Bu loyiha HTML/CSS/JavaScript frontend va Vercel Node.js Functions backendidan iborat.

## 1. ZIP'ni to‘g‘ri joylashtirish

1. ZIP'ni oching. Ichidagi fayllar bitta loyiha papkasida ko‘rinishi kerak: `index.html`, `styles.css`, `app.js`, `package.json`, `vercel.json`, `assets/` va `api/`.
2. Butun ichki tarkibni GitHub repository'ning **eng yuqori (root)** qismiga yuklang. `index.html` boshqa ichki papka ichida qolib ketmasin.
3. Vercel'da shu repository'ni import qiling.
4. Project Settings → Build and Development Settings:
   - Framework Preset: **Other**
   - Root Directory: **./**
   - Build Command: **Override o‘chiq / bo‘sh**
   - Output Directory: **Override o‘chiq / bo‘sh**
   - Install Command: **Override o‘chiq / bo‘sh**
5. Deploy qiling. `api/` ichidagi JavaScript fayllar Vercel Function sifatida aniqlanadi.

**Logotip:** ASRA belgisi HTML ichiga ham o‘rnatilgan (inline WebP data URI). Shuning uchun logotip ko‘rinishi endi `/assets/` papkasi yo‘li yoki alohida logo fayli yuklanishiga bog‘liq emas. Favicon ham inline. `assets/asra-mark.png` va `assets/asra-mark.webp` zaxira fayl sifatida saqlangan.

## 2. Telegram botni ulash

1. Telegram'da BotFather orqali bot yarating va token oling.
2. O‘zingizning Telegram akkauntingizdan yangi botga `/start` yuboring. Bot foydalanuvchi bilan birinchi bo‘lib shaxsiy chatni boshlay olmaydi.
3. O‘zingizga yoki guruhingizga yuboriladigan xabar uchun chat ID kerak. Oson aniqlash uchun loyiha ichidagi `tools/get-chat-id.mjs` skriptidan foydalaning. Kompyuteringizda Node.js bo‘lsa, loyiha papkasida terminal ochib `node tools/get-chat-id.mjs` buyrug‘ini kiriting. Tokenni faqat o‘z terminalingizga kiriting; skript uni saqlamaydi va ekranga qayta chiqarmaydi. Avval botga `/start` yuborgan bo‘ling. Guruh bo‘lsa botni guruhga qo‘shib, guruhga xabar yuboring.
4. Vercel → Project → Settings → Environment Variables bo‘limida quyidagilarni kiriting:
   - `TELEGRAM_BOT_TOKEN` — BotFather tokeni (**Secret** turida saqlang)
   - `TELEGRAM_CHAT_ID` — xabar boradigan chat ID (**Config** bo‘lishi mumkin)
5. Environment scope sifatida Production'ni tanlang (Preview'da ham sinamoqchi bo‘lsangiz Preview'ni ham belgilang).
6. Saqlagach, Deployments → eng oxirgi deployment → Redeploy qiling. Environment Variables o‘zgarganda qayta deploy kerak.
7. Brauzerda `https://SIZNING-DOMENINGIZ.vercel.app/api/health` manzilini oching.

Tekshiruv natijasi:
- `telegramConfigured: false` — token yoki chat ID kiritilmagan.
- `telegramTokenValid: false` — bot token noto‘g‘ri.
- `telegramChatValid: false` — Chat ID xato, yoki bot shu chatni ko‘ra olmayapti. Shaxsiy chatda botga `/start` yuboring; guruhda bot a’zo va yozish huquqiga ega ekanini tekshiring.
- `diagnostic: "CONNECTED"` va `telegramChatValid: true` — token ham, xabar boradigan chat ham tekshiruvdan o‘tgan.

Saytdan sinov arizasi yuboring. Mijoz ma’lumotlari Vercel API orqali Telegram'dagi ko‘rsatilgan chatga boradi. Bot tokeni frontendga chiqarilmaydi.

## 3. Muhim xavfsizlik

- Bot tokenini hech qachon `index.html`, `app.js`, GitHub yoki shu chatga yozmang. Faqat Vercel Environment Variables ichida saqlang. Chat ID skripti ham tokenni faylga yozmaydi.
- Agar token ommaga ko‘rinib qolgan bo‘lsa, BotFather orqali yangisini oling va Vercel'dagi qiymatni yangilang.
- API miqdor va majburiy maydonlarni server tomonida qayta tekshiradi. 100 kg dan kam bo‘lsa, “Uydan olib ketish” arizasi qabul qilinmaydi.

## 4. Muhim URL'lar

- Sayt: `https://SIZNING-DOMENINGIZ.vercel.app/`
- Telegram sozlamasi/ulanish tekshiruvi: `https://SIZNING-DOMENINGIZ.vercel.app/api/health`
- Ariza endpointi: `POST https://SIZNING-DOMENINGIZ.vercel.app/api/telegram`

## 5. ASRA ma’lumotlari

- Hudud: Andijon viloyati, Baliqchi tumani
- Telefon: +998 99 117 92 92
- Mahsulotlar ro‘yxati `app.js` ichida joylashgan.
