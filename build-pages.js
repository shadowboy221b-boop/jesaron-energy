/* Builds the standalone info pages (about, solutions, sizes, savings, subsidy, faq, contact)
   by lifting the matching sections out of index.html.
   Run AFTER build-site.js:  node build-site.js [domain] && node build-pages.js [domain]   */
const fs = require("fs");
process.chdir(__dirname);
const BASE = (process.argv[2] || "https://jeasaron-solar.vercel.app").replace(/\/$/, "");
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const PHONE = "+91 79042 24241";

let idx = fs.readFileSync("index.html", "utf8");

/* ---- 1. nav on the home page now points at the real pages ---- */
const NAV = [["#about", "/about"], ["#solutions", "/solutions"], ["#products", "/solar-products"], ["#sizes", "/solar-sizes"], ["#calc", "/savings"], ["#subsidy", "/subsidy"], ["#faq", "/faq"]];
const navA = idx.indexOf('<nav class="links"'), navB = idx.indexOf("</nav>", navA);
let nav = idx.slice(navA, navB);
NAV.forEach(([a, b]) => { nav = nav.replace(`href="${a}"`, `href="${b}"`); });
nav = nav.replace('<a class="btn btn-sm" href="#contact">', '<a class="btn btn-sm" href="/contact">');
idx = idx.slice(0, navA) + nav + idx.slice(navB);
fs.writeFileSync("index.html", idx);

