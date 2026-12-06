const products = [
 {id:"bottle",name:"Plastik butilkalar (baklashka)",desc:"Suv va ichimlik plastik idishlari. Imkon qadar bo‘sh va siqilgan holda.",cat:"plastic",label:"Plastik",image:"https://images.pexels.com/photos/7767749/pexels-photo-7767749.jpeg?auto=compress&cs=tinysrgb&w=1000",credit:"Pexels · MART PRODUCTION"},
 {id:"plastic",name:"Qattiq plastik buyumlar",desc:"Plastik chelak, idish, quti va boshqa qattiq plastiklar.",cat:"plastic",label:"Plastik",image:"https://images.pexels.com/photos/7475829/pexels-photo-7475829.jpeg?auto=compress&cs=tinysrgb&w=1000",credit:"Pexels · Mikhail Nilov"},
 {id:"film",name:"Salafan va polietilen",desc:"Paketlar, o‘rama plyonkalar va boshqa polietilen materiallar.",cat:"plastic",label:"Plastik",image:"https://images.pexels.com/photos/7512749/pexels-photo-7512749.jpeg?auto=compress&cs=tinysrgb&w=1000",credit:"Pexels · SHVETS production"},
 {id:"plastic-crates",name:"Plastik yashiklar",desc:"Meva-sabzavot va tashish uchun ishlatiladigan plastik yashiklar.",cat:"plastic",label:"Plastik",image:"https://images.pexels.com/photos/6591426/pexels-photo-6591426.jpeg?auto=compress&cs=tinysrgb&w=1000",credit:"Pexels · cottonbro studio"},
 {id:"plastic-pipes",name:"Plastik quvurlar",desc:"Qayta ishlashga yaroqli plastik quvur bo‘laklari.",cat:"plastic",label:"Plastik",image:"https://images.pexels.com/photos/7475829/pexels-photo-7475829.jpeg?auto=compress&cs=tinysrgb&w=1000",credit:"Pexels · Mikhail Nilov"},
 {id:"iron",name:"Temir va qora metall",desc:"Temir bo‘laklari, listlar va boshqa qora metall buyumlar.",cat:"metal",label:"Metall",image:"https://images.pexels.com/photos/9742093/pexels-photo-9742093.jpeg?auto=compress&cs=tinysrgb&w=1000",credit:"Pexels · Tom Fisk"},
 {id:"aluminium",name:"Alyuminiy",desc:"Alyuminiy profil, idish va boshqa alyuminiy buyumlar.",cat:"metal",label:"Metall",image:"https://images.pexels.com/photos/5279334/pexels-photo-5279334.jpeg?auto=compress&cs=tinysrgb&w=1000",credit:"Pexels · Alex Tepetidis"},
 {id:"copper",name:"Mis",desc:"Mis buyumlar va toza mis bo‘laklari.",cat:"metal",label:"Metall",image:"https://images.pexels.com/photos/35812856/pexels-photo-35812856.jpeg?auto=compress&cs=tinysrgb&w=1000",credit:"Pexels · Metal cable photo"},
 {id:"brass",name:"Latun va bronza",desc:"Latun, bronza va rangli metall buyumlar.",cat:"metal",label:"Metall",image:"https://images.pexels.com/photos/5279334/pexels-photo-5279334.jpeg?auto=compress&cs=tinysrgb&w=1000",credit:"Pexels · Alex Tepetidis"},
 {id:"scrap",name:"Metallolom aralashmasi",desc:"Turli metall chiqindilari va metall bo‘laklari.",cat:"metal",label:"Metall",image:"https://images.pexels.com/photos/5279334/pexels-photo-5279334.jpeg?auto=compress&cs=tinysrgb&w=1000",credit:"Pexels · Alex Tepetidis"},
 {id:"battery",name:"Akkumulyator",desc:"Ishlatilgan avtomobil va boshqa turdagi akkumulyatorlar.",cat:"other",label:"Maxsus chiqindi",image:"https://images.pexels.com/photos/35520674/pexels-photo-35520674.jpeg?auto=compress&cs=tinysrgb&w=1000",credit:"Pexels · Julia Krasnoperova"},
 {id:"paper",name:"Qog‘oz",desc:"Gazeta, daftar, ofis qog‘ozi va boshqa qog‘ozlar.",cat:"paper",label:"Qog‘oz",image:"https://images.pexels.com/photos/12492301/pexels-photo-12492301.jpeg?auto=compress&cs=tinysrgb&w=1000",credit:"Pexels · Robert So"},
 {id:"cardboard",name:"Karton va qutilar",desc:"Qadoqlash kartoni va buklangan karton qutilar.",cat:"paper",label:"Qog‘oz",image:"https://images.pexels.com/photos/8580732/pexels-photo-8580732.jpeg?auto=compress&cs=tinysrgb&w=1000",credit:"Pexels · RDNE Stock project"},
 {id:"glass",name:"Shisha idishlar",desc:"Shisha banka va butilkalar. Singan shishani xavfsiz qadoqlang.",cat:"other",label:"Shisha",image:"https://images.pexels.com/photos/7191423/pexels-photo-7191423.jpeg?auto=compress&cs=tinysrgb&w=1000",credit:"Pexels · cottonbro studio"},
 {id:"electronics",name:"Elektron chiqindilar",desc:"Ishlamaydigan kichik elektron qurilmalar va qismlar.",cat:"other",label:"Elektronika",image:"https://images.pexels.com/photos/19037726/pexels-photo-19037726.jpeg?auto=compress&cs=tinysrgb&w=1000",credit:"Pexels · E-waste photo"},
 {id:"appliances",name:"Eski maishiy texnika",desc:"Qayta ishlashga topshiriladigan eski maishiy texnika.",cat:"other",label:"Texnika",image:"https://images.pexels.com/photos/19493018/pexels-photo-19493018.jpeg?auto=compress&cs=tinysrgb&w=1000",credit:"Pexels · Appliances"},
 {id:"cables",name:"Elektr kabellari",desc:"Eski elektr simlari va kabel qoldiqlari.",cat:"other",label:"Boshqa",image:"https://images.pexels.com/photos/35812856/pexels-photo-35812856.jpeg?auto=compress&cs=tinysrgb&w=1000",credit:"Pexels · Metal cable photo"},
 {id:"rubber",name:"Rezina buyumlar",desc:"Qayta ishlashga qabul qilinishi mumkin bo‘lgan rezina buyumlar.",cat:"other",label:"Boshqa",image:"https://images.pexels.com/photos/38448743/pexels-photo-38448743.jpeg?auto=compress&cs=tinysrgb&w=1000",credit:"Pexels · Rubber"},
 {id:"textile",name:"Mato va tekstil",desc:"Toza mato qoldiqlari va tekstil materiallari.",cat:"other",label:"Boshqa",image:"https://images.pexels.com/photos/11496283/pexels-photo-11496283.jpeg?auto=compress&cs=tinysrgb&w=1000",credit:"Pexels · Alexander Zvir"},
 {id:"other",name:"Boshqa qayta ishlanadigan buyum",desc:"Ro‘yxatda yo‘q mahsulot bo‘lsa, izohda nomini yozing.",cat:"other",label:"Boshqa",image:"https://images.pexels.com/photos/6591426/pexels-photo-6591426.jpeg?auto=compress&cs=tinysrgb&w=1000",credit:"Pexels · cottonbro studio"}
];

