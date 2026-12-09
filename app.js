// Otoori store — data, router, pages, cart
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const egp = n => "EGP " + Math.round(n).toLocaleString("en-US");
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };

const ING = {
  rose: `<svg viewBox="0 0 100 100"><defs><radialGradient id="ir"><stop offset="0" stop-color="#F7C9D0"/><stop offset="1" stop-color="#C15F72"/></radialGradient></defs><path d="M50 92 C10 70 6 30 30 14 C40 8 48 14 50 22 C52 14 60 8 70 14 C94 30 90 70 50 92Z" fill="url(#ir)"/><path d="M50 24 C46 50 48 70 50 90" stroke="#fff" stroke-opacity=".4" fill="none"/></svg>`,
  jasmine: `<svg viewBox="0 0 100 100">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="50" cy="26" rx="13" ry="24" fill="#FFFDF5" stroke="#EADFC5" transform="rotate(${a} 50 50)"/>`).join("")}<circle cx="50" cy="50" r="9" fill="#F1C24E"/></svg>`,
  musk: `<svg viewBox="0 0 100 100"><defs><radialGradient id="im"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#E9E1D3"/></radialGradient></defs><circle cx="38" cy="58" r="24" fill="url(#im)"/><circle cx="62" cy="50" r="28" fill="url(#im)"/><circle cx="50" cy="36" r="20" fill="url(#im)"/></svg>`,
  oud: `<svg viewBox="0 0 100 100"><defs><linearGradient id="io" x1="0" x2="1"><stop offset="0" stop-color="#3A1F0E"/><stop offset=".5" stop-color="#6E3E1B"/><stop offset="1" stop-color="#2A160A"/></linearGradient></defs><path d="M10 40 L60 14 L92 34 L80 70 L30 88 L8 66Z" fill="url(#io)"/><path d="M18 50 Q50 40 84 44 M16 62 Q48 54 80 58 M24 74 Q50 66 74 68" stroke="#A8693A" stroke-opacity=".5" fill="none"/></svg>`,
  amber: `<svg viewBox="0 0 100 100"><defs><linearGradient id="ia" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE3A0"/><stop offset=".5" stop-color="#E39A2D"/><stop offset="1" stop-color="#8E4B10"/></linearGradient></defs><path d="M30 10 L72 14 L92 48 L70 88 L28 90 L8 52Z" fill="url(#ia)" opacity=".95"/><path d="M30 10 L50 48 L72 14 M50 48 L92 48 M50 48 L70 88 M50 48 L28 90 M50 48 L8 52" stroke="#fff" stroke-opacity=".35" fill="none"/></svg>`,
  wood: `<svg viewBox="0 0 100 100"><rect x="14" y="40" width="80" height="20" rx="10" fill="#B0814F" transform="rotate(-24 50 50)"/><rect x="8" y="56" width="74" height="16" rx="8" fill="#8A5E35" transform="rotate(-10 50 50)"/><path d="M22 48 L84 22 M18 64 L78 54" stroke="#5A3A1C" stroke-opacity=".4"/></svg>`,
  vanilla: `<svg viewBox="0 0 100 100"><path d="M14 86 C30 60 52 32 88 12" stroke="#3A2414" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M22 90 C38 64 58 38 92 20" stroke="#5A3820" stroke-width="5" fill="none" stroke-linecap="round"/>${[0, 72, 144, 216, 288].map(a => `<ellipse cx="34" cy="26" rx="8" ry="15" fill="#FBF0D6" transform="rotate(${a} 34 40)"/>`).join("")}<circle cx="34" cy="40" r="5" fill="#E8C35A"/></svg>`,
  cotton: `<svg viewBox="0 0 100 100"><path d="M50 96 V60" stroke="#7A5E3A" stroke-width="4"/><path d="M50 66 L30 74 M50 66 L70 74" stroke="#7A5E3A" stroke-width="3"/>${[[38, 40], [62, 40], [50, 26], [40, 56], [60, 56], [50, 46]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="16" fill="#FFFFFF" stroke="#EDE7DC"/>`).join("")}</svg>`,
  floral: `<svg viewBox="0 0 100 100">${[0, 60, 120, 180, 240, 300].map(a => `<ellipse cx="50" cy="28" rx="12" ry="22" fill="#F2D3DA" transform="rotate(${a} 50 50)"/>`).join("")}<circle cx="50" cy="50" r="10" fill="#E9B65A"/></svg>`
};



/* ---------------- settings (✱ to confirm with Otoori) ---------------- */
const FREE_SHIP = 1000;           // ✱ free shipping threshold
const SHIP = g => (g === "القاهرة" || g === "الجيزة") ? 50 : 70; // ✱ shipping fee
const ETA = g => (g === "القاهرة" || g === "الجيزة") ? "2 إلى 3 أيام" : "3 إلى 5 أيام"; // ✱
const GOV = ["القاهرة", "الجيزة", "الإسكندرية", "القليوبية", "الشرقية", "الدقهلية", "الغربية", "المنوفية", "البحيرة", "كفر الشيخ", "دمياط", "بورسعيد", "الإسماعيلية", "السويس", "الفيوم", "بني سويف", "المنيا", "أسيوط", "سوهاج", "قنا", "الأقصر", "أسوان", "البحر الأحمر", "الوادي الجديد", "مطروح", "شمال سيناء", "جنوب سيناء"];

/* ---------------- catalogue (from the current Otoori store) ---------------- */
const CAT = { perfumes: { t: "العطور", d: "عطور بتعيش معاك طول اليوم، في حجمين.", tint: "#EAD9C7" }, body: { t: "زبدة الجسم", d: "زبدة جسم بتسيب جلدك ناعم ومعطّر.", tint: "#F3E2D2" }, "home-scents": { t: "معطرات البيت والمفارش", d: "رشّة واحدة والمكان كله ريحته شبهك.", tint: "#E3E7EA" } };
const P = [
  { id: "oud-elegance", img: "oud", en: "Oud Elegance", ar: "عود إليجانس", cat: "perfumes", fam: "شرقي خشبي", mood: "warm", price: 650, sizes: [30, 50], tint: "#E7D3BC", best: 1,
    d: "عطر شرقي غني بالعود الدافي والعنبر ونوتات خشبية. لمحبي الروايح الأنيقة اللي بتعيش طول اليوم.",
    notes: [["amber", "أول ما يتحط", "عنبر"], ["oud", "قلب العطر", "عود"], ["wood", "اللي بيفضل", "نوتات خشبية"]],
    use: "رشّه على نبض الإيد والرقبة من مسافة 15 سم. ماتفركش الإيدين في بعض عشان النوتات تفضل زي ما هي." },
  { id: "rose-bloom", img: "rose", en: "Rose Bloom", ar: "روز بلوم", cat: "perfumes", fam: "زهري", mood: "floral", price: 425, old: 500, sizes: [30, 50], tint: "#F1D5D6", best: 1,
    d: "عطر زهري ناعم بيجمع الورد الفريش والياسمين ولمسة مسك. ريحة أنثوية لكل يوم.",
    notes: [["rose", "أول ما يتحط", "ورد فريش"], ["jasmine", "قلب العطر", "ياسمين"], ["musk", "اللي بيفضل", "مسك"]],
    use: "رشّه على نبض الإيد والرقبة وورا الودن. للريحة تفضل أطول، استخدمه بعد زبدة الجسم." },
  { id: "vanilla-touch", img: "vanilla", en: "Vanilla Touch", ar: "فانيليا تاتش", cat: "body", fam: "حلو كريمي", mood: "sweet", price: 280, tint: "#F2E3C9", best: 1,
    d: "زبدة جسم كريمية غنية بالفانيليا الحلوة والمسك الدافي. بتسيب جلدك معطّر بريحة دافية.",
    notes: [["vanilla", "الريحة الأساسية", "فانيليا حلوة"], ["musk", "اللي بيفضل", "مسك دافي"], ["floral", "لمسة", "نعومة"]],
    use: "بعد الشاور وجلدك لسه رطب، وزّع كمية صغيرة بحركات دايرية لحد ما تتشرب." },
  { id: "velvet-musk", img: "velvet", en: "Velvet Musk", ar: "فيلفت مسك", cat: "body", fam: "نضيف ومسكي", mood: "clean", price: 270, old: 320, tint: "#EADCD8",
    d: "مزيج ناعم من المسك الأبيض ونوتات زهرية خفيفة. ريحة نضيفة وفريش وأنيقة للاستخدام اليومي.",
    notes: [["musk", "الريحة الأساسية", "مسك أبيض"], ["floral", "قلب الريحة", "نوتات زهرية"], ["cotton", "الإحساس", "نضافة"]],
    use: "استخدمها على جلد رطب بعد الشاور، وركّز على الكوع والركبة والإيدين." },
  { id: "amber-woods", img: "amber", en: "Amber Woods", ar: "أمبر وودز", cat: "home-scents", fam: "خشبي دافي", mood: "warm", price: 210, old: 250, tint: "#E4CFB6", life: "amber-life",
    d: "معطر بيت دافي بالعنبر والصندل ونوتات خشبية. بيعمل جو مُرحّب ودافي.",
    notes: [["amber", "أول رشّة", "عنبر"], ["wood", "قلب الريحة", "صندل"], ["oud", "اللي بيفضل", "نوتات خشبية"]],
    use: "رشّ في الهوا في نص الأوضة، 2 أو 3 رشّات كفاية. بعيد عن الخشب والأقمشة الحساسة." },
  { id: "cotton-breeze", img: "cotton", en: "Cotton Breeze", ar: "كوتون بريز", cat: "home-scents", fam: "فريش نضيف", mood: "clean", price: 220, tint: "#DFE7EC", life: "cotton-life",
    d: "ريحة قطن نضيف ومنعش للستاير والمفارش والكنب. إحساس الغسيل الطازة.",
    notes: [["cotton", "أول رشّة", "قطن نضيف"], ["musk", "اللي بيفضل", "نعومة"], ["floral", "لمسة", "فريش"]],
    use: "رشّ على المفارش والستاير والكنب من مسافة 30 سم، وسيبها تنشف دقيقة." }
];
const pid = id => P.find(p => p.id === id);
const im = (p, cls = "") => `<img src="img/${p.img}.png" alt="${p.en}" class="${cls}" loading="lazy" draggable="false">`;
const priceHTML = p => `<span class="price${p.old ? " sale" : ""}"><b>${egp(p.price)}</b>${p.old ? `<s>${egp(p.old)}</s>` : ""}</span>`;
const off = p => p.old ? Math.round((1 - p.price / p.old) * 100) : 0;

/* ---------------- state ---------------- */
let cart = store.get("ot-cart", []), wl = store.get("ot-wl", []);
const saveC = () => store.set("ot-cart", cart), saveW = () => store.set("ot-wl", wl);
const cartTotal = () => cart.reduce((a, x) => a + x.q * (x.price ?? pid(x.id).price), 0);
const cartCount = () => cart.reduce((a, x) => a + x.q, 0);

function add(id, size, q = 1, silent) {
  const p = pid(id); size = size || (p.sizes ? p.sizes[0] : null);
  const k = id + (size ? "|" + size : ""), it = cart.find(x => x.k === k);
  it ? it.q += q : cart.push({ k, id, size, q });
  saveC(); renderCart();
  const b = $("#bagBtn"); b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump");
  if (!silent) toast(`اتضاف <b class="lat">${p.en}</b> للشنطة. <a href="#" data-open-bag>شوف الشنطة</a>`);
}
function addGift(items, wrap, msg) {
  const price = items.reduce((a, id) => a + pid(id).price, 0) + (wrap ? 0 : 0);
  cart.push({ k: "gift|" + Date.now(), id: items[0], gift: items, wrap, msg, q: 1, price });
  saveC(); renderCart(); openBag(true);
}
function toggleWl(id) {
  wl.includes(id) ? wl = wl.filter(x => x !== id) : wl.push(id); saveW();
  $$(`[data-wl="${id}"]`).forEach(b => { const on = wl.includes(id); b.classList.toggle("on", on); b.innerHTML = `<svg><use href="#i-${on ? "heartf" : "heart"}"/></svg>`; b.setAttribute("aria-pressed", on); });
  $("#wlN").classList.toggle("on", wl.length > 0);
  toast(wl.includes(id) ? "اتحفظ في المفضلة" : "اتشال من المفضلة");
}

/* ---------------- cart drawer ---------------- */
function renderCart() {
  const n = cartCount(), t = cartTotal();
  $("#bagN").textContent = n; $("#dN").textContent = n ? `(${n})` : "";
  $("#dTot").textContent = egp(t);
  const left = FREE_SHIP - t;
  $("#ship").innerHTML = n ? (left > 0 ? `فاضل <b class="lat">${egp(left)}</b> وتاخد شحن مجاني ✱` : `<b>مبروك، طلبك شحنه مجاني ✱</b>`) + `<div class="bar"><i style="width:${Math.min(100, t / FREE_SHIP * 100)}%"></i></div>` : "";
  $("#ship").style.display = n ? "" : "none";
  $("#dList").innerHTML = n ? cart.map((x, i) => { const p = pid(x.id);
    const title = x.gift ? "بوكس هدية عطوري" : p.en;
    const sub = x.gift ? x.gift.map(id => pid(id).en).join(" + ") + (x.wrap ? " · تغليف هدية" : "") : `${p.ar}${x.size ? ` · <span class="lat">${x.size}ml</span>` : ""}`;
    return `<div class="dli"><div class="th" style="--c:${p.tint}">${im(p)}</div><div><h4 ${x.gift ? 'style="font-family:var(--ar);direction:rtl"' : ""}>${title}</h4><small>${sub}</small><div style="display:flex;gap:12px;align-items:center;margin-top:4px"><span class="price" style="font-size:15px">${egp((x.price ?? p.price) * x.q)}</span><button class="rm" data-rm="${i}">شيل</button></div></div>
    <div class="qty"><button data-q="1" data-i="${i}" aria-label="زوّد">+</button><span>${x.q}</span><button data-q="-1" data-i="${i}" aria-label="قلل">−</button></div></div>`; }).join("")
    : `<div class="dempty"><p>الشنطة لسه فاضية.</p><a class="btn btn--dark" href="#shop" data-close>ابدأ التسوّق</a></div>`;
  const cats = new Set(cart.map(x => pid(x.id).cat));
  const sug = n ? P.find(p => !cats.has(p.cat)) || P.find(p => !cart.some(x => x.id === p.id)) : null;
  $("#dUp").innerHTML = sug ? `<div class="up"><div class="th" style="--c:${sug.tint}">${im(sug)}</div><div style="flex:1"><small style="color:var(--mut)">كمّل الريحة</small><div><b class="lat" style="font-weight:500">${sug.en}</b> · ${egp(sug.price)}</div></div><button class="qadd" data-add="${sug.id}"><svg><use href="#i-bag"/></svg>أضف</button></div>` : "";
  $("#dGo").style.pointerEvents = n ? "" : "none"; $("#dGo").style.opacity = n ? "" : ".4";
}
$("#dList").addEventListener("click", e => {
  const q = e.target.closest("[data-q]"), r = e.target.closest("[data-rm]");
  if (q) { const it = cart[+q.dataset.i]; it.q += +q.dataset.q; if (it.q < 1) cart.splice(+q.dataset.i, 1); }
  else if (r) cart.splice(+r.dataset.rm, 1); else return;
  saveC(); renderCart(); if (location.hash === "#checkout") render();
});
const openBag = o => { $("#drawer").classList.toggle("open", o); $("#drawer").setAttribute("aria-hidden", !o); $("#scrim").classList.toggle("on", o || $("#mnav").classList.contains("open")); };
const openMenu = o => { $("#mnav").classList.toggle("open", o); $("#scrim").classList.toggle("on", o); };
$("#bagBtn").onclick = () => openBag(true); $("#dX").onclick = () => openBag(false);
$("#menuBtn").onclick = () => openMenu(true); $("#mX").onclick = () => openMenu(false);
$("#scrim").onclick = () => { openBag(false); openMenu(false); $(".filters")?.classList.remove("open"); };
let tt; function toast(h) { const t = $("#toast"); t.innerHTML = h; t.classList.add("on"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("on"), 3000); }

/* ---------------- global clicks ---------------- */
document.addEventListener("click", e => {
  const a = e.target.closest("[data-add]");
  if (a) { e.preventDefault(); add(a.dataset.add, a.dataset.size ? +a.dataset.size : null, a.dataset.qty ? +a.dataset.qty : 1);
    if (a.classList.contains("qadd")) { const h = a.innerHTML; a.classList.add("done"); a.innerHTML = `<svg><use href="#i-check"/></svg>اتضاف`; setTimeout(() => { a.classList.remove("done"); a.innerHTML = h; }, 1400); } return; }
  const w = e.target.closest("[data-wl]"); if (w) { e.preventDefault(); toggleWl(w.dataset.wl); return; }
  if (e.target.closest("[data-open-bag]")) { e.preventDefault(); openBag(true); return; }
  if (e.target.closest("[data-close]")) { openBag(false); openMenu(false); }
  if (e.target.closest(".mnav a")) openMenu(false);
});

/* ---------------- search ---------------- */
$("#searchBtn").onclick = () => { $("#search").classList.toggle("open"); if ($("#search").classList.contains("open")) $("#q").focus(); };
$("#searchX").onclick = () => { $("#search").classList.remove("open"); $("#q").value = ""; $("#qres").innerHTML = ""; };
$("#q").addEventListener("input", e => {
  const q = e.target.value.trim().toLowerCase();
  const res = q ? P.filter(p => [p.en, p.ar, p.fam, CAT[p.cat].t, ...p.notes.map(n => n[2])].join(" ").toLowerCase().includes(q)) : [];
  $("#qres").innerHTML = q ? (res.length ? res.map(p => `<a class="sr" href="#${p.id}"><span class="th" style="background:${p.tint}">${im(p)}</span><span style="flex:1"><b>${p.en}</b><br><small style="color:var(--mut)">${CAT[p.cat].t} · ${p.fam}</small></span>${priceHTML(p)}</a>`).join("") : `<p style="color:var(--mut);margin:0;padding:8px">مفيش نتايج لـ «${q.replace(/</g, "")}». جرّب: عود، ورد، فانيليا، مسك.</p>`) : "";
});
$("#qres").addEventListener("click", e => { if (e.target.closest("a")) $("#searchX").click(); });

/* ---------------- shared pieces ---------------- */
const card = p => `<article class="pc"><div class="pc__media">
  <a class="pc__img" href="#${p.id}" style="--c:${p.tint}" aria-label="${p.en}"><span class="pc__notes" aria-hidden="true">${p.notes.map((n, i) => `<i style="--n:${i}">${ING[n[0]]}</i>`).join("")}</span>${im(p)}${off(p) ? `<span class="pc__badge">وفّر ${off(p)}%</span>` : ""}</a>
  <button class="pc__wl${wl.includes(p.id) ? " on" : ""}" data-wl="${p.id}" aria-label="أضف للمفضلة" aria-pressed="${wl.includes(p.id)}"><svg><use href="#i-${wl.includes(p.id) ? "heartf" : "heart"}"/></svg></button><button class="pc__qv" data-qv="${p.id}">نظرة سريعة</button></div>
  <div class="pc__b"><a href="#${p.id}" class="pc__name">${p.en}</a><span class="pc__ar">${p.ar} · ${p.fam}</span>
  <div class="pc__row">${priceHTML(p)}<button class="qadd" data-add="${p.id}"><svg><use href="#i-bag"/></svg>أضف</button></div></div></article>`;
const crumbs = items => `<nav class="crumbs" aria-label="مسار الصفحة"><a href="#home">الرئيسية</a>${items.map(([t, h]) => `<span>/</span>${h ? `<a href="${h}">${t}</a>` : `<span aria-current="page">${t}</span>`}`).join("")}</nav>`;
const trust = () => `<section class="trust"><div class="wrap trust__in">
  <div><svg><use href="#i-cash"/></svg><span><b>الدفع عند الاستلام ✱</b>ادفع لما الطلب يوصلك</span></div>
  <div><svg><use href="#i-truck"/></svg><span><b>توصيل لكل المحافظات ✱</b>من 2 لـ 5 أيام</span></div>
  <div><svg><use href="#i-back"/></svg><span><b>استبدال سهل ✱</b>لو المنتج وصل فيه مشكلة</span></div>
  <div><svg><use href="#i-gift"/></svg><span><b>تغليف هدية</b>مع كارت بكلامك</span></div></div></section>`;

/* ---------------- pages ---------------- */
let heroSel = 0, heroTimer;
const HERO = ["oud-elegance", "rose-bloom", "vanilla-touch"];
function pageHome() {
  const p = pid(HERO[heroSel]);
  return `<section class="hero enter" id="hero"><div class="wrap hero__in">
    <div class="hero__txt">
      <svg class="hero__crown" viewBox="0 0 60 30" aria-hidden="true"><use href="#crown"/></svg>
      <h1>ريحتك بتوصل<br>قبل ما توصل</h1>
      <p class="lead">عطور، وزبدة جسم، ومعطرات للبيت والمفارش. اختار الريحة اللي شبهك، وتوصلك لحد باب البيت.</p>
      <div class="hero__pick"><small>الأكثر مبيعاً عندنا</small><div class="scents" id="scents">${HERO.map((id, i) => `<button class="scent${i === heroSel ? " on" : ""}" data-h="${i}" style="--c:${pid(id).tint}"><i></i>${pid(id).ar}</button>`).join("")}</div></div>
      <div class="hero__buy" id="heroBuy">${heroBuy(p)}</div>
    </div>
    <div class="hero__art"><div class="hero__arch" id="heroArch" style="--c:${p.tint}"><span class="glow"></span><div class="hero__prod" id="heroProd">${im(p)}</div></div><div class="orbit" id="orbit">${orbit(p)}</div>
      <div class="hero__tag" id="heroTag"><b>${p.fam}</b>${p.notes.map(n => n[2]).join("، ")}</div></div>
  </div></section>
  ${trust()}
  <section class="slogan"><div class="wrap slogan__in">
    <svg class="slogan__crown" viewBox="0 0 60 30" aria-hidden="true"><use href="#crown"/></svg>
    <h2>لمسة ملكية في كل رشّة</h2>
    <p>عطور وزبدة جسم ومعطرات بيت تبدأ من <b class="lat">${egp(Math.min(...P.map(p => p.price)))}</b>، وتدفع لما الطلب يوصلك ✱</p>
    <a class="btn btn--gold" href="#shop">تسوّق الأكثر مبيعاً</a>
  </div></section>
  <section class="sec"><div class="wrap">
    <div class="sec__h"><div><h2>تسوّق حسب القسم</h2><p>تلات حاجات بنعملها: ريحة لجلدك، ولجسمك، ولبيتك.</p></div></div>
    <div class="cats">${Object.entries(CAT).map(([k, c]) => { const ps = P.filter(p => p.cat === k); return `<a class="cat" href="#${k}"><div class="cat__arch" style="--c:${c.tint}">${ps.map(p => im(p)).join("")}</div><h3>${c.t}</h3><p>${c.d}</p><span class="from">يبدأ من <b class="lat">${egp(Math.min(...ps.map(p => p.price)))}</b></span></a>`; }).join("")}</div>
  </div></section>
  <section class="sec" style="padding-top:0"><div class="wrap">
    <div class="sec__h"><div><h2>الأكثر مبيعاً</h2><p>اللي الناس بترجع تطلبه تاني.</p></div><a href="#shop">كل المنتجات</a></div>
    <div class="grid">${["oud-elegance", "rose-bloom", "vanilla-touch", "amber-woods"].map(id => card(pid(id))).join("")}</div>
  </div></section>
  <section class="sec" style="padding-top:0"><div class="wrap"><div class="finder">
    <div><h2>مش عارف تختار؟</h2><p>جاوب على سؤالين وهنقولك أنهي ريحة شبهك.</p></div>
    <div class="qz" id="qz"></div>
  </div></div></section>
  <section class="sec" style="padding-top:0"><div class="wrap"><div class="ritual" id="ritual"></div></div></section>
  <section class="sec" style="padding-top:0"><div class="wrap"><div class="giftban">
    <div class="giftban__t"><h2>موسم الهدايا</h2><p>اعمل بوكس هدية من 3 منتجات بتختارهم بنفسك، ونغلّفهولك ونحط معاه كارت بكلامك.</p><a class="btn btn--dark" href="#gifts" style="align-self:flex-start"><svg><use href="#i-gift"/></svg>اعمل بوكس الهدية</a></div>
    <div class="giftban__art">${["velvet-musk", "rose-bloom", "cotton-breeze"].map(id => im(pid(id))).join("")}</div>
  </div></div></section>`;
}
const orbit = p => [0, 1, 2, 3, 4, 5].map(i => `<i style="--i:${i}">${ING[p.notes[i % p.notes.length][0]]}</i>`).join("");
const heroBuy = p => `<div class="hero__price"><span class="hero__name lat">${p.en}</span><b class="lat">${egp(p.price)}${p.old ? ` <s>${egp(p.old)}</s>` : ""}</b></div>
  <button class="btn btn--gold" data-add="${p.id}"><svg><use href="#i-bag"/></svg>أضف للشنطة</button><a class="btn btn--line" href="#${p.id}" style="color:#E9D9C3">التفاصيل</a>`;
function heroSet(i) {
  heroSel = i; const p = pid(HERO[i]);
  $$(".scent").forEach((b, k) => b.classList.toggle("on", k === i));
  $("#heroArch").style.setProperty("--c", p.tint);
  const pr = $("#heroProd"); pr.classList.add("swap");
  setTimeout(() => { pr.innerHTML = im(p); pr.classList.remove("swap"); }, 300);
  $("#heroBuy").innerHTML = heroBuy(p);
  $("#heroTag").innerHTML = `<b>${p.fam}</b>${p.notes.map(n => n[2]).join("، ")}`;
  const o = $("#orbit"); o.classList.add("swap"); setTimeout(() => { o.innerHTML = orbit(p); o.classList.remove("swap"); }, 350);
}
function homeInit() {
  requestAnimationFrame(() => requestAnimationFrame(() => $("#hero")?.classList.remove("enter")));
  $("#scents").addEventListener("click", e => { const b = e.target.closest("[data-h]"); if (!b) return; clearInterval(heroTimer); heroSet(+b.dataset.h); });
  clearInterval(heroTimer); if (!reduce) heroTimer = setInterval(() => { if (!document.hidden && $("#heroArch")) heroSet((heroSel + 1) % HERO.length); }, 6000);
  quiz(); ritual();
}

/* quiz */
const QZ = { use: null };
function quiz(step = 1) {
  const el = $("#qz"); if (!el) return;
  if (step === 1) el.innerHTML = `<span class="qz__step">سؤال 1 من 2</span><h3>الريحة دي لفين؟</h3><div class="qz__opts">
    <button data-u="skin"><b>ليا أنا</b><small>عطر أو كريم على الجلد</small></button><button data-u="home"><b>للبيت</b><small>الأوضة والمفارش والستاير</small></button></div>`;
  if (step === 2) { const opts = QZ.use === "skin" ? [["warm", "دافية وتقيلة", "عود وعنبر"], ["floral", "زهرية ناعمة", "ورد وياسمين"], ["sweet", "حلوة كريمية", "فانيليا"], ["clean", "نضيفة وخفيفة", "مسك أبيض"]] : [["warm", "دافية ومُرحّبة", "عنبر وصندل"], ["clean", "فريش ونضيفة", "قطن وغسيل طازة"]];
    el.innerHTML = `<span class="qz__step">سؤال 2 من 2</span><h3>بتحب الريحة تبقى…</h3><div class="qz__opts">${opts.map(([k, t, s]) => `<button data-m="${k}"><b>${t}</b><small>${s}</small></button>`).join("")}</div><button class="qz__back" data-back>رجوع</button>`; }
  el.onclick = e => {
    const u = e.target.closest("[data-u]"), m = e.target.closest("[data-m]");
    if (u) { QZ.use = u.dataset.u; quiz(2); }
    else if (e.target.closest("[data-back]")) quiz(1);
    else if (e.target.closest("[data-restart]")) quiz(1);
    else if (m) { const pool = P.filter(p => QZ.use === "home" ? p.cat === "home-scents" : p.cat !== "home-scents");
      const p = pool.find(x => x.mood === m.dataset.m) || pool[0];
      el.innerHTML = `<span class="qz__step">الريحة اللي تناسبك</span><div class="qz__res"><div class="th" style="--c:${p.tint}">${im(p)}</div><div style="display:flex;flex-direction:column;gap:6px;flex:1"><h4>${p.en}</h4><small style="color:var(--mut)">${p.fam} · ${p.notes.map(n => n[2]).join("، ")}</small>${priceHTML(p)}<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="qadd" data-add="${p.id}"><svg><use href="#i-bag"/></svg>أضف للشنطة</button><a href="#${p.id}" style="font-size:13px;text-decoration:underline;align-self:center">التفاصيل</a></div></div></div><button class="qz__back" data-restart>جرّب تاني</button>`; }
  };
}
/* ritual bundle */
function ritual() {
  const el = $("#ritual"); if (!el) return;
  const sel = store.get("ot-rit", { perfumes: "oud-elegance", body: "vanilla-touch", "home-scents": "amber-woods" });
  const draw = () => {
    const ids = Object.values(sel), tot = ids.reduce((a, id) => a + pid(id).price, 0);
    el.innerHTML = `<div class="ritual__set">${Object.keys(CAT).map(k => { const p = pid(sel[k]); return `<div class="rs"><a class="pc__img" href="#${p.id}" style="--c:${p.tint}">${im(p)}</a><b class="lat">${p.en}</b><select data-k="${k}" aria-label="${CAT[k].t}">${P.filter(x => x.cat === k).map(x => `<option value="${x.id}"${x.id === p.id ? " selected" : ""}>${x.ar}</option>`).join("")}</select></div>`; }).join("")}</div>
    <div class="ritual__info"><h2>ريحة واحدة<br>من جلدك لبيتك</h2><p>اختار عطر، وزبدة جسم، ومعطر بيت من نفس العيلة، وضيفهم للشنطة مرة واحدة.</p>
    <div class="ritual__tot"><span>التلاتة مع بعض</span><b>${egp(tot)}</b></div>
    <button class="btn btn--dark" id="ritAdd" style="align-self:flex-start"><svg><use href="#i-bag"/></svg>أضف التلاتة للشنطة</button></div>`;
    $$("select", el).forEach(s => s.onchange = () => { sel[s.dataset.k] = s.value; store.set("ot-rit", sel); draw(); });
    $("#ritAdd").onclick = () => { ids.forEach(id => add(id, null, 1, true)); renderCart(); toast(`اتضافوا التلاتة للشنطة. <a href="#" data-open-bag>شوف الشنطة</a>`); };
  };
  draw();
}

/* shop / category */
const SF = { cats: [], fams: [], max: 700, sort: "best" };
function pageShop(cat) {
  if (cat) SF.cats = [cat]; else if (!SF.keep) SF.cats = [];
  SF.keep = false;
  const c = cat ? CAT[cat] : null;
  const fams = [...new Set(P.map(p => p.fam))];
  return `<div class="wrap ph">${crumbs(c ? [["المتجر", "#shop"], [c.t]] : [["كل المنتجات"]])}<h1>${c ? c.t : "كل المنتجات"}</h1><p>${c ? c.d : "عطور، وزبدة جسم، ومعطرات للبيت والمفارش."}</p></div>
  <div class="wrap shop">
    <aside class="filters" id="filters" aria-label="الفلاتر">
      <div class="fhead"><b style="font-family:var(--ar)">الفلاتر</b><button class="ibtn" data-closef aria-label="إغلاق"><svg><use href="#i-x"/></svg></button></div>
      <div><h4>القسم</h4>${Object.entries(CAT).map(([k, v]) => `<label class="fopt"><input type="checkbox" data-fc="${k}" ${SF.cats.includes(k) ? "checked" : ""}>${v.t}<small>${P.filter(p => p.cat === k).length}</small></label>`).join("")}</div>
      <div><h4>نوع الريحة</h4>${fams.map(f => `<label class="fopt"><input type="checkbox" data-ff="${f}" ${SF.fams.includes(f) ? "checked" : ""}>${f}</label>`).join("")}</div>
      <div><h4>السعر</h4><div class="range"><input type="range" min="200" max="700" step="10" value="${SF.max}" id="fmax" aria-label="أقصى سعر"><span>لحد <b class="lat" id="fmaxV">${egp(SF.max)}</b></span></div></div>
      <button class="btn btn--line" data-reset>امسح الفلاتر</button>
    </aside>
    <div>
      <div class="shop__bar"><span id="count" style="color:var(--mut)"></span><div style="display:flex;gap:8px"><button class="btn btn--line fbtn" data-openf style="min-height:42px"><svg><use href="#i-filter"/></svg>فلتر</button>
      <select id="sort" aria-label="ترتيب"><option value="best">الأكثر مبيعاً</option><option value="low">السعر: من الأقل</option><option value="high">السعر: من الأعلى</option><option value="sale">العروض الأول</option></select></div></div>
      <div class="grid" id="sgrid" style="grid-template-columns:repeat(3,1fr)"></div>
    </div>
  </div>`;
}
function shopInit() {
  const draw = () => {
    let list = P.filter(p => (!SF.cats.length || SF.cats.includes(p.cat)) && (!SF.fams.length || SF.fams.includes(p.fam)) && p.price <= SF.max);
    const s = { best: (a, b) => (b.best || 0) - (a.best || 0), low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price, sale: (a, b) => off(b) - off(a) }[SF.sort];
    list = list.sort(s);
    $("#sgrid").innerHTML = list.length ? list.map(card).join("") : `<div class="empty"><p>مفيش منتجات بالفلاتر دي.</p><button class="btn btn--dark" data-reset>امسح الفلاتر</button></div>`;
    $("#count").textContent = `${list.length} منتج`;
  };
  $("#sort").value = SF.sort;
  const root = $("#view");
  root.addEventListener("change", e => {
    const fc = e.target.closest("[data-fc]"), ff = e.target.closest("[data-ff]");
    if (fc) { SF.cats = $$("[data-fc]:checked").map(x => x.dataset.fc); }
    if (ff) { SF.fams = $$("[data-ff]:checked").map(x => x.dataset.ff); }
    if (e.target.id === "sort") SF.sort = e.target.value;
    draw();
  });
  $("#fmax").addEventListener("input", e => { SF.max = +e.target.value; $("#fmaxV").textContent = egp(SF.max); draw(); });
  root.addEventListener("click", e => {
    if (e.target.closest("[data-reset]")) { SF.cats = []; SF.fams = []; SF.max = 700; $$("[data-fc],[data-ff]").forEach(x => x.checked = false); $("#fmax").value = 700; $("#fmaxV").textContent = egp(700); draw(); }
    if (e.target.closest("[data-openf]")) { $("#filters").classList.add("open"); $("#scrim").classList.add("on"); }
    if (e.target.closest("[data-closef]")) { $("#filters").classList.remove("open"); $("#scrim").classList.remove("on"); }
  });
  if (innerWidth < 1080) $("#sgrid").style.gridTemplateColumns = "";
  draw();
}

/* product page */
const PD = { size: null, qty: 1, gov: store.get("ot-gov", "القاهرة"), shot: 0 };
const SPOTS = [[16, 20, 66, -16], [82, 26, 58, 18], [12, 62, 52, 10], [86, 64, 62, -20], [24, 88, 44, 24], [74, 10, 40, -30]];
function pagePDP(p) {
  PD.size = p.sizes ? p.sizes[0] : null; PD.qty = 1; PD.shot = 0;
  const rel = P.filter(x => x.cat !== p.cat).slice(0, 4);
  const shots = [{ t: "p" }].concat(p.life ? [{ t: "l" }] : []);
  return `<div class="wrap ph" style="padding-bottom:0">${crumbs([[CAT[p.cat].t, "#" + p.cat], [p.en]])}</div>
  <div class="wrap pdp">
    <div class="gal" style="--c:${p.tint}">
      ${shots.length > 1 ? `<div class="gal__th" id="ths">${shots.map((s, i) => `<button class="${i ? "photo" : ""}${i === 0 ? " on" : ""}" data-shot="${i}" aria-label="صورة ${i + 1}">${s.t === "p" ? im(p) : `<img src="img/${p.life}.jpg" alt="${p.en} في الاستخدام">`}</button>`).join("")}</div>` : ""}
      <div class="gal__main" id="gmain" style="${shots.length > 1 ? "" : "grid-column:1/-1"}">
        ${SPOTS.map((s, i) => `<span class="gal__ing" style="left:${s[0]}%;top:${s[1]}%;--s:${s[2]}px;--r:${s[3]}deg">${ING[p.notes[i % p.notes.length][0]]}</span>`).join("")}
        <span id="gimg">${im(p)}</span>
        <button class="trybtn" id="spray" aria-label="جرّب الرشّة"><svg viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M9 9h6v12H9zM10 9V6h4v3M14 6h3"/><path d="M19 4l2-1M19 7h2.5M19 10l2 1"/></g></svg>جرّب الرشّة</button>
      </div>
    </div>
    <div class="buy">
      <h1>${p.en}</h1><div class="ar">${p.ar} · ${p.fam}</div>
      <div>${priceHTML(p)}${off(p) ? `<span class="save">وفّر ${egp(p.old - p.price)}</span>` : ""}</div>
      <p class="desc">${p.d}</p>
      ${p.sizes ? `<div class="opt"><h4>الحجم</h4><div class="sizes" id="sizes">${p.sizes.map((s, i) => `<button class="${i ? "" : "on"}" data-size="${s}" aria-pressed="${!i}">${s} ml</button>`).join("")}</div></div>` : ""}
      <div class="buyrow"><div class="qty"><button data-pq="1" aria-label="زوّد">+</button><span id="pq">1</span><button data-pq="-1" aria-label="قلل">−</button></div>
        <button class="btn btn--dark" id="padd"><svg><use href="#i-bag"/></svg>أضف للشنطة</button>
        <button class="pc__wl${wl.includes(p.id) ? " on" : ""}" data-wl="${p.id}" style="position:static;width:50px;height:50px;border:1px solid var(--line)" aria-label="أضف للمفضلة"><svg><use href="#i-${wl.includes(p.id) ? "heartf" : "heart"}"/></svg></button></div>
      <button class="btn btn--gold" id="pbuy">اشتري دلوقتي</button>
      <div class="perks">
        <div><svg><use href="#i-truck"/></svg><span>يوصل <select id="pgov" aria-label="المحافظة">${GOV.map(g => `<option${g === PD.gov ? " selected" : ""}>${g}</option>`).join("")}</select> خلال <b id="peta">${ETA(PD.gov)}</b> ✱</span></div>
        <div><svg><use href="#i-cash"/></svg><span>الدفع عند الاستلام متاح ✱</span></div>
        <div><svg><use href="#i-seal"/></svg><span>منتج أصلي من عطوري</span></div>
      </div>
      <div class="opt"><h4>جوه الريحة</h4><div class="pyramid">${p.notes.map(n => `<div class="pyr"><span class="ic">${ING[n[0]]}</span><small>${n[1]}</small><b>${n[2]}</b></div>`).join("")}</div></div>
      <div class="acc">
        <details open><summary>طريقة الاستخدام</summary><p>${p.use}</p></details>
        <details><summary>الشحن والتوصيل</summary><p>بنوصّل لكل محافظات مصر. القاهرة والجيزة من 2 لـ 3 أيام، وباقي المحافظات من 3 لـ 5 أيام. الشحن مجاني للطلبات فوق ${egp(FREE_SHIP)}. ✱</p></details>
        <details><summary>الاستبدال والاسترجاع</summary><p>لو المنتج وصلك فيه مشكلة، كلّمنا خلال 3 أيام من الاستلام ونستبدلهولك. ✱</p></details>
      </div>
    </div>
  </div>
  <section class="sec" style="padding-top:20px"><div class="wrap"><div class="sec__h"><div><h2>كمّل الريحة</h2><p>منتجات من أقسام تانية بتتلبس مع ${p.ar}.</p></div></div><div class="grid">${rel.map(card).join("")}</div></div></section>
  <div class="sticky-buy" id="sbuy"><div class="th" style="--c:${p.tint}">${im(p)}</div><div style="flex:1;line-height:1.3"><b class="lat" style="font-weight:500">${p.en}</b><br>${priceHTML(p)}</div><button class="btn btn--dark" id="sadd" style="min-height:44px">أضف للشنطة</button></div>`;
}
function pdpInit(p) {
  const v = $("#view");
  v.addEventListener("click", e => {
    const s = e.target.closest("#sizes [data-size]"); if (s) { e.stopPropagation(); PD.size = +s.dataset.size; $$("#sizes button").forEach(b => { b.classList.toggle("on", b === s); b.setAttribute("aria-pressed", b === s); }); }
    const q = e.target.closest("[data-pq]"); if (q) { PD.qty = Math.max(1, PD.qty + +q.dataset.pq); $("#pq").textContent = PD.qty; }
    const t = e.target.closest("[data-shot]"); if (t) { PD.shot = +t.dataset.shot; $$("#ths button").forEach(b => b.classList.toggle("on", b === t));
      const g = $("#gmain"); g.classList.toggle("photo", PD.shot > 0); $("#gimg").innerHTML = PD.shot ? `<img class="photo" src="img/${p.life}.jpg" alt="${p.en} في الاستخدام">` : im(p); }
  }, true);
  $("#sizes")?.addEventListener("click", e => e.stopPropagation());
  $("#padd").onclick = () => add(p.id, PD.size, PD.qty);
  $("#sadd").onclick = () => add(p.id, PD.size, 1);
  $("#pbuy").onclick = () => { add(p.id, PD.size, PD.qty, true); location.hash = "checkout"; };
  $("#pgov").onchange = e => { PD.gov = e.target.value; store.set("ot-gov", PD.gov); $("#peta").textContent = ETA(PD.gov); };
  const io = new IntersectionObserver(([en]) => $("#sbuy")?.classList.toggle("on", !en.isIntersecting && en.boundingClientRect.top < 0));
  io.observe($("#padd"));
}

/* gifts */
let GB = { items: [], wrap: true, msg: "" };
function pageGifts() {
  return `<div class="wrap ph">${crumbs([["الهدايا"]])}<h1>اعمل بوكس الهدية</h1><p>اختار 3 منتجات، ونغلّفهم في بوكس عطوري ومعاهم كارت بكلامك. هدية جاهزة تتبعت لأي حد.</p></div>
  <div class="wrap gb"><div class="gb__pick"><div class="grid" id="gbg"></div></div>
  <aside class="gb__box"><h3>البوكس بتاعك</h3><div class="slots" id="slots"></div>
    <label class="tog"><input type="checkbox" id="gwrap" ${GB.wrap ? "checked" : ""}>تغليف هدية بالشريطة الدهبي</label>
    <label>كلمة على الكارت<textarea id="gmsg" rows="3" maxlength="140" placeholder="مثلاً: كل سنة وإنتي طيبة">${GB.msg}</textarea></label>
    <div class="gb__tot"><span>إجمالي البوكس</span><b id="gtot"></b></div>
    <button class="btn btn--gold btn--full" id="gadd"><svg><use href="#i-gift"/></svg>أضف البوكس للشنطة</button>
    <small style="color:#BFA98F" id="ghint"></small>
  </aside></div>`;
}
function giftsInit() {
  const draw = () => {
    $("#gbg").innerHTML = P.map(p => `<article class="pc${GB.items.includes(p.id) ? " sel" : ""}"><button class="pc__img" data-gp="${p.id}" style="--c:${p.tint}" aria-pressed="${GB.items.includes(p.id)}" aria-label="اختار ${p.en}">${im(p)}</button><div class="pc__b"><span class="pc__name">${p.en}</span><span class="pc__ar">${CAT[p.cat].t}</span><div class="pc__row">${priceHTML(p)}<button class="qadd" data-gp="${p.id}" style="${GB.items.includes(p.id) ? "background:var(--ok)" : ""}">${GB.items.includes(p.id) ? "في البوكس" : "حطه في البوكس"}</button></div></div></article>`).join("");
    $("#slots").innerHTML = [0, 1, 2].map(i => { const id = GB.items[i], p = id && pid(id); return p ? `<div class="slot full" style="--c:${p.tint}">${im(p)}<button data-gr="${i}" aria-label="شيل">×</button></div>` : `<div class="slot">مكان ${["أول", "تاني", "تالت"][i]} منتج</div>`; }).join("");
    const tot = GB.items.reduce((a, id) => a + pid(id).price, 0);
    $("#gtot").textContent = egp(tot);
    $("#gadd").disabled = GB.items.length < 3; $("#gadd").style.opacity = GB.items.length < 3 ? ".5" : "";
    $("#ghint").textContent = GB.items.length < 3 ? `اختار ${3 - GB.items.length} كمان عشان البوكس يكمل.` : "البوكس جاهز.";
  };
  $("#view").addEventListener("click", e => {
    const g = e.target.closest("[data-gp]"), r = e.target.closest("[data-gr]");
    if (g) { const id = g.dataset.gp; if (GB.items.includes(id)) GB.items = GB.items.filter(x => x !== id); else if (GB.items.length < 3) GB.items.push(id); else toast("البوكس فيه 3 منتجات. شيل واحد الأول."); draw(); }
    if (r) { GB.items.splice(+r.dataset.gr, 1); draw(); }
  });
  $("#gwrap").onchange = e => GB.wrap = e.target.checked;
  $("#gmsg").oninput = e => GB.msg = e.target.value;
  $("#gadd").onclick = () => { if (GB.items.length < 3) return; addGift(GB.items.slice(), GB.wrap, GB.msg); GB = { items: [], wrap: true, msg: "" }; draw(); $("#gmsg").value = ""; };
  draw();
}

/* wishlist */
function pageWl() {
  const list = P.filter(p => wl.includes(p.id));
  return `<div class="wrap ph">${crumbs([["المفضلة"]])}<h1>المفضلة</h1><p>${list.length ? "المنتجات اللي حفظتها." : "لما تدوس على القلب في أي منتج، هيتحفظ هنا."}</p></div>
  <div class="wrap" style="padding:24px 0 80px">${list.length ? `<div class="grid">${list.map(card).join("")}</div>` : `<a class="btn btn--dark" href="#shop">تصفّح المنتجات</a>`}</div>`;
}

/* checkout */
function pageCheckout() {
  if (!cart.length) return `<div class="wrap done"><div class="seal"><svg><use href="#i-bag"/></svg></div><h1>الشنطة فاضية</h1><p>ضيف منتجات الأول وبعدين كمّل الطلب.</p><a class="btn btn--dark" href="#shop">ابدأ التسوّق</a></div>`;
  const gov = store.get("ot-gov", "القاهرة");
  return `<div class="wrap ph">${crumbs([["الدفع"]])}<h1>إتمام الطلب</h1></div>
  <div class="wrap co">
    <form id="cof" novalidate>
      <fieldset><legend>بياناتك</legend>
        <div class="f2"><label class="fl" data-f="name">الاسم بالكامل<input name="name" autocomplete="name"><span class="err"></span></label>
        <label class="fl" data-f="phone">رقم الموبايل<input name="phone" inputmode="tel" autocomplete="tel" placeholder="01xxxxxxxxx" dir="ltr"><span class="err"></span></label></div>
        <label class="fl">الإيميل (اختياري)<input name="email" type="email" autocomplete="email" dir="ltr"></label>
      </fieldset>
      <fieldset><legend>عنوان التوصيل</legend>
        <div class="f2"><label class="fl">المحافظة<select name="gov" id="cgov">${GOV.map(g => `<option${g === gov ? " selected" : ""}>${g}</option>`).join("")}</select></label>
        <label class="fl" data-f="city">المنطقة أو المدينة<input name="city"><span class="err"></span></label></div>
        <label class="fl" data-f="addr">العنوان بالتفصيل<input name="addr" placeholder="الشارع، رقم العمارة، الدور، الشقة"><span class="err"></span></label>
        <label class="fl">ملاحظات للمندوب (اختياري)<textarea name="note" rows="2"></textarea></label>
      </fieldset>
      <fieldset><legend>طريقة الدفع</legend>
        <label class="radio"><input type="radio" name="pay" value="cod" checked><span><b>الدفع عند الاستلام ✱</b><small>ادفع كاش للمندوب لما الطلب يوصل</small></span></label>
        <label class="radio"><input type="radio" name="pay" value="card"><span><b>كارت فيزا أو ميزة ✱</b><small>هيتربط ببوابة الدفع في النسخة النهائية</small></span></label>
        <label class="radio"><input type="radio" name="pay" value="wallet"><span><b>محفظة إلكترونية ✱</b><small>فودافون كاش وغيرها</small></span></label>
      </fieldset>
      <button class="btn btn--dark btn--full" style="min-height:56px;font-size:17px" id="place">أكّد الطلب · <span class="lat" id="placeT"></span></button>
      <p class="note" style="text-align:center">بتأكيد الطلب إنت موافق على سياسة الاستبدال والاسترجاع ✱</p>
    </form>
    <aside class="summary" id="sum"></aside>
  </div>`;
}
function checkoutInit() {
  const drawSum = () => {
    const g = $("#cgov").value, sub = cartTotal(), ship = sub >= FREE_SHIP ? 0 : SHIP(g), tot = sub + ship;
    $("#sum").innerHTML = `<h3>ملخص الطلب</h3>${cart.map(x => { const p = pid(x.id); return `<div class="sline"><div class="th" style="--c:${p.tint}">${im(p)}<i>${x.q}</i></div><div>${x.gift ? "بوكس هدية عطوري" : `<span class="lat">${p.en}</span>`}<br><small style="color:var(--mut)">${x.gift ? x.gift.map(id => pid(id).ar).join(" + ") : (x.size ? x.size + " ml" : p.ar)}</small></div><span class="lat">${egp((x.price ?? p.price) * x.q)}</span></div>`; }).join("")}
      <div class="srow"><span>المنتجات</span><span class="lat">${egp(sub)}</span></div>
      <div class="srow"><span>الشحن لـ${g} ✱</span><span class="lat">${ship ? egp(ship) : "مجاني"}</span></div>
      <div class="srow"><span style="color:var(--mut);font-size:13px">يوصل خلال ${ETA(g)} ✱</span></div>
      <div class="srow tot"><span>الإجمالي</span><span class="lat">${egp(tot)}</span></div>`;
    $("#placeT").textContent = egp(tot);
  };
  $("#cgov").onchange = e => { store.set("ot-gov", e.target.value); drawSum(); };
  drawSum();
  $("#cof").addEventListener("submit", e => {
    e.preventDefault(); const f = new FormData(e.target); let ok = true, first;
    const chk = (k, cond, msg) => { const w = $(`[data-f="${k}"]`); w.classList.toggle("bad", !cond); w.querySelector(".err").textContent = cond ? "" : msg; if (!cond) { ok = false; first = first || w.querySelector("input"); } };
    chk("name", String(f.get("name")).trim().length > 2, "اكتب اسمك بالكامل");
    chk("phone", /^01[0125]\d{8}$/.test(String(f.get("phone")).replace(/\s/g, "")), "رقم موبايل مصري من 11 رقم، يبدأ بـ 01");
    chk("city", String(f.get("city")).trim().length > 1, "اكتب المنطقة");
    chk("addr", String(f.get("addr")).trim().length > 5, "اكتب العنوان بالتفصيل عشان المندوب يوصلك");
    if (!ok) { first.focus(); return; }
    const order = { n: "OT-" + String(Date.now()).slice(-6), name: f.get("name"), gov: f.get("gov"), pay: f.get("pay"), tot: $("#placeT").textContent };
    store.set("ot-last", order); cart = []; saveC(); renderCart(); location.hash = "done";
  });
}
function pageDone() {
  const o = store.get("ot-last", null);
  return `<div class="wrap done"><div class="seal"><svg><use href="#i-check"/></svg></div><h1>طلبك وصلنا${o ? "، " + String(o.name).split(" ")[0] : ""}</h1>
  <p>رقم الطلب <b class="lat">${o ? o.n : "OT-000000"}</b>. هنكلمك على الموبايل نأكد العنوان قبل الشحن.</p>
  <div class="steps"><div><b>النهارده</b>بنأكد الطلب معاك</div><div><b>بكرة</b>بنجهّزه ونغلّفه</div><div><b>${o ? ETA(o.gov) : "2 إلى 5 أيام"} ✱</b>يوصلك${o && o.pay === "cod" ? " وتدفع للمندوب" : ""}</div></div>
  <a class="btn btn--dark" href="#shop" style="margin-top:12px">كمّل التسوّق</a></div>`;
}
function pageAbout() {
  return `<div class="wrap ph">${crumbs([["عن عطوري"]])}</div><div class="wrap about">
  <div><h2>حكاية عطوري</h2><p>بدأت عطوري بالعطور، وكبرت لعالم ريحة كامل: زبدة جسم بتسيب جلدك معطّر، ومعطرات بيت ومفارش بتخلّي المكان شبهك.</p><p>كل منتج متعمل عشان يتلبس كل يوم، مش يتحفظ في الدولاب للمناسبات بس. ريحة واحدة بتمشي معاك من جلدك لهدومك لبيتك.</p><a class="btn btn--dark" href="#shop">تسوّق المنتجات</a></div>
  <div class="about__art">${["amber-woods", "oud-elegance", "vanilla-touch"].map(id => im(pid(id))).join("")}</div></div>`;
}
function pageContact() {
  return `<div class="wrap ph">${crumbs([["تواصل معنا"]])}<h1>تواصل معنا</h1><p>عندك سؤال عن طلب أو منتج؟ ابعتلنا وهنرد عليك.</p></div>
  <div class="wrap contact"><form class="cbox" id="cf" novalidate><h3>ابعتلنا رسالة</h3>
    <label class="fl">الاسم<input name="n"></label><label class="fl">الموبايل<input name="p" dir="ltr" inputmode="tel"></label><label class="fl">رسالتك<textarea name="m" rows="4"></textarea></label>
    <button class="btn btn--dark">ابعت الرسالة</button><p class="formmsg" id="cfm" style="color:var(--ok)"></p></form>
  <div class="cbox faq"><h3>أسئلة بتتكرر</h3>
    <details open><summary>الطلب بيوصل إمتى؟</summary><p>القاهرة والجيزة من 2 لـ 3 أيام، وباقي المحافظات من 3 لـ 5 أيام. ✱</p></details>
    <details><summary>ينفع أدفع لما الطلب يوصل؟</summary><p>أيوه، الدفع عند الاستلام متاح لكل المحافظات. ✱</p></details>
    <details><summary>الشحن بكام؟</summary><p>${egp(50)} للقاهرة والجيزة و${egp(70)} لباقي المحافظات، ومجاني للطلبات فوق ${egp(FREE_SHIP)}. ✱</p></details>
    <details><summary>إيه الفرق بين 30 و50 مل؟</summary><p>نفس العطر، الفرق في الكمية. الـ 50 مل بيعيش معاك فترة أطول.</p></details>
    <details><summary>لو المنتج وصل فيه مشكلة؟</summary><p>كلّمنا خلال 3 أيام من الاستلام ونستبدلهولك. ✱</p></details>
  </div></div>`;
}

/* ---------------- router ---------------- */
const ROUTES = {
  home: [pageHome, homeInit, "عطوري | Otoori — عطور وكريمات ومعطرات بيت"],
  shop: [() => pageShop(), shopInit, "كل المنتجات · عطوري"],
  perfumes: [() => pageShop("perfumes"), shopInit, "العطور · عطوري"],
  body: [() => pageShop("body"), shopInit, "زبدة الجسم · عطوري"],
  "home-scents": [() => pageShop("home-scents"), shopInit, "معطرات البيت والمفارش · عطوري"],
  gifts: [pageGifts, giftsInit, "الهدايا · عطوري"],
  wishlist: [pageWl, null, "المفضلة · عطوري"],
  checkout: [pageCheckout, () => cart.length && checkoutInit(), "الدفع · عطوري"],
  done: [pageDone, null, "تم الطلب · عطوري"],
  about: [pageAbout, null, "عن عطوري"],
  contact: [pageContact, () => { $("#cf").onsubmit = e => { e.preventDefault(); $("#cfm").textContent = "وصلتنا رسالتك. هنرد عليك قريب ✱"; e.target.reset(); }; }, "تواصل معنا · عطوري"]
};
function render() {
  const h = location.hash.slice(1) || "home", p = pid(h);
  const old = $("#view"), v = old.cloneNode(false); old.replaceWith(v); // drops old listeners
  clearInterval(heroTimer);
  if (p) { v.innerHTML = pagePDP(p); pdpInit(p); document.title = `${p.en} · ${p.ar} · عطوري`; }
  else { const r = ROUTES[h] || ROUTES.home; v.innerHTML = r[0](); r[1] && r[1](); document.title = r[2]; }
  $$(".mainnav a").forEach(a => a.classList.toggle("on", !!(a.dataset.r === h || (p && a.dataset.r === p.cat))));
  openBag(false); openMenu(false);
  scrollTo({ top: 0, behavior: "instant" });
  dispatchEvent(new CustomEvent("view:render", { detail: { route: h } }));
}
addEventListener("hashchange", render);

/* announcement rotate */
const ANN = ["الدفع عند الاستلام لكل المحافظات ✱", `شحن مجاني للطلبات فوق ${egp(FREE_SHIP)} ✱`, "موسم الهدايا: اعمل بوكس هدية من 3 منتجات"];
let ai = 0; const annT = $("#annT"); annT.textContent = ANN[0];
if (!reduce) setInterval(() => { annT.style.opacity = 0; setTimeout(() => { ai = (ai + 1) % ANN.length; annT.textContent = ANN[ai]; annT.style.opacity = 1; }, 400); }, 4500);

/* newsletter */
$("#news").addEventListener("submit", e => { e.preventDefault(); const v = $("input", e.target).value.trim(); $("#newsMsg").textContent = /\S+@\S+\.\S+/.test(v) ? "تمام، هتوصلك هدية النهارده على إيميلك ✱" : "اكتب إيميل صحيح، زي name@gmail.com"; });
$("#yr").textContent = new Date().getFullYear();
$("#wlN").classList.toggle("on", wl.length > 0);
window.OT = { ING, P, pid, im, priceHTML, CAT, off, egp };
renderCart(); render();
})();
