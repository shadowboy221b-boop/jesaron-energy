/* ====== CLIENT DETAILS: edit only this block ====== */
const SITE = {
  phone: "919360721393",          // WhatsApp / call number with country code, digits only, e.g. "919876543210"
  email: "",            // e.g. "info@jesaronenergy.com"
  area: "Tamil Nadu"    // service area shown in the contact box
};
/* =================================================== */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

$("#yr").textContent = new Date().getFullYear();

// scroll progress bar
const prog = $("#progress");
addEventListener("scroll", () => {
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
const ph = $("[data-phone]"), ml = $("[data-mail]");
if (SITE.phone) { ph.textContent = "+" + SITE.phone.replace(/^(\d{2})(\d+)$/, "$1 $2"); ph.href = "tel:+" + SITE.phone; }
if (SITE.email) { ml.textContent = SITE.email; ml.href = "mailto:" + SITE.email; } else ml.closest("li").hidden = true;
$("[data-area]").textContent = SITE.area;

/* ---------- hero scene: build roof panels ---------- */
(function panels() {
  const g = $("#panels"), NS = "http://www.w3.org/2000/svg";
  const R = 2, C = 6, top = 182, bot = 252, tl = 312, tr = 668, bl = 222, br = 758;
  const lerp = (a, b, t) => a + (b - a) * t;
  const pt = (r, c) => { const t = r / R; return [lerp(lerp(tl, tr, c / C), lerp(bl, br, c / C), t), lerp(top, bot, t)]; };
  let n = 0;
  for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
    const e = .07, pts = [[r + e, c + e], [r + e, c + 1 - e], [r + 1 - e, c + 1 - e], [r + 1 - e, c + e]].map(([a, b]) => pt(a, b).map(v => v.toFixed(1)).join(",")).join(" ");
    const p = document.createElementNS(NS, "polygon");
    p.setAttribute("points", pts); p.setAttribute("class", "panel");
    p.style.animationDelay = (1.2 + n * .12) + "s";
    g.appendChild(p);
    const s = document.createElementNS(NS, "polygon");
    s.setAttribute("points", pts); s.setAttribute("class", "pshine");
    s.style.animationDelay = (3 + (n % C) * .18 + Math.floor(n / C) * .5) + "s";
    g.appendChild(s);
    n++;
  }
})();

// live generation illustration + mouse parallax
const kwEl = $("#liveKw"), uEl = $("#liveU");
let units = 0;
setInterval(() => {
  const kw = 3 + Math.sin(Date.now() / 2300) * .35 + Math.random() * .08;
  kwEl.textContent = kw.toFixed(1);
  units += kw / 3600 * 2;
  uEl.textContent = units.toFixed(3) + " kWh";
}, 2000);
if (!still) {
  const hero = $("#hero"), sun = $("#sun"), g1 = $(".g1"), g2 = $(".g2");
  hero.addEventListener("pointermove", e => {
    const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
    sun.style.translate = `${x * 22}px ${y * 14}px`;
    g1.style.translate = `${x * 40}px ${y * 30}px`;
    g2.style.translate = `${-x * 40}px ${-y * 30}px`;
  });
}

/* ---------- floating golden motes (canvas) ---------- */
(function motes() {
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
      ctx.fillStyle = "#f0d28c"; ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 6.283); ctx.fill();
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
  calc();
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
  unitsIn.style.background = `linear-gradient(90deg,#c99a4b ${pct}%,#e9dfca ${pct}%)`;
}
unitsIn.addEventListener("input", calc);
calc();
$("#calcCta").addEventListener("click", () => {
  $("#enq [name=usage]").value = unitsIn.value + " units/month";   // goes to WhatsApp, kept in English
});

/* ---------- enquiry form -> WhatsApp ---------- */
$("#enq").addEventListener("submit", e => {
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