const regions = {
 "Andijon viloyati":["Andijon shahri","Andijon tumani","Asaka tumani","Baliqchi tumani","Bo‘ston tumani","Buloqboshi tumani","Izboskan tumani","Jalaquduq tumani","Marhamat tumani","Oltinko‘l tumani","Paxtaobod tumani","Qo‘rg‘ontepa tumani","Shahrixon tumani","Ulug‘nor tumani","Xo‘jaobod tumani","Xonobod shahri"],
 "Toshkent shahri":["Bektemir tumani","Chilonzor tumani","Mirzo Ulug‘bek tumani","Mirobod tumani","Olmazor tumani","Sergeli tumani","Shayxontohur tumani","Uchtepa tumani","Yakkasaroy tumani","Yashnobod tumani","Yunusobod tumani","Yangihayot tumani"],
 "Toshkent viloyati":["Angren shahri","Bekobod shahri","Bo‘ka tumani","Chinoz tumani","Chirchiq shahri","Ohangaron tumani","Olmaliq shahri","Oqqo‘rg‘on tumani","Parkent tumani","Piskent tumani","Qibray tumani","Quyichirchiq tumani","Toshkent tumani","Yangiyo‘l tumani","Zangiota tumani"],
 "Farg‘ona viloyati":["Farg‘ona shahri","Marg‘ilon shahri","Qo‘qon shahri","Beshariq tumani","Bog‘dod tumani","Buvayda tumani","Dang‘ara tumani","Furqat tumani","Oltiariq tumani","Quva tumani","Rishton tumani","Toshloq tumani","Uchko‘prik tumani","Yozyovon tumani"],
 "Namangan viloyati":["Namangan shahri","Chortoq tumani","Chust tumani","Kosonsoy tumani","Mingbuloq tumani","Norin tumani","Pop tumani","To‘raqo‘rg‘on tumani","Uchqo‘rg‘on tumani","Uychi tumani","Yangiqo‘rg‘on tumani"],
 "Samarqand viloyati":["Samarqand shahri","Kattaqo‘rg‘on shahri","Bulung‘ur tumani","Ishtixon tumani","Jomboy tumani","Kattaqo‘rg‘on tumani","Narpay tumani","Nurobod tumani","Oqdaryo tumani","Paxtachi tumani","Payariq tumani","Pastdarg‘om tumani","Toyloq tumani","Urgut tumani"],
 "Buxoro viloyati":["Buxoro shahri","Kogon shahri","G‘ijduvon tumani","Jondor tumani","Kogon tumani","Olot tumani","Peshku tumani","Qorako‘l tumani","Qorovulbozor tumani","Romitan tumani","Shofirkon tumani","Vobkent tumani"],
 "Qashqadaryo viloyati":["Qarshi shahri","Shahrisabz shahri","Chiroqchi tumani","Dehqonobod tumani","G‘uzor tumani","Kasbi tumani","Kitob tumani","Koson tumani","Mirishkor tumani","Muborak tumani","Nishon tumani","Qamashi tumani","Yakkabog‘ tumani"],
 "Surxondaryo viloyati":["Termiz shahri","Angor tumani","Boysun tumani","Denov tumani","Jarqo‘rg‘on tumani","Muzrabot tumani","Oltinsoy tumani","Qiziriq tumani","Qumqo‘rg‘on tumani","Sariosiyo tumani","Sherobod tumani","Sho‘rchi tumani","Uzun tumani"],
 "Jizzax viloyati":["Jizzax shahri","Arnasoy tumani","Baxmal tumani","Do‘stlik tumani","Forish tumani","G‘allaorol tumani","Mirzacho‘l tumani","Paxtakor tumani","Yangiobod tumani","Zafarobod tumani","Zarbdor tumani"],
 "Sirdaryo viloyati":["Guliston shahri","Shirin shahri","Yangiyer shahri","Boyovut tumani","Guliston tumani","Mirzaobod tumani","Oqoltin tumani","Sayxunobod tumani","Sardoba tumani","Sirdaryo tumani","Xovos tumani"],
 "Navoiy viloyati":["Navoiy shahri","Zarafshon shahri","Karmana tumani","Konimex tumani","Navbahor tumani","Nurota tumani","Qiziltepa tumani","Tomdi tumani","Uchquduq tumani","Xatirchi tumani"],
 "Xorazm viloyati":["Urganch shahri","Xiva shahri","Bog‘ot tumani","Gurlan tumani","Hazorasp tumani","Xonqa tumani","Qo‘shko‘pir tumani","Shovot tumani","Tuproqqal’a tumani","Urganch tumani","Yangiariq tumani","Yangibozor tumani"],
 "Qoraqalpog‘iston Respublikasi":["Nukus shahri","Amudaryo tumani","Beruniy tumani","Chimboy tumani","Ellikqal’a tumani","Kegeyli tumani","Mo‘ynoq tumani","Qanliko‘l tumani","Qo‘ng‘irot tumani","Qorao‘zak tumani","Shumanay tumani","Taxtako‘pir tumani","To‘rtko‘l tumani","Xo‘jayli tumani"]
};

