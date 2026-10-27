/* ====== CLIENT DETAILS: edit only this block ====== */
const SITE = {
  phone: "919360721393",          // WhatsApp / call number with country code, digits only, e.g. "919876543210"
  phone2: "917904724241",   // second call number
  email: "",            // e.g. "info@jesaronenergy.com"
  area: "Tirunelveli, Tamil Nadu"    // service area shown in the contact box
};
/* =================================================== */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

$("#yr") && ($("#yr").textContent = new Date().getFullYear());

// scroll progress bar
const prog = $("#progress");
if (prog) addEventListener("scroll", () => {
  const h = document.documentElement;
  prog.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + "%";
}, { passive: true });

// mobile menu
const burger = $("#burger"), links = $("#links");
burger.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
});
links.addEventListener("click", e => {
  if (e.target.tagName === "A") { links.classList.remove("open"); burger.setAttribute("aria-expanded", false); }
});

// contact details
const waBase = SITE.phone ? `https://wa.me/${SITE.phone}` : "#contact";
const wa = $("#waFloat");
wa.href = SITE.phone ? `${waBase}?text=${encodeURIComponent("Hi Jesaron Energy, I want to know about home solar.")}` : "#contact";
if (!SITE.phone) wa.removeAttribute("target");
$$("[data-phone]").forEach(ph => { if (SITE.phone) { ph.textContent = "+" + SITE.phone.replace(/^(\d{2})(\d+)$/, "$1 $2"); ph.href = "tel:+" + SITE.phone; } });
$$("[data-phone2]").forEach(p => { if (SITE.phone2) { p.textContent = "+" + SITE.phone2.replace(/^(\d{2})(\d+)$/, "$1 $2"); p.href = "tel:+" + SITE.phone2; } });
$$("[data-mail]").forEach(ml => { if (SITE.email) { ml.textContent = SITE.email; ml.href = "mailto:" + SITE.email; } else ml.closest("li").hidden = true; });
$$("[data-wa]").forEach(a => { if (SITE.phone) { a.href = "https://wa.me/" + SITE.phone; a.target = "_blank"; a.rel = "noopener"; } });
$$("[data-area]").forEach(el => el.textContent = SITE.area);

/* ---------- hero: live numbers, parallax, magnetic buttons ---------- */
const kwEl = $("#liveKw"), uEl = $("#liveU");
let units = 0;
if (kwEl) setInterval(() => {
  const kw = 3 + Math.sin(Date.now() / 2300) * .35 + Math.random() * .08;
  kwEl.textContent = kw.toFixed(1);
  units += kw / 3600 * 2;
  uEl.textContent = units.toFixed(3) + " kWh";
}, 2000);
(function () {
  const hero = $("#hero"); if (!hero || still) return;
  let tx = 0, ty = 0, cx = 0, cy = 0;
  hero.addEventListener("pointermove", e => { const b = hero.getBoundingClientRect(); tx = (e.clientX - b.left) / b.width - .5; ty = (e.clientY - b.top) / b.height - .5; });
  hero.addEventListener("pointerleave", () => { tx = ty = 0; });
  addEventListener("scroll", () => hero.style.setProperty("--sy", Math.min(scrollY, 900)), { passive: true });
  (function tick() { cx += (tx - cx) * .07; cy += (ty - cy) * .07; hero.style.setProperty("--px", cx.toFixed(3)); hero.style.setProperty("--py", cy.toFixed(3)); requestAnimationFrame(tick); })();
  if (matchMedia("(hover:hover)").matches) hero.querySelectorAll(".cta .btn").forEach(b => {
    b.addEventListener("pointermove", e => { const r = b.getBoundingClientRect(); b.style.translate = ((e.clientX - r.left - r.width / 2) * .18) + "px " + ((e.clientY - r.top - r.height / 2) * .28) + "px"; });
    b.addEventListener("pointerleave", () => b.style.translate = "");
  });
})();

