
const DATA = "data/";
async function getJSON(file){ const r = await fetch(DATA + file); if(!r.ok) throw new Error(file); return r.json(); }
const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
function text(sel,val){ $$(sel).forEach(e=>{ if(val) e.textContent = val; });}
function href(sel,val){ $$(sel).forEach(e=>{ if(val) e.href = val; });}
function card(item){return `<article class="card reveal"><div class="icon"><i class="${item.icon}"></i></div><h3>${item.title}</h3><p>${item.text}</p></article>`}
async function common(){
 const site = await getJSON("site.json");
 text("[data-brand]",site.brandName); text("[data-logo]",site.logoText); text("[data-email]",site.email); text("[data-sales-email]",site.salesEmail); text("[data-phone]",site.phone); text("[data-address]",site.address);
 href("[data-linkedin]",site.linkedin); href("[data-mail]",`mailto:${site.email}`); href("[data-phone-link]",`tel:${(site.phone||"").replaceAll(" ","")}`); href("[data-whatsapp]",`https://wa.me/${(site.whatsapp||"").replace(/\D/g,"")}`);
 const map = $("[data-map]"); if(map) map.src = `https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`;
 return site;
}
function reveal(){
 const ob = new IntersectionObserver(es=>es.forEach(e=>{
   if(e.isIntersecting){
     e.target.classList.add("show");
     e.target.querySelectorAll(".bar span").forEach(b=>b.style.width=b.dataset.value || "80%");
   }
 }),{threshold:.13});
 $$(".reveal,.reveal-left,.reveal-right").forEach(e=>ob.observe(e));
}
document.addEventListener("mousemove", e=>{
 const cards = document.querySelectorAll(".card");
 cards.forEach(card=>{
   const r = card.getBoundingClientRect();
   const x = e.clientX - r.left, y = e.clientY - r.top;
   if(x>=0 && y>=0 && x<=r.width && y<=r.height){
     card.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(244,162,97,.09), white 34%)`;
   } else card.style.background = "white";
 });
});
document.addEventListener("DOMContentLoaded", async()=>{
 await common();
 const content = await getJSON("content.json");
 const menu = $(".menu"), links = $(".links"); if(menu) menu.onclick=()=>links.classList.toggle("open");
 const page = document.body.dataset.page;
 if(page==="home"){
  const h = content.home;
  text("[data-hero-eyebrow]",h.heroEyebrow); text("[data-hero-title]",h.heroTitle); text("[data-hero-subtitle]",h.heroSubtitle); text("[data-primary-cta]",h.primaryCta); text("[data-secondary-cta]",h.secondaryCta);
  const stats = $("[data-stats]"); if(stats) stats.innerHTML = h.stats.map(s=>`<div class="stat reveal"><strong>${s.number}</strong><span>${s.label}</span></div>`).join("");
  const caps = $("[data-capabilities]"); if(caps) caps.innerHTML = h.capabilities.map(card).join("");
  const inds = $("[data-industries]"); if(inds) inds.innerHTML = h.industries.map(x=>`<span class="pill reveal">${x}</span>`).join("");
  const metrics = $("[data-metrics]"); if(metrics) metrics.innerHTML = h.visualMetrics.map(m=>`<div class="metric"><div class="metric-top"><span>${m.label}</span><span>${m.value}</span></div><div class="bar"><span data-value="${m.value}"></span></div></div>`).join("");
 }
 if(page==="about"){
  const a=content.about; text("[data-about-title]",a.title); text("[data-about-intro]",a.intro); text("[data-vision]",a.vision); text("[data-mission]",a.mission);
  const t=$("[data-timeline]"); if(t) t.innerHTML=a.timeline.map(x=>`<div class="step reveal"><div class="step-num">${x.year}</div><div><h3>${x.title}</h3><p>${x.text}</p></div></div>`).join("");
 }
 if(page==="services"){
  const s=content.services; text("[data-services-title]",s.title); const wrap=$("[data-services]"); if(wrap) wrap.innerHTML=s.items.map(card).join("");
 }
 if(page==="partners"){
  const p=content.partners; text("[data-partners-title]",p.title); text("[data-partners-intro]",p.intro); const wrap=$("[data-partners]"); if(wrap) wrap.innerHTML=p.cards.map(x=>`<article class="card reveal"><div class="icon"><i class="fa-solid fa-location-dot"></i></div><h3>${x.region}</h3><p>${x.focus}</p></article>`).join("");
 }
 if(page==="contact"){ const c=content.contact; text("[data-contact-title]",c.title); text("[data-contact-subtitle]",c.subtitle); }
 reveal();
});