/* ---- 2. pieces shared by every page ---- */
const grab = (a, b) => { const i = idx.indexOf(a); const j = idx.indexOf(b, i) + b.length; return idx.slice(i, j); };
const header = grab('<div class="progress"', "</header>").replace('<a href="#top">Home</a>', '<a href="/">Home</a>');
const footer = grab('<footer class="foot', "</footer>").replace('<li><a href="#top">Home</a></li>', '<li><a href="/">Home</a></li>');
const waFloat = grab('<a class="wa" id="waFloat"', "</a>");
const FONTS = idx.match(/<link href="https:\/\/fonts\.googleapis\.com[^>]*>/)[0];
const sect = id => { const m = idx.match(new RegExp(`<section[^>]*id="${id}"[\\s\\S]*?</section>`)); if (!m) throw new Error("section missing: " + id); return m[0]; };

const MAP = { contact: "/contact", book: "/contact", calc: "/savings", day: "/savings", benefits: "/savings", sizes: "/solar-sizes", parts: "/solar-sizes", subsidy: "/subsidy", faq: "/faq", about: "/about", why: "/about", process: "/about", solutions: "/solutions", services: "/solutions", "expert-services": "/solutions", products: "/solar-products", top: "/" };
const relink = h => h.replace(/href="\/?#([a-z-]+)"/g, (m, id) => MAP[id] ? `href="${MAP[id]}"` : m);

/* ---- 3. the pages ---- */
const PAGES = [
  { slug: "about", h1: ["About Jesaron Energy", "ஜெசரோன் எனர்ஜி பற்றி"], title: "About Jesaron Energy | Renewable Energy Company in Tamil Nadu", desc: "Jesaron Energy is an India-based renewable energy enterprise operating from Tamil Nadu: solar PV, battery energy storage, engineering design and mounting structures for homes, businesses, industries and farms.", titleTa: "ஜெசரோன் எனர்ஜி பற்றி | தமிழ்நாடு ரூஃப்டாப் சோலார்", photo: "images/flow-sunset.webp", pos: "50% 40%", alt: "Solar panels at sunset", secs: [] },
  { slug: "solutions", h1: ["Our Solar Solutions", "எங்கள் சோலார் தீர்வுகள்"], title: "Solar for Homes, Business, Industry and Farms | Jesaron", desc: "Rooftop solar solutions in Tamil Nadu: residential, commercial, industrial and agricultural systems, designed around your site and your bill.", titleTa: "வீடு, வணிகம், தொழிற்சாலை, விவசாயம்: சோலார் தீர்வுகள் | ஜெசரோன்", photo: "images/wind-sunset.webp", pos: "50% 45%", alt: "Wind turbine against a sunset sky", secs: ["solutions", "expert-services", "services"] },
  { slug: "solar-sizes", h1: ["Solar System Sizes and Parts", "சோலார் சிஸ்டம் அளவுகள் மற்றும் பாகங்கள்"], title: "Solar System Sizes 1 kW to 10 kW and Parts List | Jesaron Energy", desc: "Compare 1 kW to 10 kW rooftop solar sizes by units made, roof area and typical home, and see every part that goes into the system.", titleTa: "1 kW முதல் 10 kW சோலார் அளவுகள் மற்றும் பாகங்கள் | ஜெசரோன்", photo: "images/flow-sunset.webp", pos: "50% 62%", alt: "Rooftop solar panels on a house terrace", secs: ["sizes", "parts"] },
  { slug: "savings", h1: ["Savings Calculator", "சேமிப்பு கணிப்பான்"], title: "Solar Savings Calculator for Your EB Bill | Jesaron Energy", desc: "Enter your monthly EB units and see the solar size you need, roughly what you save, and how a solar day produces power.", titleTa: "உங்கள் EB பில்லுக்கான சோலார் சேமிப்பு கணிப்பான் | ஜெசரோன்", photo: "images/solar-sunset.webp", pos: "50% 30%", alt: "Solar panels at sunset", secs: ["calc", "benefits", "day"] },
  { slug: "subsidy", h1: ["Subsidy and Net Metering", "மானியம் மற்றும் நெட் மீட்டரிங்"], title: "PM Surya Ghar Subsidy and TNEB Net Metering Help | Jesaron Energy", desc: "How the PM Surya Ghar subsidy and TNEB net metering work for rooftop solar in Tamil Nadu, and how Jesaron Energy handles the paperwork.", titleTa: "PM சூர்யா கர் மானியம் மற்றும் TNEB நெட் மீட்டரிங் | ஜெசரோன்", photo: "images/wind-sunset.webp", pos: "50% 70%", alt: "Wind turbine against a sunset sky", secs: ["subsidy"] },
  { slug: "faq", h1: ["Solar Questions Answered", "சோலார் கேள்விகளுக்கு பதில்கள்"], title: "Rooftop Solar FAQ: Cost, Subsidy, Net Metering | Jesaron Energy", desc: "Straight answers on rooftop solar cost, subsidy, net metering, roof space, cloudy days and maintenance in Tamil Nadu.", titleTa: "ரூஃப்டாப் சோலார் கேள்வி பதில்கள் | ஜெசரோன்", photo: "images/wind-sunset.webp", pos: "50% 50%", alt: "Rooftop solar panels on a house terrace", secs: ["faq"], faqLd: true },
  { slug: "contact", h1: ["Book Your Free Site Visit", "உங்கள் இலவச தள ஆய்வை பதிவு செய்யுங்கள்"], title: "Contact Jesaron Energy | Free Solar Site Visit in Tamil Nadu", desc: "Call, WhatsApp or send your details for a free site visit and written solar quotation across Tamil Nadu.", titleTa: "தொடர்புக்கு | இலவச சோலார் தள ஆய்வு தமிழ்நாடு | ஜெசரோன்", photo: "images/solar-sunset.webp", pos: "50% 50%", alt: "Solar panels at sunset", secs: ["contact"] },
  { slug: "rooftop-solar-tamil-nadu", h1: ["Rooftop Solar in Tamil Nadu: Cost, Subsidy and Savings", "தமிழ்நாட்டில் ரூஃப்டாப் சோலார்: செலவு, மானியம், சேமிப்பு"], title: "Rooftop Solar in Tamil Nadu: Cost, Subsidy, Savings | Jesaron", desc: "A plain guide to rooftop solar in Tamil Nadu: what decides the price, how the PM Surya Ghar subsidy works, how much you can save, and on-grid vs hybrid vs off-grid.", titleTa: "தமிழ்நாட்டில் ரூஃப்டாப் சோலார்: செலவு, மானியம், சேமிப்பு | ஜெசரோன்", photo: "images/structure-evening.webp", pos: "50% 28%", alt: "Rooftop solar panels on a house terrace", secs: [], faqLd: true },
  { slug: "guarantee-solar", h1: ["Guarantee Solar","உத்தரவாத சோலார்"], title: "Solar Warranty and Guarantees in Tamil Nadu | Jesaron Energy", desc: "What Jesaron Energy stands behind: module performance and product warranty, storm-rated mounting structures, written quotations and support after installation.", titleTa: "சோலார் உத்தரவாதம் | ஜெசரோன் எனர்ஜி", photo: "images/solar-sunset.webp", pos: "50% 55%", alt: "Solar panels at sunset", secs: [] },
  { slug: "privacy-policy", h1: ["Privacy Policy","தனியுரிமைக் கொள்கை"], title: "Privacy Policy | Jesaron Energy", desc: "How Jesaron Energy handles your information when you use our website or ask for a solar site visit and quotation.", titleTa: "தனியுரிமைக் கொள்கை | ஜெசரோன் எனர்ஜி", photo: "images/solar-sunset.webp", pos: "50% 55%", alt: "Solar panels at sunset", secs: [] },
  { slug: "terms-of-use", h1: ["Terms of Use","பயன்பாட்டு விதிமுறைகள்"], title: "Terms of Use | Jesaron Energy", desc: "The terms that apply when you use the Jesaron Energy website or order a solar installation.", titleTa: "பயன்பாட்டு விதிமுறைகள் | ஜெசரோன் எனர்ஜி", photo: "images/solar-sunset.webp", pos: "50% 55%", alt: "Solar panels at sunset", secs: [] },
  { slug: "cancellation-policy", h1: ["Cancellation and Refund Policy","ரத்து மற்றும் பணத்தைத் திரும்பப் பெறும் கொள்கை"], title: "Cancellation and Refund Policy | Jesaron Energy", desc: "How cancellations and refunds work for Jesaron Energy solar orders, stage by stage.", titleTa: "ரத்து மற்றும் பணத் திருப்பக் கொள்கை | ஜெசரோன் எனர்ஜி", photo: "images/solar-sunset.webp", pos: "50% 55%", alt: "Solar panels at sunset", secs: [] },
];

const NAMES = { about: ["About", "எங்களைப் பற்றி"], solutions: ["Solutions", "தீர்வுகள்"], "solar-sizes": ["Sizes", "அளவுகள்"], savings: ["Solar Calculator", "சோலார் கால்குலேட்டர்"], subsidy: ["Subsidy", "மானியம்"], faq: ["FAQ", "கேள்விகள்"], contact: ["Contact", "தொடர்பு"] };
const TAnew = {};
const T = ([en, ta]) => { if (ta) TAnew[en] = ta; return en; };
const EXTRA = require("./page-content.js")(T, esc);
PAGES.forEach(p => { TAnew[p.h1[0]] = p.h1[1]; });
TAnew["Home"] = TAnew["Home"] || "முகப்பு";

PAGES.forEach(p => {
  const url = `${BASE}/${p.slug}`;
  const body = [...p.secs.map(sect), EXTRA[p.slug] || ""].join("\n\n");
  const ld = [{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: BASE + "/" }, { "@type": "ListItem", position: 2, name: p.h1[0], item: url }] }];
  if (p.faqLd) {
    const qa = [...body.matchAll(/<summary>([\s\S]*?)<\/summary>\s*<p>([\s\S]*?)<\/p>/g)].map(m => ({ "@type": "Question", name: m[1].replace(/<[^>]+>/g, "").trim(), acceptedAnswer: { "@type": "Answer", text: m[2].replace(/<[^>]+>/g, "").trim() } }));
    if (qa.length) ld.push({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: qa });
  }
  let html = `<!doctype html>
<html lang="en" data-title-ta="${esc(p.titleTa)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.desc)}">
<meta name="theme-color" content="#07142a">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="en-IN" href="${url}">
<link rel="alternate" hreflang="ta-IN" href="${url}?lang=ta">
<link rel="alternate" hreflang="x-default" href="${url}">
<link rel="icon" href="/favicon.png" type="image/png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
${FONTS}
<script>var t="navy";try{t=localStorage.getItem("theme3")||"navy"}catch(e){}if(t!=="gold")document.documentElement.setAttribute("data-theme",t)</script>
<link rel="stylesheet" href="/style.css">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.desc)}">
<meta property="og:url" content="${url}">
<meta name="twitter:card" content="summary_large_image">
${ld.map(o => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join("\n")}
</head>
<body class="inner">
${header}

<main>
<section class="phero2">
  <img class="phero-bg" src="/images/flow-sunset.webp" alt="" style="object-position:50% 56%" fetchpriority="high">
  <div class="phero-shade"></div>
  <div class="wrap phero-in">
    <span class="kick">Your Power Our Promise</span>
    <h1>${esc(p.h1[0])}</h1>
    <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span>${esc(p.h1[0])}</span></nav>
  </div>
</section>

${body}
</main>

${footer}

${waFloat}

${require("fs").readFileSync("popup-snippet.html", "utf8")}
<script src="/main.js"></script>
<script src="/theme.js"></script>
<script src="/i18n.js"></script>
</body>
</html>
`;
  html = relink(html);
  if (p.slug === "about") html = html.split(" <a class=\"btn-line ap-more\" href=\"/about\">").join(" <a class=\"btn-line ap-more\" hidden href=\"/about\">").split("<span class=\"ap-go\">").join("<span class=\"ap-go\" hidden>");
  fs.writeFileSync(p.slug + ".html", html);
});

/* ---- 4. Tamil strings, sitemap ---- */
let t = fs.readFileSync("i18n.js", "utf8");
const add = Object.entries(TAnew).filter(([k]) => !t.includes(JSON.stringify(k) + ":")).map(([k, v]) => "  " + JSON.stringify(k) + ": " + JSON.stringify(v) + ",\n").join("");
if (add) { t = t.replace("const TA = {\n", () => "const TA = {\n" + add); fs.writeFileSync("i18n.js", t); }

let sm = fs.readFileSync("sitemap.xml", "utf8");
PAGES.forEach(p => { if (!sm.includes(`<loc>${BASE}/${p.slug}</loc>`)) sm = sm.replace("</urlset>", `  <url><loc>${BASE}/${p.slug}</loc><changefreq>monthly</changefreq><priority>0.7</priority></url>\n</urlset>`); });
fs.writeFileSync("sitemap.xml", sm);
console.log("built:", PAGES.map(p => p.slug).join(", "), "| new Tamil strings:", add.split("\n").length - 1);