/* ---------- floating golden motes (canvas) ---------- */
(function motes() {
  let moteColor = "#f0d28c"; const pickMote = () => { moteColor = getComputedStyle(document.documentElement).getPropertyValue("--glow").trim() || moteColor; }; pickMote(); addEventListener("themechange", pickMote);
  const cv = $("#motes"); if (still || !cv) return;
  const ctx = cv.getContext("2d"); let w, h, dots = [], run = true;
  const size = () => { w = cv.width = cv.offsetWidth; h = cv.height = cv.offsetHeight; dots = Array.from({ length: Math.round(w / 22) }, () => ({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.8 + .4, v: Math.random() * .35 + .1, a: Math.random() * .6 + .2, p: Math.random() * 6 })); };
  size(); addEventListener("resize", size);
  new IntersectionObserver(e => run = e[0].isIntersecting).observe(cv);
  (function tick(t) {
    requestAnimationFrame(tick); if (!run) return;
    ctx.clearRect(0, 0, w, h);
    for (const d of dots) {
      d.y -= d.v; d.x += Math.sin(t / 1800 + d.p) * .25;
      if (d.y < -4) { d.y = h + 4; d.x = Math.random() * w; }
      ctx.globalAlpha = d.a * (.6 + .4 * Math.sin(t / 700 + d.p));
      ctx.fillStyle = moteColor; ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 6.283); ctx.fill();
    }
  })(0);
})();

/* ---------- count-up ---------- */
function countUp(el) {
  const to = +el.dataset.count, t0 = performance.now(), dur = 1800;
  (function f(t) {
    const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
    el.textContent = Math.round(to * e) + suffixOf(el);
    if (k < 1) requestAnimationFrame(f); else el.dataset.done = "1";
  })(t0);
}
const ta = () => document.documentElement.lang === "ta";
const suffixOf = el => (ta() ? el.dataset.suffixTa : el.dataset.suffix) || "";
// language switched: refresh text that JavaScript writes itself
addEventListener("langchange", () => {
  $$("[data-count][data-done]").forEach(el => el.textContent = el.dataset.count + suffixOf(el));
  $$("#kw,#area,#gen").forEach(el => delete el.dataset.v);
  if (unitsIn) calc();
});

/* ---------- reveal on scroll ---------- */
$$(".card,.why div,.faq details,.calc,.docs,.form,.head,.day-grid>div:first-child").forEach(el => el.classList.add("rv"));
$$(".cards,.why,.faq").forEach(wrap => [...wrap.children].forEach((c, i) => c.style.setProperty("--i", i)));
$$(".steps li").forEach((li, i) => li.style.setProperty("--i", i));
$$(".steps span").forEach((s, i) => s.style.setProperty("--i", i));
const io = new IntersectionObserver(es => es.forEach(x => {
  if (!x.isIntersecting) return;
  const el = x.target; el.classList.add("in"); io.unobserve(el);
  if (el.dataset.count) countUp(el);
}), { threshold: .18 });
$$(".rv,.chart,.steps,[data-count]").forEach(el => io.observe(el));

/* ---------- card spotlight + tilt ---------- */
if (!still && matchMedia("(hover:hover)").matches) $$(".card").forEach(c => {
  c.addEventListener("pointermove", e => {
    const b = c.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top;
    c.style.setProperty("--mx", x + "px"); c.style.setProperty("--my", y + "px");
    c.style.transform = `rotateX(${((y / b.height) - .5) * -6}deg) rotateY(${((x / b.width) - .5) * 6}deg) translateY(-4px)`;
  });
  c.addEventListener("pointerleave", () => c.style.transform = "");
});

