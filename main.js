/* scroll throttle: every scroll handler runs at most once per frame */
(function () {
  const add = window.addEventListener.bind(window);
  window.addEventListener = function (type, fn, opts) {
    if (type !== "scroll" || typeof fn !== "function") return add(type, fn, opts);
    let q = 0;
    return add(type, function (e) { if (q) return; q = requestAnimationFrame(() => { q = 0; fn.call(this, e); }); }, opts);
  };
  /* while the page is scrolling, pause the endless decorative animations */
  let to = 0, on = false;
  add("scroll", () => {
    if (!on) { on = true; document.documentElement.classList.add("scrolling"); }
    clearTimeout(to); to = setTimeout(() => { on = false; document.documentElement.classList.remove("scrolling"); }, 160);
    document.documentElement.classList.toggle("hero-off", scrollY > innerHeight * 0.85);
  }, { passive: true });
})();

/* ====== CLIENT DETAILS: edit only this block ====== */
const SITE = {
  phone: "917904724241",          // WhatsApp / call number with country code, digits only, e.g. "919876543210"
  phone2: "",   // second call number
  email: "",            // e.g. "info@jesaronenergy.com"
  area: "Tamil Nadu"    // service area shown in the contact box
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
$$("[data-phone2]").forEach(p => { if (SITE.phone2) { p.textContent = "+" + SITE.phone2.replace(/^(\d{2})(\d+)$/, "$1 $2"); p.href = "tel:+" + SITE.phone2; } else if (p.closest("li")) { p.closest("li").hidden = true; } else { p.textContent = "Call us"; p.href = "tel:+" + SITE.phone; } });
$$("[data-mail]").forEach(ml => { if (SITE.email) { ml.textContent = SITE.email; ml.href = "mailto:" + SITE.email; } else ml.closest("li").hidden = true; });
$$("[data-wa]").forEach(a => { if (SITE.phone) { a.href = "https://wa.me/" + SITE.phone; a.target = "_blank"; a.rel = "noopener"; } });
$$("[data-area]").forEach(el => el.textContent = SITE.area);

/* ---------- hero: live numbers, parallax, magnetic buttons ---------- */
const kwEl = $("#liveKw"), uEl = $("#liveU");
let units = 0;
if (kwEl) setInterval(() => {
  const kw = 3 + Math.sin(Date.now() / 2300) * .35 + Math.random() * .08;
  kwEl.textContent = kw.toFixed(1);
}, 2000);
if (uEl) { const t0 = performance.now(); const run = t => { const k = Math.min(1, (t - t0 - (document.documentElement.classList.contains("intro-on") ? 2600 : 1400)) / 2200); uEl.textContent = (14.2 * (1 - Math.pow(1 - Math.max(0, k), 3))).toFixed(1); if (k < 1) requestAnimationFrame(run); }; requestAnimationFrame(run); }
(function () {
  const hero = $("#hero"); if (!hero || still) return;
  let tx = 0, ty = 0, cx = 0, cy = 0;
  hero.addEventListener("pointermove", e => { const b = hero.getBoundingClientRect(); tx = (e.clientX - b.left) / b.width - .5; ty = (e.clientY - b.top) / b.height - .5; });
  hero.addEventListener("pointerleave", () => { tx = ty = 0; });
  addEventListener("scroll", () => hero.style.setProperty("--sy", Math.min(scrollY, 900)), { passive: true });
  let busy = false;
  const tick = () => {
    cx += (tx - cx) * .08; cy += (ty - cy) * .08;
    hero.style.setProperty("--px", cx.toFixed(3)); hero.style.setProperty("--py", cy.toFixed(3));
    if (Math.abs(tx - cx) > .002 || Math.abs(ty - cy) > .002) requestAnimationFrame(tick); else busy = false;
  };
  const kick = () => { if (!busy) { busy = true; requestAnimationFrame(tick); } };
  hero.addEventListener("pointermove", kick); hero.addEventListener("pointerleave", kick);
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
$$(".foot-grid>div,.card,.why div,.faq details,.calc,.docs,.form,.head,.day-grid>div:first-child").forEach(el => el.classList.add("rv"));
/* extra motion: sides, zoom and stagger */
$$(".about-copy,.lv-grid>div:first-child,.gl-box>div:first-child,.sub>div:first-child,.pr-grid>div:first-child").forEach(el => el.classList.add("rv","rv-l"));
$$(".about-photo,.lv-grid>div:last-child,.sub>div:last-child,.cine-list,.trail-key").forEach(el => el.classList.add("rv","rv-r"));
$$(".cine-stage,.hshk,.vid,.gl-box,.quote .qtext").forEach(el => el.classList.add("rv","rv-z"));
$$(".pr-list li,.trail-list li,.sol .card,.parts .card,.cine-item,.prodlist li,.ticks li,.fl-card").forEach((el, i) => { el.classList.add("rv"); el.style.setProperty("--i", (i % 6)); });
$$(".cards,.why,.faq").forEach(wrap => [...wrap.children].forEach((c, i) => c.style.setProperty("--i", i)));
$$(".steps li").forEach((li, i) => li.style.setProperty("--i", i));
$$(".steps span").forEach((s, i) => s.style.setProperty("--i", i));
const io = new IntersectionObserver(es => es.forEach(x => {
  if (!x.isIntersecting) return;
  const el = x.target; el.classList.add("in"); io.unobserve(el);
  if (el.dataset.count) countUp(el);
}), { threshold: .18 });
$$(".rv,.chart,.steps,[data-count]").forEach(el => io.observe(el));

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

/* ---------- fill headings follow scroll ---------- */
(function () {
  const els = $$(".fillhead"); if (!els.length) return;
  if (still) return;
  const upd = () => els.forEach(el => { const r = el.getBoundingClientRect(); const p = Math.min(1, Math.max(0, (innerHeight * 0.92 - r.top) / (innerHeight * 0.5))); el.style.setProperty("--p", p.toFixed(3)); });
  addEventListener("scroll", upd, { passive: true }); addEventListener("resize", upd); upd();
})();

/* ---------- handshake replay ---------- */
(function () {
  const hs = $("#hshk"); if (!hs) return;
  let timer, on = false;
  const play = () => { hs.classList.remove("in"); void hs.offsetWidth; hs.classList.add("in"); };
  const check = () => {
    const r = hs.getBoundingClientRect(), vis = r.top < innerHeight * 0.75 && r.bottom > innerHeight * 0.25;
    if (vis && !on) { on = true; play(); if (!still) timer = setInterval(play, 8000); }
    else if (!vis && on) { on = false; clearInterval(timer); }
  };
  addEventListener("scroll", check, { passive: true }); addEventListener("resize", check); check();
})();


/* ---------- energy flow ---------- */
(function () {
  const rail = $("#flRail"); if (!rail) return;
  const st = [...rail.querySelectorAll(".fl-st")], out = $("#flKwh");
  let n = 0, timer, on = false;
  const show = () => {
    st.forEach((s, i) => s.classList.toggle("lit", i < n));
    const f = n <= 1 ? 0 : Math.min(n - 1, st.length - 1) / (st.length - 1) * 100;
    rail.style.setProperty("--fw", f * 0.8 + "%"); rail.style.setProperty("--fh", f * 0.9 + "%");
    if (out) out.textContent = (n >= st.length ? 14.2 : n >= 4 ? 9.6 : n >= 3 ? 4.8 : 0).toFixed(1);
  };
  const tick = () => { n = n >= st.length + 2 ? 0 : n + 1; show(); };
  const check = () => {
    const r = rail.getBoundingClientRect(), vis = r.top < innerHeight * 0.8 && r.bottom > innerHeight * 0.2;
    if (vis && !on) { on = true; if (still) { n = st.length; show(); } else { n = 0; show(); timer = setInterval(tick, 1100); } }
    else if (!vis && on && !still) { on = false; clearInterval(timer); }
  };
  addEventListener("scroll", check, { passive: true }); addEventListener("resize", check); check();
})();

/* ---------- motion v3 ---------- */
(function () {
  if (still) return;
  const cur = [...document.querySelectorAll(".about-photo,.hshk-photo,.collage img,.intro-photo,.fig")];
  cur.forEach(e => e.classList.add("cur"));
  const mh = [...document.querySelectorAll(".sec h2,.fl-head h2")];
  mh.forEach(e => e.classList.add("mh"));
  const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), { threshold: 0.2 });
  [...cur, ...mh].forEach(e => io.observe(e));
  setTimeout(() => [...cur, ...mh].forEach(e => e.classList.add("in")), 6000);
})();

/* ---------- hero v5: sun-path dial ---------- */
(function () {
  const root = $("#sundial"); if (!root) return;
  const prog = $("#sdProg"), sunC = $("#sdSunC"), halo = $("#sdHalo"), rays = $("#sdRays"), kwE = $("#sdKw"), uE = $("#sdU"), lab = $("#sdLab"), pan = $("#sdPanels");
  const bars = [...root.querySelectorAll(".sd-bars i")];
  let P = ""; for (let i = 0; i < 9; i++) P += `<rect class="sd-p" x="${112 + i * 20}" y="184" width="17" height="9" rx="1.5" transform="skewX(-12)"/>`;
  pan.innerHTML = P; const pr = [...pan.children];
  let R = ""; for (let i = 0; i < 12; i++) { const a = i * 30 * Math.PI / 180; R += `<line x1="${Math.cos(a) * 20}" y1="${Math.sin(a) * 20}" x2="${Math.cos(a) * 29}" y2="${Math.sin(a) * 29}"/>`; } rays.innerHTML = R;
  const ta = document.documentElement.lang === "ta";
  const NAMES = ta ? ["விடியல்", "காலை", "நண்பகல்", "மாலை", "சூரிய அஸ்தமனம்"] : ["Sunrise", "Morning", "Noon", "Afternoon", "Sunset"];
  const skyAt = t => { const a = Math.sin(Math.PI * t); return `linear-gradient(180deg,rgba(${Math.round(255 - 150 * a)},${Math.round(130 + 40 * a)},${Math.round(70 + 150 * a)},.38),transparent 80%)`; };
  let lastOn = -1, t = 0.08, manual = false, last = performance.now(), back = null;
  const draw = () => {
    const ang = Math.PI * (1 - t), x = 200 + 170 * Math.cos(ang), y = 180 - 170 * Math.sin(ang);
    const e = Math.sin(Math.PI * t), kw = 3.4 * Math.pow(e, 1.15), units = 14.2 * (1 - Math.cos(Math.PI * t)) / 2;
    prog.style.strokeDashoffset = 100 - t * 100;
    sunC.setAttribute("cx", x); sunC.setAttribute("cy", y); halo.setAttribute("cx", x); halo.setAttribute("cy", y);
    rays.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(t * 720).toFixed(0)})`);
    const k1 = kw.toFixed(1), u1 = units.toFixed(1), nm = NAMES[Math.min(4, Math.floor(t * 5))];
    if (kwE.textContent !== k1) kwE.textContent = k1; if (uE.textContent !== u1) uE.textContent = u1; if (lab.textContent !== nm) lab.textContent = nm;
    const on = Math.round(e * pr.length); if (on !== lastOn) { lastOn = on; pr.forEach((p, i) => p.classList.toggle("on", i < on)); }
    if ((fr % 3) === 0) bars.forEach((b, i) => b.style.setProperty("--lv", Math.max(14, Math.min(100, e * 100 * (0.55 + i * 0.15))).toFixed(0) + "%"));
    if ((fr++ % 6) === 0) { root.style.setProperty("--sx", (x / 4) + "%"); root.style.setProperty("--sy", (y / 2.16) + "%"); root.style.setProperty("--sky", skyAt(t)); }
  };
  let vis = true, fr = 0, sTxt = ""; if (root.closest("html").classList.contains("lite")) { t = 0.5; }
  new IntersectionObserver(es => { vis = es[0].isIntersecting; }, { threshold: 0 }).observe(root);
  draw(); if (still) { t = 0.5; draw(); return; }
  root.addEventListener("pointermove", ev => { const r = root.getBoundingClientRect(); t = Math.max(0.02, Math.min(0.98, (ev.clientX - r.left) / r.width)); manual = true; clearTimeout(back); back = setTimeout(() => manual = false, 2500); draw(); });
  const loop = now => { requestAnimationFrame(loop); if (!vis || document.hidden || document.documentElement.classList.contains("scrolling") || document.documentElement.classList.contains("hero-off") || document.documentElement.classList.contains("lite")) { last = now; return; } if (now - last < 33) return; const dt = (now - last) / 1000; last = now; if (!manual) { t += dt / 18; if (t > 0.98) t = 0.02; draw(); } };
  requestAnimationFrame(loop);
})();

/* ---------- lite mode: manual only (?lite=1 on, ?lite=0 off) ---------- */
(function () {
  const root = document.documentElement, q = new URLSearchParams(location.search).get("lite");
  const set = on => { root.classList.toggle("lite", on); if (on) document.querySelectorAll("svg").forEach(s => { try { s.pauseAnimations(); } catch (e) { } }); };
  if (q === "1" || q === "0") { try { localStorage.setItem("lite2", q); } catch (e) { } set(q === "1"); return; }
  let saved = null; try { saved = localStorage.getItem("lite2"); } catch (e) { }
  if (saved === "1") set(true);
})();


/* ---------- pause off-screen SVG (SMIL) animations ---------- */
(function () {
  const svgs = [...document.querySelectorAll("svg")].filter(s => s.querySelector("animate,animateTransform,animateMotion,set"));
  if (!svgs.length || !("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver(es => es.forEach(e => { try { e.isIntersecting ? e.target.unpauseAnimations() : e.target.pauseAnimations(); } catch (x) { } }), { rootMargin: "80px" });
  svgs.forEach(s => io.observe(s));
})();

/* ---------- safety: anything already scrolled past is always shown ---------- */
(function () {
  let pend = [...document.querySelectorAll(".rv,.cur,.mh")];
  const sweep = () => {
    pend = pend.filter(e => {
      if (e.classList.contains("in")) return false;
      if (e.getBoundingClientRect().top < innerHeight * 0.92) { e.classList.add("in"); return false; }
      return true;
    });
  };
  addEventListener("scroll", sweep, { passive: true }); addEventListener("load", () => setTimeout(sweep, 400));
})();

/* ---------- animated solar background for dark sections ---------- */
(function () {
  const secs = [...document.querySelectorAll("#flow,#day")]; if (!secs.length) return;
  const tb = (side, h, sp) => `<div class="fb-tb" style="${side}"><svg width="${h * .62}" height="${h}" viewBox="0 0 100 160"><path d="M47 40h6l4 120H43z" fill="currentColor"/><g class="bl" style="--sp:${sp}s"><path d="M50 40L46-8c0-4 8-4 8 0z" fill="currentColor"/><path d="M50 40l41 24c3 2 0 8-4 6z" fill="currentColor"/><path d="M50 40L9 64c-3 2 0 8 4 6z" fill="currentColor"/></g><circle cx="50" cy="40" r="4" fill="currentColor"/></svg></div>`;
  let p = ""; for (let i = 0; i < 9; i++) p += `<i class="fb-p" style="left:${6 + i * 11}%;--d:${8 + (i % 4) * 2}s;--dl:${-i * 1.4}s;--dx:${(i % 2 ? 1 : -1) * (14 + i * 3)}px"></i>`;
  const html = `<div class="fl-bg" aria-hidden="true"><i class="fb-sun"></i><i class="fb-rays"></i><div class="fb-floor"><i></i><b></b></div>${tb("left:4%", 190, 11)}${tb("left:15%", 120, 8)}${tb("right:5%", 160, 9)}${p}</div>`;
  const photoHtml = `<div class="fl-bg fl-photo" aria-hidden="true"><img src="/images/flow-sunset.webp" alt="" width="1920" height="1081" loading="lazy"><i class="fp-shade"></i><i class="fp-sun"></i><b class="fp-sweep"></b>${p}</div>`;
  secs.forEach(s => { s.classList.add("has-bg"); s.insertAdjacentHTML("afterbegin", s.id === "flow" ? photoHtml : html); });
  if (!("IntersectionObserver" in window)) { secs.forEach(s => s.classList.add("on")); return; }
  const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle("on", e.isIntersecting)), { threshold: 0.05 });
  secs.forEach(s => io.observe(s));
})();


/* ---------- hero energy flow: gentle live numbers ---------- */
(function () {
  const s = $("#efS"), w = $("#efW"), b = $("#efB"); if (!s || !w || !b || still) return;
  let t = 0;
  setInterval(() => {
    if (document.hidden || document.documentElement.classList.contains("hero-off") || document.documentElement.classList.contains("scrolling")) return;
    t += 0.5;
    s.textContent = (2.15 + Math.sin(t) * 0.35).toFixed(1);
    w.textContent = (0.35 + Math.sin(t * 1.7 + 1) * 0.15).toFixed(1);
    b.textContent = Math.round(82 + Math.sin(t / 3) * 10);
  }, 1200);
})();


/* ---------- hero scene canvas: sun rays, energy streams, wind turbines, panel rows, birds (ONE layer) ---------- */
(function () {
  const hero = document.querySelector("#hero"); if (!hero || still) return;
  const cv = document.createElement("canvas"); cv.id = "scene"; cv.setAttribute("aria-hidden", "true");
  hero.insertBefore(cv, hero.querySelector(".hero-in")); const ctx = cv.getContext("2d"); if (!ctx) return;
  let W = 0, H = 0, vis = true, mx = -999, my = -999, rgb = "255,217,138", gold = "242,165,22", P = [], glow = null, t = 0, last = 0;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const colours = () => { const s = getComputedStyle(document.documentElement); rgb = s.getPropertyValue("--glow-rgb").trim() || rgb; gold = s.getPropertyValue("--gold-rgb").trim() || gold; makeGlow(); };
  const makeGlow = () => { const r = Math.max(160, H * 0.55); glow = document.createElement("canvas"); glow.width = glow.height = r * 2; const g = glow.getContext("2d"), gr = g.createRadialGradient(r, r, 0, r, r, r); gr.addColorStop(0, "rgba(" + rgb + ",.75)"); gr.addColorStop(.25, "rgba(" + gold + ",.28)"); gr.addColorStop(1, "rgba(" + gold + ",0)"); g.fillStyle = gr; g.fillRect(0, 0, r * 2, r * 2); };
  const size = () => { const r = hero.getBoundingClientRect(); W = cv.width = Math.round(r.width); H = cv.height = Math.round(r.height); const n = W < 800 ? 50 : 110; P = Array.from({ length: n }, () => mk({})); makeGlow(); };
  const mk = p => { p.x = rnd(0, W); p.y = rnd(0, H); p.s = rnd(.5, 1.5); p.l = rnd(80, 240); p.a = rnd(.25, .7); p.px = p.x; p.py = p.y; return p; };
  size(); colours(); addEventListener("resize", size); addEventListener("themechange", colours);
  hero.addEventListener("pointermove", e => { const r = hero.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; });
  hero.addEventListener("pointerleave", () => { mx = my = -999; });
  new IntersectionObserver(es => { vis = es[0].isIntersecting; }, { threshold: 0 }).observe(hero);
  const turbine = (x, base, h, ang, a) => {
    ctx.save(); ctx.translate(x, base); ctx.fillStyle = "rgba(6,12,26," + a + ")";
    ctx.beginPath(); ctx.moveTo(-2.2, 0); ctx.lineTo(2.2, 0); ctx.lineTo(1, -h); ctx.lineTo(-1, -h); ctx.closePath(); ctx.fill();
    ctx.translate(0, -h);
    for (let i = 0; i < 3; i++) { ctx.save(); ctx.rotate(ang + i * 2.094); ctx.beginPath(); ctx.moveTo(-1.6, 0); ctx.lineTo(1.6, 0); ctx.lineTo(.5, -h * .52); ctx.lineTo(-.5, -h * .52); ctx.closePath(); ctx.fill(); ctx.restore(); }
    ctx.beginPath(); ctx.arc(0, 0, 3, 0, 6.283); ctx.fill(); ctx.restore();
  };
  const bird = (x, y, s, f) => { ctx.beginPath(); const w = 9 * s, k = Math.sin(f) * 4 * s; ctx.moveTo(x - w, y + k); ctx.quadraticCurveTo(x - w / 2, y - 3 * s, x, y); ctx.quadraticCurveTo(x + w / 2, y - 3 * s, x + w, y + k); ctx.stroke(); };
  const frame = now => {
    requestAnimationFrame(frame);
    if (!vis || document.hidden) return;
    const root = document.documentElement;
    if (root.classList.contains("scrolling") || root.classList.contains("noanim") || root.classList.contains("lite") || root.classList.contains("hero-off")) return;
    if (now - last < 33) return; const dt = Math.min(0.06, (now - last) / 1000); last = now; t += dt;
    ctx.globalCompositeOperation = "destination-out"; ctx.fillStyle = "rgba(0,0,0,.16)"; ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = "source-over";
    const sx = W * 0.64, sy = H * 0.5, pul = 1 + Math.sin(t * 1.3) * .05;
    if (glow) { const gs = glow.width * pul; ctx.globalAlpha = .26; ctx.drawImage(glow, sx - gs / 2, sy - gs / 2, gs, gs); ctx.globalAlpha = 1; }
    // slow rotating sun rays
    ctx.save(); ctx.translate(sx, sy); ctx.rotate(t * .06); ctx.fillStyle = "rgba(" + rgb + ",.03)";
    for (let i = 0; i < 18; i++) { ctx.rotate(.349); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(W, -26); ctx.lineTo(W, 26); ctx.closePath(); ctx.fill(); }
    ctx.restore();
    // energy streams swirling into the sun
    ctx.lineWidth = 1.2; ctx.lineCap = "round"; ctx.globalCompositeOperation = "lighter";
    for (const p of P) {
      const dx = sx - p.x, dy = sy - p.y, d = Math.hypot(dx, dy) + 1, k = Math.min(1, 380 / d);
      let vx = (dx / d) * .5 * k + (-dy / d) * 1.5 * k + Math.sin(p.y * .01 + t) * .4, vy = (dy / d) * .5 * k + (dx / d) * 1.5 * k + Math.cos(p.x * .01 + t) * .3;
      const md = Math.hypot(p.x - mx, p.y - my); if (md < 140) { const f = (1 - md / 140) * 3; vx += (p.x - mx) / md * f; vy += (p.y - my) / md * f; }
      p.px = p.x; p.py = p.y; p.x += vx * p.s * 1.4; p.y += vy * p.s * 1.4; p.l--;
      ctx.strokeStyle = "rgba(" + rgb + "," + (p.a * (.35 + k * .65)).toFixed(2) + ")"; ctx.beginPath(); ctx.moveTo(p.px, p.py); ctx.lineTo(p.x, p.y); ctx.stroke();
      if (p.l <= 0 || d < 14 || p.x < -10 || p.x > W + 10 || p.y < -10 || p.y > H + 10) mk(p);
    }
    ctx.globalCompositeOperation = "source-over";
    // wind turbines on the horizon
    const hz = H * 0.8; if (W > 760) { turbine(W * .86, hz, H * .26, t * 1.1, .62); turbine(W * .74, hz + 4, H * .18, t * 1.5 + 1, .5); turbine(W * .93, hz + 8, H * .13, t * 1.9 + 2, .4); }
    // panel rows on the ground with a light wave
    ctx.lineWidth = 1;
    for (let r = 0; r < 6; r++) {
      const y = H * (.84 + r * .034), spread = 1 + r * .5; ctx.strokeStyle = "rgba(" + rgb + "," + (.1 + r * .03) + ")";
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
      const n = 16; for (let i = 0; i <= n; i++) { const x = W * i / n; ctx.beginPath(); ctx.moveTo(W / 2 + (x - W / 2) * (1 + r * .09), y); ctx.lineTo(W / 2 + (x - W / 2) * (1 + (r + 1) * .09), y + H * .034); ctx.stroke(); }
    }
    const wv = ((t * .35) % 1.6) - .3; const g = ctx.createLinearGradient(W * (wv - .18), 0, W * (wv + .18), 0); g.addColorStop(0, "rgba(" + gold + ",0)"); g.addColorStop(.5, "rgba(" + gold + ",.16)"); g.addColorStop(1, "rgba(" + gold + ",0)");
    ctx.fillStyle = g; ctx.fillRect(0, H * .84, W, H * .2);
    // birds
    ctx.strokeStyle = "rgba(8,14,30,.7)"; ctx.lineWidth = 1.6;
    for (let i = 0; i < 3; i++) { const bx = ((t * (22 + i * 7) + i * 330) % (W + 160)) - 80; bird(bx, H * (.16 + i * .06) + Math.sin(t * 1.4 + i) * 12, .8 + i * .15, t * 9 + i); }
  };
  requestAnimationFrame(frame);
})();


/* ---------- hero lead form -> WhatsApp ---------- */
$("#lead")?.addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target; let ok = true;
  ["name", "phone", "area"].forEach(n => { const el = f.elements[n], bad = !el.value.trim(); el.classList.toggle("bad", bad); if (bad) ok = false; });
  if (!ok) return;
  if (!SITE.phone) { alert("WhatsApp number is not set yet. Please call us directly."); return; }
  const bill = f.querySelector('input[name="bill"]:checked');
  const msg = ["Hi Jesaron Energy, I want a free site visit.", "Name: " + f.name.value.trim(), "Phone: " + f.phone.value.trim(), bill ? "Monthly EB bill: " + bill.value : "", "Town / PIN: " + f.area.value.trim()].filter(Boolean).join("\n");
  window.open(waBase + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
});

/* ---------- Home / logo / "back to top" links always scroll to the very top ---------- */
document.addEventListener("click", e => {
  const a = e.target.closest && e.target.closest('a[href="#top"]'); if (!a) return;
  e.preventDefault();
  document.documentElement.classList.remove("menu-open");
  const m = document.getElementById("links"); if (m) m.classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
  setTimeout(() => { if (window.scrollY > 2) window.scrollTo({ top: 0, behavior: "instant" }); }, 1500);
  try { history.replaceState(null, "", location.pathname + location.search); } catch (x) { }
});

/* click-to-play videos: nothing downloads until the visitor taps play */
document.querySelectorAll(".vid-box").forEach(function(b){var v=b.querySelector("video"),p=b.querySelector(".vid-play");if(!v||!p)return;
p.addEventListener("click",function(){b.classList.add("on");v.play();});
v.addEventListener("play",function(){b.classList.add("on");document.querySelectorAll(".vid-box video").forEach(function(o){if(o!==v)o.pause()})});});

/* cinematic video: tap thumbnail to switch clip, nothing loads until play */
(function(){var v=document.getElementById("cineVid");if(!v)return;var f=v.parentNode,p=document.getElementById("cinePlay"),tag=document.getElementById("cineTag"),items=document.querySelectorAll(".cine-item");
function go(){f.classList.add("playing");v.play();}
p.addEventListener("click",go);
v.addEventListener("play",function(){f.classList.add("playing");});
items.forEach(function(it){it.addEventListener("click",function(){items.forEach(function(o){o.classList.remove("on")});it.classList.add("on");var n=it.getAttribute("data-v");v.poster="/video/"+n+".jpg";v.src="/video/"+n+".mp4";tag.textContent=it.getAttribute("data-t");f.classList.remove("playing");v.load();go();});});
})();

/* official WhatsApp glyph on every WhatsApp button */
(function(){var D="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z";
var f=document.querySelector("#waFloat svg path");if(f){f.setAttribute("d",D);f.parentNode.setAttribute("width","30");f.parentNode.setAttribute("height","30");}
document.querySelectorAll("[data-wa]").forEach(function(a){if(a.querySelector(".wa-ic"))return;a.insertAdjacentHTML("afterbegin",'<svg class="wa-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="'+D+'"/></svg>');a.classList.add("has-wa");});})();

/* phone: language + colour buttons stay visible in the top bar (not hidden inside the menu) */
(function(){var burger=document.querySelector(".nav .burger"),lang=document.getElementById("lang");if(!burger||!lang||document.querySelector(".nav-quick"))return;
var q=document.createElement("div");q.className="nav-quick";
var l=document.createElement("button");l.type="button";l.className="lang lang-top";l.textContent=lang.textContent;l.setAttribute("aria-label","Change language");
l.addEventListener("click",function(e){e.stopPropagation();lang.click();});
new MutationObserver(function(){l.textContent=lang.textContent;}).observe(lang,{childList:true,characterData:true,subtree:true});
var t=document.createElement("button");t.type="button";t.className="qtheme";t.setAttribute("aria-label","Change colour theme");
t.innerHTML='<svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.8 1.8-1.7 0-.5-.2-.9-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1 .8-1.7 1.8-1.7H17a4 4 0 0 0 4-4C21 6.6 17 3 12 3z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7.5" r="1"/><circle cx="14.5" cy="7.5" r="1"/></svg>';
t.addEventListener("click",function(e){e.stopPropagation();var b=document.querySelector(".themer .tbtn");if(b)b.click();});
q.appendChild(l);q.appendChild(t);burger.parentNode.insertBefore(q,burger);})();

/* phone menu: Services / Products open and close on tap, and the menu scrolls */
(function(){var burger=document.querySelector(".nav .burger");if(!burger)return;
document.querySelectorAll(".nav .dd-t").forEach(function(t){t.addEventListener("click",function(e){
 if(getComputedStyle(burger).display==="none")return;
 e.preventDefault();e.stopPropagation();var d=t.closest(".dd");var was=d.classList.contains("open");
 document.querySelectorAll(".nav .dd.open").forEach(function(o){o.classList.remove("open")});
 if(!was)d.classList.add("open");});});})();


/* subsidy countdown: ticks every second, hides itself after the date */
(function(){var box=document.getElementById("hurry");if(!box)return;var end=new Date(box.getAttribute("data-end")).getTime();if(isNaN(end))return;
var ids={d:["hu-d","hu-d-r"],h:["hu-h","hu-h-r"],m:["hu-m","hu-m-r"],s:["hu-s","hu-s-r"]};
function set(k,val,max){var n=document.getElementById(ids[k][0]),r=document.getElementById(ids[k][1]);if(n)n.textContent=String(val).padStart(k==="d"?1:2,"0");if(r)r.style.strokeDashoffset=String(100-Math.min(100,val/max*100));}
function tick(){var ms=end-Date.now();if(ms<=0){box.classList.add("over");return;}
var s=Math.floor(ms/1000),d=Math.floor(s/86400),hh=Math.floor(s%86400/3600),mm=Math.floor(s%3600/60),ss=s%60;
set("d",d,365);set("h",hh,24);set("m",mm,60);set("s",ss,60);}
var hm=document.querySelector(".hero-mini");
function mini(){if(!hm)return;var ms=Math.max(0,end-Date.now()),s=Math.floor(ms/1000),v={d:Math.floor(s/86400),h:Math.floor(s%86400/3600),m:Math.floor(s%3600/60),s:s%60};for(var k in v){var n=hm.querySelector("[data-hm="+k+"]");if(n)n.textContent=String(v[k]).padStart(k==="d"?1:2,"0");}if(ms<=0)hm.style.display="none";}
mini();
tick();setInterval(function(){if(!document.hidden){tick();mini();}},1000);})();


/* background video of the watch section: loads only when visible, pauses off-screen, stays silent */
(function(){var v=document.getElementById("cineBg");if(!v)return;var sec=v.closest("section");
var save=navigator.connection&&navigator.connection.saveData;if(save){v.style.display="none";return;}
var loaded=false,main=document.getElementById("cineVid");
function load(){if(loaded)return;loaded=true;var s=v.querySelector("source");if(s&&s.dataset.src){s.src=s.dataset.src;v.load();}}
function go(){if(document.documentElement.classList.contains("noanim"))return;load();var p=v.play();if(p&&p.catch)p.catch(function(){});}
if("IntersectionObserver"in window){new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){if(!(main&&!main.paused))go();}else v.pause();});},{threshold:.15}).observe(sec);}else go();
if(main){main.addEventListener("play",function(){v.pause();});main.addEventListener("pause",function(){if(sec.getBoundingClientRect().top<innerHeight&&sec.getBoundingClientRect().bottom>0)go();});}
})();


/* explore viewer: drag to pan, zoom, auto look-around, tap + points */
(function(){var view=document.getElementById("trView"),layer=document.getElementById("trLayer");if(!view||!layer)return;
var img=layer.querySelector("img"),cards=view.querySelectorAll(".tr-card"),pins=view.querySelectorAll(".tr-pin");
var z=1,minZ=1,maxZ=3,x=0,y=0,vw=0,vh=0,iw=0,ih=0,auto=false,dir=1,raf=0,drag=null,moved=0;
function size(){vw=view.clientWidth;vh=view.clientHeight;iw=vw*z;ih=iw*(img.naturalHeight&&img.naturalWidth?img.naturalHeight/img.naturalWidth:1.341);layer.style.width=iw+"px";layer.style.height=ih+"px";clamp();}
function clamp(){x=Math.min(0,Math.max(vw-iw,x));y=Math.min(0,Math.max(vh-ih,y));layer.style.transform="translate("+x+"px,"+y+"px)";}
function focusAt(px,py){x=vw/2-px/100*iw;y=vh/2-py/100*ih;clamp();}
function zoomTo(nz){var cx=(vw/2-x)/iw,cy=(vh/2-y)/ih;z=Math.min(maxZ,Math.max(minZ,nz));iw=vw*z;ih=iw*(img.naturalHeight&&img.naturalWidth?img.naturalHeight/img.naturalWidth:1.341);layer.style.width=iw+"px";layer.style.height=ih+"px";x=vw/2-cx*iw;y=vh/2-cy*ih;clamp();}
function show(i){cards.forEach(function(c){c.hidden=String(c.getAttribute("data-i"))!==String(i);});pins.forEach(function(p){p.classList.toggle("on",String(p.getAttribute("data-i"))===String(i));});}
var tw=0;function ratio(){return img.naturalHeight&&img.naturalWidth?img.naturalHeight/img.naturalWidth:1.341;}
function tween(nz,px,py){cancelAnimationFrame(tw);nz=Math.min(maxZ,Math.max(minZ,nz));var z0=z,x0=x,y0=y,iw1=vw*nz,ih1=iw1*ratio(),x1=Math.min(0,Math.max(vw-iw1,vw/2-px/100*iw1)),y1=Math.min(0,Math.max(vh-ih1,vh/2-py/100*ih1)),t0=0,D=780;
function step(t){if(!t0)t0=t;var k=Math.min(1,(t-t0)/D),e=1-Math.pow(1-k,3);z=z0+(nz-z0)*e;iw=vw*z;ih=iw*ratio();x=x0+(x1-x0)*e;y=y0+(y1-y0)*e;layer.style.width=iw+"px";layer.style.height=ih+"px";layer.style.transform="translate("+x+"px,"+y+"px)";if(k<1)tw=requestAnimationFrame(step);else clamp();}
tw=requestAnimationFrame(step);}
function stop(){auto=false;cancelAnimationFrame(raf);cancelAnimationFrame(tw);var b=view.querySelector('[data-tr=auto]');if(b)b.classList.remove("on");}
function loop(){if(!auto)return;x+=dir*.35;if(x>=0){x=0;dir=-1;}if(x<=vw-iw){x=vw-iw;dir=1;}layer.style.transform="translate("+x+"px,"+y+"px)";raf=requestAnimationFrame(loop);}
view.addEventListener("pointerdown",function(e){if(e.target.closest(".tr-tools,.tr-card,.tr-pin"))return;stop();drag={px:e.clientX,py:e.clientY,x:x,y:y};moved=0;view.classList.add("drag");try{view.setPointerCapture(e.pointerId);}catch(_){}});
view.addEventListener("pointermove",function(e){if(!drag)return;var dx=e.clientX-drag.px,dy=e.clientY-drag.py;moved=Math.max(moved,Math.abs(dx)+Math.abs(dy));x=drag.x+dx;y=drag.y+dy;clamp();});
function up(){drag=null;view.classList.remove("drag");}
view.addEventListener("pointerup",up);view.addEventListener("pointercancel",up);
view.addEventListener("click",function(e){var p=e.target.closest(".tr-pin");if(p&&moved<6){var i=p.getAttribute("data-i");stop();var hs=pins[i];if(hs.classList.contains("on")){show(-1);tween(1,50,50);}else{show(i);tween(2.5,parseFloat(hs.style.left),parseFloat(hs.style.top));}}});
view.querySelector(".tr-tools").addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;var a=b.getAttribute("data-tr");
if(a==="in")zoomTo(z+.4);else if(a==="out")zoomTo(z-.4);else if(a==="reset"){stop();show(-1);tween(1,50,50);}
else if(a==="auto"){if(auto){stop();}else{if(z<1.3)zoomTo(1.6);auto=true;b.classList.add("on");loop();}}});
view.addEventListener("wheel",function(e){if(!e.ctrlKey)return;e.preventDefault();zoomTo(z+(e.deltaY<0?.2:-.2));},{passive:false});
function init(){size();focusAt(50,50);}
if(img.complete)init();else img.addEventListener("load",init);addEventListener("resize",size);
if("IntersectionObserver"in window)new IntersectionObserver(function(es){if(!es[0].isIntersecting)stop();},{threshold:.1}).observe(view);
})();


/* storm test: wind, rain and lightning sweep over the structure, speed climbs to 190 km/h, structure holds */
(function(){var view=document.getElementById("trView"),btn=document.getElementById("trStorm"),out=document.getElementById("trKmh");if(!view||!btn||!out)return;
var running=false,auto=false;
function run(){if(running)return;running=true;view.classList.remove("holding");view.classList.add("storming");var t0=null,dur=3600;
function step(ts){if(t0===null)t0=ts;var p=Math.min(1,(ts-t0)/dur);out.textContent=Math.round(190*(1-Math.pow(1-p,2.2)));if(p<1)requestAnimationFrame(step);else{out.textContent="190";view.classList.remove("storming");view.classList.add("holding");setTimeout(function(){view.classList.remove("holding");running=false;},3200);}}
requestAnimationFrame(step);}
btn.addEventListener("click",function(e){e.stopPropagation();run();});
if("IntersectionObserver"in window)new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting&&!auto&&!document.documentElement.classList.contains("noanim")){auto=true;setTimeout(run,700);}});},{threshold:.6}).observe(view);
})();


/* About page: start the entrance animations when each group scrolls into view */
(function(){var els=document.querySelectorAll(".ab-go");if(!els.length)return;
if(!("IntersectionObserver"in window)){els.forEach(function(e){e.classList.add("go");});return;}
var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add("go");io.unobserve(x.target);}});},{threshold:.2});
els.forEach(function(e){io.observe(e);});
/* safety net: if the observer is throttled, reveal what is on screen */
var t=setInterval(function(){var left=0;els.forEach(function(e){if(e.classList.contains("go"))return;left++;var r=e.getBoundingClientRect();if(r.top<innerHeight*.85&&r.bottom>0){e.classList.add("go");io.unobserve(e);}});if(!left)clearInterval(t);},500);})();


/* About page Google map: chips jump to a city; it tours the cities by itself until the visitor touches it */
(function(){var f=document.getElementById("gmapFrame");if(!f)return;var card=f.closest(".gmap-card"),frame=f.parentNode,chips=[].slice.call(card.querySelectorAll(".gm-chip"));var cur=0,timer=null,touched=false;
function go(i){cur=i;chips.forEach(function(c,k){c.classList.toggle("on",k===i);});frame.classList.add("swap");f.src=chips[i].getAttribute("data-src");setTimeout(function(){frame.classList.remove("swap");},900);}
chips.forEach(function(c,i){c.addEventListener("click",function(){touched=true;clearInterval(timer);go(i);});});
card.addEventListener("pointerenter",function(){touched=true;clearInterval(timer);});
function start(){if(touched||timer||document.documentElement.classList.contains("noanim"))return;timer=setInterval(function(){if(touched||document.hidden)return;go((cur+1)%chips.length);},6000);}
if("IntersectionObserver"in window)new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting)start();else{clearInterval(timer);timer=null;}});},{threshold:.5}).observe(card);
})();


/* hero background: rising energy sparks */
(function(){var box=document.getElementById("hx2Sparks");if(!box)return;if(document.documentElement.classList.contains("noanim"))return;
var n=window.innerWidth<800?14:28,f=document.createDocumentFragment();
for(var i=0;i<n;i++){var s=document.createElement("i");s.className="hx2-sp";var z=2+Math.random()*4;
s.style.cssText="left:"+(Math.random()*100).toFixed(1)+"%;width:"+z.toFixed(1)+"px;height:"+z.toFixed(1)+"px;--t:"+(7+Math.random()*8).toFixed(1)+"s;--dl:-"+(Math.random()*12).toFixed(1)+"s;--dx:"+((Math.random()-.5)*90).toFixed(0)+"px";f.appendChild(s);}
box.appendChild(f);})();


/* booking popup: shows once per visit, photo on the left, form on the right, closes with X / Esc / outside click */
(function(){var ov=document.getElementById("jpOv");if(!ov)return;var card=ov.querySelector(".jp-card"),form=document.getElementById("jpForm"),KEY="jePopSeen",last=null;
function seen(){try{return sessionStorage.getItem(KEY)==="1";}catch(e){return false;}}
function mark(){try{sessionStorage.setItem(KEY,"1");}catch(e){}}
function open(){if(ov.classList.contains("on"))return;last=document.activeElement;ov.hidden=false;ov.setAttribute("aria-hidden","false");document.body.classList.add("jp-lock");requestAnimationFrame(function(){requestAnimationFrame(function(){ov.classList.add("on");setTimeout(function(){var i=form.querySelector("input");if(i)i.focus({preventScroll:true});},420);});});}
function close(){mark();ov.classList.remove("on");ov.setAttribute("aria-hidden","true");document.body.classList.remove("jp-lock");setTimeout(function(){ov.hidden=true;},400);if(last&&last.focus)try{last.focus({preventScroll:true});}catch(e){}}
document.getElementById("jpClose").addEventListener("click",close);document.getElementById("jpLater").addEventListener("click",close);
ov.addEventListener("click",function(e){if(!card.contains(e.target))close();});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&ov.classList.contains("on"))close();if(e.key==="Tab"&&ov.classList.contains("on")){var f=[].slice.call(ov.querySelectorAll("button,input,select,a[href]")).filter(function(x){return !x.disabled&&x.offsetParent!==null;});if(!f.length)return;var a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus();}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus();}}});
form.addEventListener("submit",function(e){e.preventDefault();var ok=true;["name","phone","area"].forEach(function(n){var el=form.elements[n],bad=!el.value.trim();el.classList.toggle("bad",bad);if(bad)ok=false;});if(!ok)return;
var num=(typeof SITE!=="undefined"&&SITE.phone)?SITE.phone:"917904724241";
var msg=["Hi Jesaron Energy, I want a free site visit.","Name: "+form.name.value.trim(),"Phone: "+form.phone.value.trim(),"Area: "+form.area.value.trim(),"Monthly bill: "+form.bill.value].join("\n");
window.open("https://wa.me/"+num+"?text="+encodeURIComponent(msg),"_blank","noopener");close();});
form.addEventListener("input",function(e){if(e.target.classList)e.target.classList.remove("bad");});
if(!seen()&&!/[?&]nopopup/.test(location.search))setTimeout(open,1400);
window.openBooking=open;
})();