const grid=document.getElementById("productGrid");
const searchInput=document.getElementById("searchInput");
let currentFilter="all";
function renderProducts(){
 const q=searchInput.value.trim().toLocaleLowerCase("uz");
 const filtered=products.filter(p=>(currentFilter==="all"||p.cat===currentFilter)&&(p.name+" "+p.desc+" "+p.label).toLocaleLowerCase("uz").includes(q));
 grid.innerHTML=filtered.map(p=>`<article class="product-card glass"><div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.closest('.product-image').classList.add('image-fallback');this.remove()"><span class="image-index">ASRA / MATERIAL</span><span class="image-fallback-icon">♻</span></div><div class="product-info"><span class="product-category">${p.label}</span><h3>${p.name}</h3><p>${p.desc}</p><button class="have-btn" data-product="${p.id}">Menda bor <span>↗</span></button></div></article>`).join("");
 document.getElementById("emptyState").hidden=filtered.length!==0;
}
renderProducts();
searchInput.addEventListener("input",renderProducts);
document.getElementById("filters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;currentFilter=b.dataset.filter;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderProducts();});

// Desktop navigation uses a frosted glass capsule that glides beneath the selected item.
const nav=document.getElementById("desktopNav"),glider=document.getElementById("navGlider");
function moveGlider(link){if(!nav||!glider||!link)return;const n=nav.getBoundingClientRect(),r=link.getBoundingClientRect();glider.style.width=r.width+"px";glider.style.transform=`translateX(${r.left-n.left}px)`;}
const navLinks=[...document.querySelectorAll(".desktop-nav a")];
navLinks.forEach(a=>a.addEventListener("click",()=>{navLinks.forEach(x=>x.classList.toggle("active",x===a));moveGlider(a);}));
window.addEventListener("resize",()=>moveGlider(document.querySelector(".desktop-nav a.active")));
requestAnimationFrame(()=>moveGlider(document.querySelector(".desktop-nav a.active")));

// Mobile drawer and bottom dock.
const menuToggle=document.getElementById("menuToggle"),drawer=document.getElementById("mobileDrawer");
menuToggle.addEventListener("click",()=>{const open=drawer.classList.toggle("open");menuToggle.classList.toggle("open",open);menuToggle.setAttribute("aria-expanded",String(open));});
drawer.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{drawer.classList.remove("open");menuToggle.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");}));
const mobileLinks=[...document.querySelectorAll(".mobile-nav a")],mobileGlider=document.getElementById("mobileGlider");
function moveMobile(link){if(!link||!mobileGlider)return;const parent=link.parentElement.getBoundingClientRect(),rect=link.getBoundingClientRect();mobileGlider.style.width=rect.width+"px";mobileGlider.style.transform=`translateX(${rect.left-parent.left}px)`;}
const mobileTargets=["home","materials","how","contact"].map(id=>document.getElementById(id));
if("IntersectionObserver" in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){const href="#"+entry.target.id;mobileLinks.forEach(a=>a.classList.toggle("active",a.getAttribute("href")===href));moveMobile(document.querySelector(".mobile-nav a.active"));const desktop=navLinks.find(a=>a.getAttribute("href")===href);if(desktop){navLinks.forEach(a=>a.classList.toggle("active",a===desktop));moveGlider(desktop);}}}),{rootMargin:"-30% 0px -60% 0px"});mobileTargets.forEach(s=>s&&observer.observe(s));}
window.addEventListener("resize",()=>moveMobile(document.querySelector(".mobile-nav a.active")));
requestAnimationFrame(()=>moveMobile(document.querySelector(".mobile-nav a.active")));

