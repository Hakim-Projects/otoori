// Otoori — motion & interaction layer (runs on top of app.js)
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = matchMedia("(pointer: fine)").matches;

/* ---------- 3D tilt on product frames ---------- */
const TILT = ".pc__img, .cat__arch, .hero__art, .qv__art";
let tiltEl = null;
document.addEventListener("pointermove", e => {
  if (reduce || !fine) return;
  const el = e.target.closest(TILT);
  if (tiltEl && tiltEl !== el) { tiltEl.style.removeProperty("--rx"); tiltEl.style.removeProperty("--ry"); tiltEl.style.removeProperty("--mx"); tiltEl.classList.remove("tilting"); }
  tiltEl = el; if (!el) return;
  const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
  const k = el.classList.contains("hero__art") ? 8 : 10;
  el.classList.add("tilting");
  el.style.setProperty("--ry", (x * k) + "deg"); el.style.setProperty("--rx", (-y * k) + "deg");
  el.style.setProperty("--mx", (x * 100 + 50) + "%"); el.style.setProperty("--my", (y * 100 + 50) + "%");
}, { passive: true });

/* ---------- perfume mist ---------- */
function spray(img, n = 26) {
  if (!img || reduce) return;
  const r = img.getBoundingClientRect(), ox = r.left + r.width / 2, oy = r.top + r.height * .1;
  for (let i = 0; i < n; i++) {
    const d = document.createElement("span"); d.className = "mist";
    const s = 6 + Math.random() * 22; d.style.width = d.style.height = s + "px";
    d.style.left = ox + "px"; d.style.top = oy + "px"; document.body.appendChild(d);
    const ang = (-90 + (Math.random() - .5) * 120) * Math.PI / 180, dist = 80 + Math.random() * 180;
    d.animate([{ transform: "translate(-50%,-50%) scale(.3)", opacity: .9 },
      { transform: `translate(calc(-50% + ${Math.cos(ang) * dist}px), calc(-50% + ${Math.sin(ang) * dist}px)) scale(${1.5 + Math.random() * 2})`, opacity: 0 }],
      { duration: 900 + Math.random() * 900, easing: "cubic-bezier(.2,.8,.2,1)", delay: Math.random() * 120 }).onfinish = () => d.remove();
  }
}

/* ---------- fly to bag ---------- */
function sourceImg(btn) {
  const c = btn.closest(".pc, .qv__box, .rs, .up, .qz__res, .sticky-buy");
  if (c) return $(".pc__img img, .qv__art img, .th img", c) || $("img", c);
  if (btn.closest(".buy, .buyrow") || btn.id === "padd" || btn.id === "sadd") return $("#gimg img");
  if (btn.closest(".hero")) return $("#heroProd img");
  return null;
}
function fly(img) {
  const bag = $("#bagBtn"); if (!img || !bag || reduce) return;
  const a = img.getBoundingClientRect(), b = bag.getBoundingClientRect();
  if (!a.width) return;
  const c = img.cloneNode(); c.className = "flyer"; c.removeAttribute("loading");
  Object.assign(c.style, { left: a.left + "px", top: a.top + "px", width: a.width + "px", height: a.height + "px" });
  document.body.appendChild(c);
  const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
  c.animate([{ transform: "translate(0,0) scale(1) rotate(0)", opacity: 1 },
    { transform: `translate(${dx * .5}px, ${dy - 120}px) scale(.55) rotate(-12deg)`, opacity: 1, offset: .55 },
    { transform: `translate(${dx}px, ${dy}px) scale(.08) rotate(-30deg)`, opacity: .4 }],
    { duration: 850, easing: "cubic-bezier(.5,0,.3,1)" }).onfinish = () => { c.remove(); bag.classList.remove("ping"); void bag.offsetWidth; bag.classList.add("ping"); };
}
document.addEventListener("click", e => {
  const btn = e.target.closest("[data-add], #padd, #sadd, #ritAdd");
  if (!btn) return;
  if (btn.id === "ritAdd") { $$("#ritual .pc__img img").forEach((im, i) => setTimeout(() => fly(im), i * 140)); return; }
  const img = sourceImg(btn); fly(img);
  if (btn.closest(".hero") || btn.id === "padd") spray(img, 18);
}, true);

