# ASRA — qayta ishlash mahsulotlarini topshirish sayti

## Loyihani ishga tushirish
- Fayllarni Vercel'ga yuklang (GitHub orqali import qilish eng qulay).
- Root directory loyiha papkasi bo‘lsin.
- `api/telegram.js` Vercel serverless API endpointidir.
- `index.html`, `styles.css`, `app.js`, `assets/` saytning frontend qismi.

## Telegram botni ulash (Vercel)
1. Telegram'da `@BotFather` ni oching va `/newbot` yuboring.
2. Bot nomi va username tanlang. BotFather bergan tokenni xavfsiz joyda saqlang.
3. O‘zingiz yaratgan botga `/start` yuboring.
4. Botga xabar yuboriladigan chat ID ni aniqlang. Shaxsiy chat uchun bot bilan chatni boshlaganingizdan keyin Telegram Bot API `getUpdates` javobidagi `message.chat.id` qiymatini ishlatishingiz mumkin. Guruhga yuborish uchun botni guruhga qo‘shib, guruh chat ID sini oling.
5. Vercel loyihasi → Settings → Environment Variables bo‘limida quyidagilarni kiriting:
   - `TELEGRAM_BOT_TOKEN` = BotFather bergan token
   - `TELEGRAM_CHAT_ID` = xabar borishi kerak bo‘lgan chat ID
6. Production, Preview va Development muhitlaridan keraklilarini belgilang, saqlang va loyihani Redeploy qiling.
7. Saytda sinov arizasi yuboring. Xabar tanlangan Telegram chatga kelishi kerak.

**Muhim:** bot tokenini `app.js` yoki HTML ichiga yozmang. Token faqat Vercel Environment Variables ichida turishi kerak.

## Sayt manzili va hudud
Saytda korxona hududi Andijon viloyati, Baliqchi tumani deb ko‘rsatilgan. Aloqa raqami: +998 99 117 92 92.

## 100 kg qoidasi
Frontend 100 kg dan kam bo‘lsa “Uydan olib ketish” tanlovini o‘chiradi. API ham bu qoidani server tomonda tekshiradi. 100 kg va undan ortiq bo‘lsa mijoz uydan olib ketishni tanlashi mumkin.

## Eslatma
- Telegram xabari yuborilishi uchun sayt Vercel'da serverless API bilan joylashtirilgan bo‘lishi va environment variable'lar sozlangan bo‘lishi kerak.
- Viloyat/tuman ro‘yxati boshlang‘ich ro‘yxat sifatida berilgan; ishga tushirishdan oldin korxona xizmat ko‘rsatadigan hududlar va tumanlar ro‘yxatini tekshirib, yangilang.
- Mahsulotlar ro‘yxati `app.js` ichidagi `products` massivida. Mahsulot nomi, tavsifi, belgisi va kategoriyasini shu yerdan o‘zgartirish mumkin.
- Hozircha saytda narx ko‘rsatilmaydi: narxlar material sifati va bozor kelishuviga qarab operator tomonidan belgilanadi.


## Dizayn yangilanishi
- ASRA belgisi foydalanuvchi yuborgan logotipdan ajratildi; intro animatsiyasida logotip aylanmaydi. Avval belgi, keyin `asra.` yozuvi, so‘ng sayt ochiladi.
- Desktop menyu va mobil pastki menyuda shaffof glass indicator faol bo‘limga silliq suriladi.
- Mahsulot kartalarida haqiqiy suratlar ishlatiladi. Suratlar internet orqali yuklanadi; tarmoq bo‘lmasa kartada ASRA belgisi fallback sifatida ko‘rinadi.
- Pexels suratlari Pexels bepul foydalanish litsenziyasidagi materiallardan; qolgan surat manbalari `app.js` ichidagi `image` va `credit` maydonlarida qayd etilgan. Korxona saytini ommaga joylashdan oldin har bir surat manbasi litsenziyasini tekshirib chiqing.