const modal=document.getElementById("modalBackdrop"),form=document.getElementById("requestForm"),statusEl=document.getElementById("formStatus"),regionSelect=document.getElementById("regionSelect"),districtSelect=document.getElementById("districtSelect");
Object.keys(regions).forEach(r=>regionSelect.add(new Option(r,r)));
function openRequest(product){document.getElementById("productField").value=product.name;document.getElementById("modalProductName").textContent=product.name;modal.hidden=false;document.body.classList.add("modal-open");statusEl.textContent="";statusEl.className="form-status";setTimeout(()=>form.elements.firstName.focus(),100);}
grid.addEventListener("click",e=>{const b=e.target.closest("[data-product]");if(!b)return;const p=products.find(x=>x.id===b.dataset.product);if(p)openRequest(p);});
function closeModal(){modal.hidden=true;document.body.classList.remove("modal-open");}
document.getElementById("closeModal").addEventListener("click",closeModal);modal.addEventListener("click",e=>{if(e.target===modal)closeModal();});document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!modal.hidden)closeModal();if(e.key==="/"&&document.activeElement.tagName!=="INPUT"&&document.activeElement.tagName!=="TEXTAREA"){e.preventDefault();searchInput.focus();}});
regionSelect.addEventListener("change",()=>{districtSelect.innerHTML='<option value="">Tumanni tanlang</option>';const list=regions[regionSelect.value]||[];list.forEach(d=>districtSelect.add(new Option(d,d)));districtSelect.disabled=!list.length;});
const amountInput=document.getElementById("amountInput"),pickupRadio=document.getElementById("pickupRadio"),pickupHint=document.getElementById("pickupHint");
amountInput.addEventListener("input",()=>{const eligible=Number(amountInput.value)>=100;pickupRadio.disabled=!eligible;if(!eligible&&pickupRadio.checked)form.elements.delivery.value="O‘zim olib boraman";pickupHint.textContent=eligible?"100 kg va undan ortiq: uydan olib ketish variantini tanlashingiz mumkin.":"100 kg dan kam bo‘lsa, “O‘zim olib boraman”ni tanlang.";});
form.addEventListener("submit",async e=>{e.preventDefault();const data=Object.fromEntries(new FormData(form).entries());const btn=document.getElementById("submitBtn");btn.disabled=true;btn.textContent="Yuborilmoqda...";statusEl.textContent="";try{const response=await fetch("/api/telegram",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});const result=await response.json().catch(()=>({}));if(!response.ok){const detail=result.error||`Server xatosi (${response.status}).`;throw new Error(`${detail}${result.code?` [${result.code}]`:""}`);}statusEl.textContent="Arizangiz qabul qilindi! Tez orada siz bilan bog‘lanamiz.";statusEl.className="form-status success";form.reset();districtSelect.innerHTML='<option value="">Avval viloyatni tanlang</option>';districtSelect.disabled=true;setTimeout(closeModal,2300);}catch(err){statusEl.textContent=err.message.includes("Failed to fetch")?"Serverga ulanib bo‘lmadi. Vercel Deployment va /api/health manzilini tekshiring.":err.message;statusEl.className="form-status error";}finally{btn.disabled=false;btn.innerHTML='Arizani yuborish <span>↗</span>';}});
document.getElementById("year").textContent=new Date().getFullYear();
// Intro: logo appears first, the ASRA wordmark follows, then the website fades in. No spinning.
window.addEventListener("load",()=>{setTimeout(()=>document.getElementById("intro").classList.add("intro-done"),2600);});