/* ---------- quick view ---------- */
const qv = $("#qv");
function openQV(id) {
  const { pid, im, priceHTML, CAT, ING } = window.OT, p = pid(id); let size = p.sizes ? p.sizes[0] : null;
  qv.innerHTML = `<div class="qv__box"><button class="ibtn qv__x" aria-label="إغلاق"><svg><use href="#i-x"/></svg></button>
    <div class="qv__art" style="--c:${p.tint}">${p.notes.map((n, i) => `<i style="--n:${i}">${ING[n[0]]}</i>`).join("")}${im(p)}</div>
    <div class="qv__info"><small>${CAT[p.cat].t} · ${p.fam}</small><h3 class="lat">${p.en}</h3><div>${priceHTML(p)}</div><p>${p.d}</p>
    <div class="qv__notes">${p.notes.map(n => `<span><i>${ING[n[0]]}</i>${n[2]}</span>`).join("")}</div>
    ${p.sizes ? `<div class="sizes">${p.sizes.map((s, i) => `<button class="${i ? "" : "on"}" data-qs="${s}">${s} ml</button>`).join("")}</div>` : ""}
    <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn btn--dark" data-add="${p.id}" ${size ? `data-size="${size}"` : ""} id="qvAdd"><svg><use href="#i-bag"/></svg>أضف للشنطة</button><a class="btn btn--line" href="#${p.id}">كل التفاصيل</a></div></div></div>`;
  qv.classList.add("open"); document.body.style.overflow = "hidden";
  setTimeout(() => spray($(".qv__art img", qv), 16), 350);
  qv.onclick = e => {
    if (e.target === qv || e.target.closest(".qv__x") || e.target.closest("a[href^='#']")) return closeQV();
    const s = e.target.closest("[data-qs]"); if (s) { $$("[data-qs]", qv).forEach(b => b.classList.toggle("on", b === s)); $("#qvAdd").dataset.size = s.dataset.qs; }
    if (e.target.closest("#qvAdd")) setTimeout(closeQV, 650);
  };
  $(".qv__x", qv).focus();
}
function closeQV() { qv.classList.remove("open"); document.body.style.overflow = ""; }
document.addEventListener("click", e => { const b = e.target.closest("[data-qv]"); if (b) { e.preventDefault(); openQV(b.dataset.qv); } });
addEventListener("keydown", e => { if (e.key === "Escape" && qv.classList.contains("open")) closeQV(); });

/* ---------- reveal (product grids only) ---------- */
const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: .15, rootMargin: "0px 0px -40px 0px" });
function watch() {
  $$(".grid > .pc, .cats > .cat, .ritual__set .rs, .pyramid .pyr").forEach(el => {
    if (el.classList.contains("in")) return;
    const i = [...el.parentElement.children].indexOf(el); el.style.setProperty("--i", i % 4); el.classList.add("rv-p"); io.observe(el);
  });
}
new MutationObserver(() => watch()).observe(document.body, { childList: true, subtree: true });

/* ---------- hero: pointer parallax + scroll ---------- */
let hp = { x: 0, y: 0 };
document.addEventListener("pointermove", e => {
  const h = $("#hero"); if (!h || reduce || !fine) return;
  const r = h.getBoundingClientRect(); if (e.clientY > r.bottom) return;
  hp.x = (e.clientX / innerWidth - .5); hp.y = ((e.clientY - r.top) / r.height - .5);
  h.style.setProperty("--px", hp.x.toFixed(3)); h.style.setProperty("--py", hp.y.toFixed(3));
  h.style.setProperty("--gx", (e.clientX - r.left) + "px"); h.style.setProperty("--gy", (e.clientY - r.top) + "px");
}, { passive: true });
let tick = false;
addEventListener("scroll", () => { if (tick) return; tick = true; requestAnimationFrame(() => {
  tick = false; const h = $("#hero"); if (!h || reduce) return;
  const k = Math.min(Math.max(scrollY / h.offsetHeight, 0), 1); h.style.setProperty("--hs", k.toFixed(3));
}); }, { passive: true });

/* ---------- PDP: spray button + zoom lens ---------- */
document.addEventListener("click", e => { if (e.target.closest("#spray")) spray($("#gimg img"), 34); });
document.addEventListener("pointermove", e => {
  const g = e.target.closest("#gmain"); const all = $("#gmain");
  if (!all) return;
  if (!g || g.classList.contains("photo") || !fine) { all.classList.remove("zoom"); return; }
  const r = g.getBoundingClientRect();
  g.style.setProperty("--zx", ((e.clientX - r.left) / r.width * 100) + "%"); g.style.setProperty("--zy", ((e.clientY - r.top) / r.height * 100) + "%");
  g.classList.toggle("zoom", !e.target.closest("#spray"));
}, { passive: true });

/* ---------- daily gift countdown in the bar ---------- */
function cd() {
  const ann = $("#ann"); if (!ann) return;
  let el = $(".ann__cd", ann); if (!el) { el = document.createElement("a"); el.className = "ann__cd"; el.href = "#gifts"; ann.appendChild(el); }
  const now = new Date(), end = new Date(now); end.setHours(24, 0, 0, 0);
  const s = Math.floor((end - now) / 1000), f = n => String(n).padStart(2, "0");
  el.innerHTML = `هدية النهارده بتخلص بعد <b class="lat">${f(Math.floor(s / 3600))}:${f(Math.floor(s % 3600 / 60))}:${f(s % 60)}</b>`;
}
setInterval(cd, 1000); addEventListener("DOMContentLoaded", cd);

/* ---------- product card: one-time mist on first hover ---------- */
document.addEventListener("pointerover", e => {
  const c = e.target.closest(".pc__img"); if (!c || c.dataset.misted || !fine) return;
  c.dataset.misted = 1; spray($("img", c), 10);
});
})();
