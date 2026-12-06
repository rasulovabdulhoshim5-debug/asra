# ASRA — Vercel uchun tayyor loyiha

Bu loyiha oddiy HTML/CSS/JavaScript sayt va Vercel Node.js Functions asosida ishlaydi.

## Vercel'ga to‘g‘ri joylashtirish

1. ZIP arxivni kompyuterga yuklab oling va **ichidagi fayllarni** bitta papkaga chiqaring. ZIP'ni ichma-ich papka holida joylashtirmang.
2. Papkadagi `index.html`, `styles.css`, `app.js`, `package.json`, `vercel.json`, `assets/` va `api/` bir darajada ko‘rinib turishi kerak.
3. Shu papkani GitHub repository'ga yuklang.
4. Vercel'da **Add New → Project** ni tanlab, shu repository'ni import qiling.
5. Project Settings / Build and Development Settings:
   - Framework Preset: **Other**
   - Root Directory: **./** (fayllar turgan papka)
   - Build Command: **bo‘sh / Override o‘chiq**
   - Output Directory: **bo‘sh / Override o‘chiq**
   - Install Command: **bo‘sh / Override o‘chiq**
6. Deploy bosing. Vercel `api/` ichidagi JS fayllarni Node.js Functions sifatida avtomatik aniqlaydi.

## Telegram botni sozlash

1. Telegram'da BotFather orqali bot yarating va token oling.
2. O‘zingizning Telegram akkauntingizdan botga `/start` yuboring.
3. Xabar keladigan chat ID ni aniqlang. Guruhga yuborilsa, botni guruhga qo‘shib, guruh chat ID sidan foydalaning.
4. Vercel → Project → Settings → Environment Variables bo‘limiga quyidagilarni kiriting:
   - `TELEGRAM_BOT_TOKEN` — BotFather bergan maxfiy token
   - `TELEGRAM_CHAT_ID` — xabar yuboriladigan shaxsiy yoki guruh chat ID si
5. Har ikkisini **Production** muhitiga belgilang (Preview'da sinamoqchi bo‘lsangiz Preview'ni ham belgilang).
6. Saqlagandan so‘ng Deployments bo‘limidan **Redeploy** qiling. Faqat environment variable kiritishning o‘zi eski deployment'ni yangilamaydi.
7. Sayt ochilgach, `https://SIZNING-DOMENINGIZ.vercel.app/api/health` manzilini oching. `"telegramConfigured": true` bo‘lsa, ikkala qiymat ham o‘qilmoqda. Tokenning o‘zi hech qayerda ko‘rsatilmaydi.
8. Saytdan sinov arizasi yuboring. Xabar sozlangan Telegram chatga tushishi kerak.

**Xavfsizlik:** bot tokenini `index.html`, `app.js` yoki boshqa ommaviy frontend fayllarga yozmang. Faqat Vercel Environment Variables'da saqlang.

## 1.2.0 — yangi moslashuvchan dizayn

- Mobil, kichik telefon, planshet, noutbuk va katta ekranlar uchun alohida CSS joylashuvlar yangilandi.
- 320 px dan boshlab gorizontal sahifa siljishi yo‘qligi tekshirildi.
- Telefonlarda mahsulot kartalari bir yoki ikki ustunga avtomatik o‘tadi; kichik ekranlarda ixcham gorizontal kartaga aylanadi.
- Pastki shaffof navigatsiya, yuqoridan ochiladigan mobil menyu va to‘liq ekranli ariza oynasi yaxshilandi.
- Forma maydonlari telefonlarda kattaroq qilindi; iPhone/Android ekranida kiritish paytidagi avtomatik yaqinlashtirishni kamaytirish uchun 16 px shrift qo‘yildi.
- Vercel API, Telegram endpointlari, mahsulotlar ro‘yxati va ariza yuborish mantiqi saqlab qolindi.

Lokal brauzer sinovi: 320, 360, 390, 430, 768, 780, 781, 820, 1024 va 1440 px kengliklarda sahifa eni tekshirildi. 390 px ekranda mobil menyu va mahsulot ariza oynasi bosib ko‘rildi.

## Nimalar tuzatildi

- Oldingi `vercel.json` dagi `runtime: "nodejs20.x"` noto‘g‘ri runtime override olib tashlandi. Vercel Node.js uchun `api/` ichidagi funksiyani o‘zi aniqlaydi.
- `package.json` qo‘shildi va `type: module` belgilandi; shu sabab `export default` ishlatilgan API fayllari ES module sifatida yuklanadi.
- `/api/health` diagnostika endpointi qo‘shildi.
- `/api/telegram` so‘rov tekshiruvlari, miqdor qoidasi, xabar matnini HTML'dan himoyalash va tarmoq xatolarini boshqarish yaxshilandi.
- Sayt sarlavhasidagi tizim holati API javobiga qarab ko‘rsatiladi.

## Lokal tekshiruv

Frontendni lokal ko‘rish uchun papkada terminal ochib `npx serve .` ishlatish mumkin. Telegram API esa Vercel'da ishlaydi; oddiy Live Server API funksiyalarini ishga tushirmaydi. Lokal API sinovi uchun Vercel CLI muhitidan foydalanish kerak.

## Aloqa va xizmat ko‘rsatish hududi

ASRA · Andijon viloyati, Baliqchi tumani · +998 99 117 92 92.

Viloyat/tuman ro‘yxati frontendda berilgan boshlang‘ich ro‘yxatdir; amalda xizmat ko‘rsatiladigan hududni o‘zingizga moslab tekshiring.