/* ---------- calculator ---------- */
const unitsIn = $("#units");
function tween(el, to, fmt) {
  const from = +el.dataset.v || 0; el.dataset.v = to; const t0 = performance.now();
  (function f(t) { const k = Math.min(1, (t - t0) / 450); el.textContent = fmt(from + (to - from) * k); if (k < 1) requestAnimationFrame(f); })(t0);
}
function calc() {
  const u = +unitsIn.value;
  const kw = Math.max(1, Math.round(u / 120 * 2) / 2);   // ~120 units per kW per month
  $("#uOut").textContent = u;
  tween($("#kw"), kw, v => (Math.round(v * 2) / 2) + " kW");
  tween($("#area"), kw * 100, v => Math.round(v) + (ta() ? " சதுர அடி" : " sq ft"));
  tween($("#gen"), kw * 120, v => Math.round(v));
  $("#bar").style.width = Math.min(100, kw / 12.5 * 100) + "%";
  const pct = (u - unitsIn.min) / (unitsIn.max - unitsIn.min) * 100;
  unitsIn.style.background = `linear-gradient(90deg,var(--gold) ${pct}%,var(--line) ${pct}%)`;
}
if (unitsIn) unitsIn.addEventListener("input", calc);
if (unitsIn) calc();
$("#calcCta")?.addEventListener("click", () => {
  $("#enq [name=usage]").value = unitsIn.value + " units/month";   // goes to WhatsApp, kept in English
});

/* ---------- enquiry form -> WhatsApp ---------- */
$("#enq")?.addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target;
  let ok = true;
  ["name", "phone", "area"].forEach(n => {
    const el = f.elements[n], bad = !el.value.trim();
    el.classList.toggle("bad", bad);
    if (bad) ok = false;
  });
  if (!ok) return;
  if (!SITE.phone) { alert("WhatsApp number is not set yet. Please call us directly."); return; }
  const msg = [
    "Hi Jesaron Energy, I want a free site visit.",
    "Name: " + f.name.value.trim(),
    "Phone: " + f.phone.value.trim(),
    "Area: " + f.area.value.trim(),
    f.usage.value.trim() ? "Usage: " + f.usage.value.trim() : "",
    "System: " + f.type.value
  ].filter(Boolean).join("\n");
  window.open(`${waBase}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
});

/* ---------- size tabs ---------- */
$$("#tabs button").forEach(b => b.addEventListener("click", () => {
  $$("#tabs button").forEach(x => x.classList.toggle("on", x === b));
  const f = b.dataset.f;
  $$("#pkGrid .pk").forEach(c => c.classList.toggle("hide", f !== "all" && c.dataset.g !== f));
}));

/* ---------- marquee: duplicate content for a seamless loop ---------- */
(function () {
  const t = $("#mq"); if (!t) return;
  t.innerHTML += t.innerHTML;
})();

/* ---------- hero photo slideshow ---------- */
(function () {
  const imgs = $$("#photos img"), dots = $$("#dots i"); if (imgs.length < 2) return;
  let i = 0;
  const show = n => { i = n; imgs.forEach((im, k) => { im.classList.remove("on"); if (k === n) { void im.offsetWidth; im.classList.add("on"); } }); dots.forEach((d, k) => d.classList.toggle("on", k === n)); };
  dots.forEach((d, k) => d.addEventListener("click", () => show(k)));
  if (!still) setInterval(() => { if (!document.hidden) show((i + 1) % imgs.length); }, 5500);
})();

/* ---------- scroll parallax for photo bands ---------- */
(function () {
  const els = $$("[data-par]"); if (!els.length || still) return;
  const upd = () => els.forEach(el => { const r = el.parentElement.getBoundingClientRect(); if (r.bottom < -100 || r.top > innerHeight + 100) return; el.style.transform = "translate3d(0," + ((r.top + r.height / 2 - innerHeight / 2) * -0.14).toFixed(1) + "px,0) scale(1.18)"; });
  addEventListener("scroll", upd, { passive: true }); addEventListener("resize", upd); upd();
})();

/* ---------- expert services showcase ---------- */
(function () {
  const root = $("#expert-services"); if (!root) return;
  const btns = $$(".xs-list button", root), panes = $$(".xs-pane", root); let i = 0;
  const show = n => { i = n; btns.forEach((b, k) => b.classList.toggle("on", k === n)); panes.forEach((p, k) => p.classList.toggle("on", k === n)); };
  btns.forEach((b, k) => { b.addEventListener("click", () => show(k)); b.addEventListener("mouseenter", () => { if (matchMedia("(hover:hover)").matches) show(k); }); });
  // the progress bar of the open item drives the slideshow; hovering pauses it (CSS)
  root.addEventListener("animationend", e => { if (e.animationName === "xsbar") show((i + 1) % panes.length); });
})();
