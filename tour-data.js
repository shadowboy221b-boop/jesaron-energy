/* Explore-the-structure viewer (shared by index.html generator script and build-site.js) */
const HOTSPOTS = [
  { x: 62, y: 25.8, h: ["Solar modules", "சோலார் மாடியூல்கள்"], d: ["Panels sit high on the structure, so the shade below stays usable. Exact brand, model and warranty are listed in your quotation.", "பேனல்கள் உயரத்தில் அமைவதால் கீழே நிழல் இடம் பயன்படும். சரியான பிராண்ட், மாடல், உத்தரவாதம் விலைப்பட்டியலில் குறிப்பிடப்படும்."] },
  { x: 44, y: 36.6, h: ["Rails and purlins", "ரெயில்கள் மற்றும் பர்லின்கள்"], d: ["Strong cross members hold every panel firmly and spread the load evenly.", "வலிமையான குறுக்கு உறுப்புகள் ஒவ்வொரு பேனலையும் உறுதியாகத் தாங்கி எடையை சமமாகப் பகிரும்."] },
  { x: 63, y: 53.8, h: ["Galvanized columns", "கால்வனைஸ் தூண்கள்"], d: ["Hot-dip galvanized steel with an 80-micron coating to resist rust. Built for storms, rated up to 190 km/h.", "துருவை எதிர்க்கும் 80 மைக்ரான் ஹாட்-டிப் கால்வனைஸ் ஸ்டீல். 190 கிமீ/மணி வரை புயலைத் தாங்கும்."] },
  { x: 67, y: 78.5, h: ["Base plate", "பேஸ் பிளேட்"], d: ["The base plate is fixed to your slab, so the whole structure stands firm.", "பேஸ் பிளேட் உங்கள் மேல்தளத்தில் பொருத்தப்படுவதால் முழு ஸ்டாண்டும் உறுதியாக நிற்கும்."] },
  { x: 30, y: 66.7, h: ["Usable space below", "கீழே பயன்படும் இடம்"], d: ["A raised structure turns the terrace into a shaded sit-out, a drying area or a play space.", "உயர்த்தப்பட்ட ஸ்டாண்ட் மொட்டை மாடியை நிழல் அமர்விடமாக, துணி காயவைக்கும் இடமாக மாற்றும்."] }
];

function viewer(t) {
  const L = (a) => t(a);
  const pins = HOTSPOTS.map((s, i) => `<button class="tr-pin" type="button" style="left:${s.x}%;top:${s.y}%" data-i="${i}" aria-label="${L(s.h).replace(/<[^>]+>/g, "")}"><span>+</span></button>`).join("");
  const cards = HOTSPOTS.map((s, i) => `<div class="tr-card" data-i="${i}" hidden><h3>${L(s.h)}</h3><p>${L(s.d)}</p></div>`).join("");
  const streaks = [8, 17, 26, 34, 43, 52, 61, 70, 79, 88].map((y, i) => `<i class="w" style="top:${y}%;--t:${(0.55 + (i % 4) * 0.12).toFixed(2)}s;--dl:-${(i * 0.17).toFixed(2)}s"></i>`).join("");
  return `<div class="tr-view" id="trView">
      <div class="tr-layer" id="trLayer">
        <img src="/images/structure-storm-viewer.webp" alt="Rooftop solar mounting structure standing firm in heavy rain and wind (illustration)" width="1100" height="1356" loading="lazy" draggable="false">
        ${pins}
      </div>
      <div class="tr-fx" aria-hidden="true"><div class="rain"></div>${streaks}<div class="flash"></div></div>
      <button class="tr-storm" type="button" id="trStorm"><span class="ic">&#9889;</span>${L(["Storm test", "புயல் சோதனை"])}</button>
      <div class="tr-wind" id="trWind" aria-live="polite"><small>${L(["Wind speed", "காற்றின் வேகம்"])}</small><b><span id="trKmh">0</span> km/h</b><em id="trHold">${L(["The structure holds firm", "ஸ்டாண்ட் உறுதியாக நிற்கிறது"])}</em></div>
      <div class="tr-tools">
        <button type="button" data-tr="in" aria-label="Zoom in">+</button>
        <button type="button" data-tr="out" aria-label="Zoom out">&minus;</button>
        <button type="button" data-tr="auto" aria-label="Auto look around">&#9654;</button>
        <button type="button" data-tr="reset" aria-label="Reset view">&#8634;</button>
      </div>
      <div class="tr-cards">${cards}</div>
    </div>`;
}

function render(t) {
  const L = (a) => t(a);
  const pins = HOTSPOTS.map((s, i) => `<button class="tr-pin" type="button" style="left:${s.x}%;top:${s.y}%" data-i="${i}" aria-label="${L(s.h).replace(/<[^>]+>/g, "")}"><span>+</span></button>`).join("");
  const cards = HOTSPOTS.map((s, i) => `<div class="tr-card" data-i="${i}" hidden><h3>${L(s.h)}</h3><p>${L(s.d)}</p></div>`).join("");
  return `<section class="sec dark tour" id="tour">
  <div class="wrap">
    <div class="tour-head rv">
      <h2>${L(["Explore a rooftop solar structure", "ஒரு ரூஃப்டாப் சோலார் ஸ்டாண்டை சுற்றிப் பாருங்கள்"])}</h2>
      <p>${L(["Drag to look around, zoom in, and tap the + points to see each part.", "இழுத்துச் சுற்றிப் பாருங்கள், பெரிதாக்குங்கள், ஒவ்வொரு பாகத்தையும் அறிய + புள்ளிகளைத் தொடுங்கள்."])}</p>
    </div>
    <div class="tr-view rv rv-z" id="trView">
      <div class="tr-layer" id="trLayer">
        <img src="/images/structure-storm-viewer.webp" alt="Rooftop solar mounting structure standing firm in heavy rain and wind (illustration)" width="1100" height="1356" loading="lazy" draggable="false">
        ${pins}
      </div>
      <div class="tr-tools">
        <button type="button" data-tr="in" aria-label="Zoom in">+</button>
        <button type="button" data-tr="out" aria-label="Zoom out">&minus;</button>
        <button type="button" data-tr="auto" aria-label="Auto look around">&#9654;</button>
        <button type="button" data-tr="reset" aria-label="Reset view">&#8634;</button>
      </div>
      <div class="tr-cards">${cards}</div>
    </div>
  </div>
</section>
`;
}
module.exports = { HOTSPOTS, render, viewer };
