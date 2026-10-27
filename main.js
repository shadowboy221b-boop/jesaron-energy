/* ====== CLIENT DETAILS: edit only this block ====== */
const SITE = {
  phone: "",            // WhatsApp / call number with country code, digits only, e.g. "919876543210"
  email: "",            // e.g. "info@jesaronenergy.com"
  area: "Tamil Nadu"    // service area shown in the contact box
};
/* =================================================== */

const $ = (s, r = document) => r.querySelector(s);

// footer year
$("#yr").textContent = new Date().getFullYear();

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
if (SITE.email) { ml.textContent = SITE.email; ml.href = "mailto:" + SITE.email; }
$("[data-area]").textContent = SITE.area;

// savings calculator
const units = $("#units");
function calc() {
  const u = +units.value;
  const kw = Math.max(1, Math.round(u / 120 * 2) / 2);   // ~120 units per kW per month
  $("#uOut").textContent = u;
  $("#kw").textContent = kw + " kW";
  $("#area").textContent = Math.round(kw * 100) + " sq ft";
  $("#gen").textContent = Math.round(kw * 120);
  const pct = (u - units.min) / (units.max - units.min) * 100;
  units.style.background = `linear-gradient(90deg,#c99a4b ${pct}%,#e9dfca ${pct}%)`;
}
units.addEventListener("input", calc);
calc();
$("#calcCta").addEventListener("click", () => {
  $("#enq [name=usage]").value = units.value + " units/month";
});

// enquiry form -> WhatsApp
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

// scroll reveal
const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), { threshold: .12 });
document.querySelectorAll(".card,.steps li,.why div,.faq details,.calc,.docs,.form").forEach(el => { el.classList.add("rv"); io.observe(el); });