// Show a truthful system status from the deployed Vercel API.
const systemState = document.getElementById("systemState");
if (systemState) {
  fetch("/api/health", { cache: "no-store", headers: { "Accept": "application/json" } })
    .then(async (response) => {
      if (!response.ok) throw new Error(`API HTTP ${response.status}`);
      return response.json();
    })
    .then((health) => {
      if (health.api !== "online" || health.ok !== true) throw new Error("ASRA API function javobi noto‘g‘ri");
      if (!health.telegramConfigured) {
        systemState.innerHTML = '<i class="state-warn"></i> API ishlayapti · Bot sozlanmagan';
        systemState.title = "API faol. Vercel Environment Variables ichiga TELEGRAM_BOT_TOKEN va TELEGRAM_CHAT_ID kiriting, so‘ng Redeploy qiling.";
      } else if (health.telegramTokenValid === false) {
        systemState.innerHTML = '<i class="state-warn"></i> Bot tokenini tekshiring';
        systemState.title = "TELEGRAM_BOT_TOKEN noto‘g‘ri yoki bekor qilingan.";
      } else if (health.telegramChatValid === false) {
        systemState.innerHTML = '<i class="state-warn"></i> Bot chat topilmadi';
        systemState.title = "TELEGRAM_CHAT_ID ni tekshiring. Shaxsiy chatda botga avval /start yuboring.";
      } else if (health.telegramChatValid === true) {
        systemState.innerHTML = '<i></i> Telegram bot ulangan';
        systemState.title = "Bot tokeni va xabar boradigan chat tekshirildi.";
      } else {
        systemState.innerHTML = '<i class="state-warn"></i> Telegram tekshiruvi vaqtincha yo‘q';
        systemState.title = "Telegram API bilan aloqa bo‘lmadi. Keyinroq tekshiring.";
      }
    })
    .catch(() => {
      systemState.innerHTML = '<i class="state-warn"></i> API javob bermayapti';
      systemState.title = " /api/health javobi olinmadi. Browser manziliga /api/health qo‘shib oching va Vercel Runtime Logs tekshiring.";
    });
}
