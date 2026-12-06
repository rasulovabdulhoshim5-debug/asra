# ASRA — Vercel API + Telegram (1.4.0)

Ushbu loyiha oddiy HTML/CSS/JS frontend va Vercel Node.js Functions backendidan iborat. API kodlari Vercel'ning zamonaviy Web Request/Response handler usulida yozilgan.

## 1. GitHub'ga to‘g‘ri joylash

ZIP'ni oching. ZIP ichidagi elementlarni GitHub repository'ning eng yuqori (root) qismiga joylang. GitHub'da quyidagi fayl/papkalar aynan bir joyda ko‘rinishi kerak:

```
index.html
app.js
styles.css
package.json
vercel.json
api/
  health.js
  telegram.js
assets/
  asra-logo.webp
  asra-mark.png
  asra-mark.webp
```

**Muhim:** `api/` papkasini `public/`, `dist/` yoki ichma-ich `asra/` papkaga joylamang. `index.html` bilan `api/` bir xil root darajada bo‘lishi kerak. ZIP faylning o‘zini GitHub'ga yuklash yetarli emas — ZIP'ni ochib, ichidagi fayllarni joylang.

## 2. Vercel project sozlamalari

Vercel → Project → Settings → General / Build & Development Settings:

- Root Directory: `./`
- Framework Preset: `Other`
- Build Command: bo‘sh / Override o‘chiq
- Output Directory: bo‘sh / Override o‘chiq
- Install Command: bo‘sh / Override o‘chiq

`vercel.json` API fayllari uchun `api/*.js` funksiyalarini e’lon qiladi. `api/` papkasi Vercel project root'ida turishi shart.

## 3. Telegram botni ulash

1. Telegram'da BotFather orqali bot yarating va token oling.
2. O‘zingizning Telegram akkauntingizdan yangi botga `/start` yuboring. Bot siz bilan shaxsiy chatni o‘zi boshlay olmaydi.
3. Xabar boradigan Telegram chat ID'ni oling. Guruhga yuborilsa, botni guruhga qo‘shib, guruhga xabar yozing va guruh chat ID'sidan foydalaning.
4. Vercel → Project → Settings → Environment Variables ichiga quyidagilarni kiriting:
   - `TELEGRAM_BOT_TOKEN` — BotFather bergan token. Secret sifatida saqlang.
   - `TELEGRAM_CHAT_ID` — xabar boradigan shaxsiy chat yoki guruh ID'si.
5. Environment scope'da Production'ni belgilang. Preview'da ham sinamoqchi bo‘lsangiz, Preview'ni ham belgilang.
6. Saqlagach Deployments → oxirgi deployment → Redeploy qiling. Environment Variables yangi deployment'da qo‘llanadi.

Bot tokenini HTML, `app.js`, GitHub yoki ochiq joyga yozmang. Faqat Vercel Environment Variables'da saqlang. Token oshkor bo‘lgan bo‘lsa, BotFather orqali yangilang.

## 4. API holatini tekshirish

Sayt domeningizga quyidagi manzilni qo‘shib oching:

`https://SIZNING-DOMENINGIZ.vercel.app/api/health`

Kutiladigan natijalar:

- `"api":"online"` — Vercel API funksiyasi ishlayapti.
- `"diagnostic":"ENV_MISSING"` — API ishlayapti, ammo token yoki chat ID kiritilmagan. `missing` maydoni qaysi biri yo‘qligini ko‘rsatadi.
- `"diagnostic":"TOKEN_INVALID"` — token noto‘g‘ri yoki bekor qilingan.
- `"diagnostic":"CHAT_NOT_ACCESSIBLE"` — chat ID noto‘g‘ri yoki bot chatga kira olmayapti. Shaxsiy chatda botga `/start` yuboring.
- `"diagnostic":"CONNECTED"` — API, bot tokeni va chat ID tekshiruvdan o‘tgan.

Agar `/api/health` sahifasi Vercel'ning `404 NOT_FOUND` xatosini bersa, ko‘pincha repository root, Root Directory yoki `api/` papkasining joylashuvi noto‘g‘ri. Agar `500 FUNCTION_INVOCATION_FAILED` bo‘lsa, Vercel → Functions/Runtime Logs ichidagi xato tafsilotini ko‘ring.

## 5. Buyurtmalar

Mijoz formani yuborganda frontend `POST /api/telegram` so‘rovini jo‘natadi. API barcha majburiy maydonlarni qayta tekshiradi va xabarni `TELEGRAM_CHAT_ID` ga yuboradi. 100 kg dan kam miqdorda “Uydan olib ketish” varianti rad etiladi.

## 6. Tezkor tekshiruv manzillari

- Sayt: `https://SIZNING-DOMENINGIZ.vercel.app/`
- API holati: `https://SIZNING-DOMENINGIZ.vercel.app/api/health`
- Ariza yuborish endpointi: `POST https://SIZNING-DOMENINGIZ.vercel.app/api/telegram`

ASRA hududi: Andijon viloyati, Baliqchi tumani. Aloqa: +998 99 117 92 92.
