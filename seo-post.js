/* Final SEO / technical pass. Run AFTER build-site.js and build-pages.js (build-all.js does this).
   Adds social tags, icons, manifest, robots meta, preload, WebSite/Organization schema, tidy titles and
   descriptions, a real 404 page, and the web manifest. Safe to run many times. */
const fs = require("fs");
const BASE = (process.argv[2] || "https://jesaronenergy.com").replace(/\/$/, "");
const esc = s => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;");

/* shorter titles (Google shows about 60 characters) and descriptions (about 155) */
const TITLES = {
  about: "About Jesaron Energy | Renewable Energy, Tamil Nadu",
  faq: "Rooftop Solar FAQ: Cost, Subsidy, Net Metering | Jesaron",
  "mounting-structures": "Solar Mounting Structures for Roofs, Terraces | Jesaron",
  "solar-accessories": "Solar Cables, Protection and Earthing | Jesaron Energy",
  "solar-consultation": "Solar Consultation and System Design | Jesaron Energy",
  "solar-modules": "Solar Modules and Panels in Tamil Nadu | Jesaron Energy",
  "solar-products": "Solar Panels, Inverters, Mounting Structures | Jesaron",
  "solar-sizes": "Solar System Sizes 1 kW to 10 kW and Parts | Jesaron",
  subsidy: "PM Surya Ghar Subsidy and Net Metering Help | Jesaron",
  "residential-solar": "Residential Solar Installation in Tamil Nadu | Jesaron",
  "solar-inverters": "Solar Inverters: On-Grid, Hybrid, Off-Grid | Jesaron",
  "rooftop-solar-tamil-nadu": "Rooftop Solar Tamil Nadu: Cost, Subsidy, Savings | Jesaron"
};
const DESCS = {
  about: "Jesaron Energy is an India-based renewable energy company in Tamil Nadu: solar PV, battery storage, engineering design and mounting structures.",
  "agricultural-solar": "Solar for farms across Tamil Nadu: solar water pumping, farm power and cold rooms. Cut diesel and EB cost with a system built for your borewell.",
  "industrial-solar": "Rooftop and ground-mount solar for factories, warehouses and cold storage in Tamil Nadu. Cut power cost with a system built around your plant load.",
  "commercial-solar": "Rooftop solar for shops, offices, schools, hospitals and hotels in Tamil Nadu. Cut daytime power cost with a system sized to your load and roof.",
  "solar-modules": "Mono-crystalline, TOPCon and bifacial solar modules supplied and installed across Tamil Nadu. Brand, model and warranty listed in your quotation.",
  "rooftop-solar-tamil-nadu": "A plain guide to rooftop solar in Tamil Nadu: what sets the price, how the PM Surya Ghar subsidy works, savings, and on-grid vs hybrid vs off-grid."
};

const pages = fs.readdirSync(".").filter(f => f.endsWith(".html") && !["popup-snippet.html", "404.html"].includes(f));
let touched = 0;
for (const f of pages) {
  const slug = f.replace(/\.html$/, "");
  let h = fs.readFileSync(f, "utf8"), o = h;
  const canon = (h.match(/<link rel="canonical" href="([^"]+)"/) || [])[1] || (BASE + "/" + (slug === "index" ? "" : slug));
  const title = (h.match(/<title>([^<]*)<\/title>/) || [])[1] || "Jesaron Energy";
  const desc = (h.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";

  if (TITLES[slug]) {
    const t = esc(TITLES[slug]);
    h = h.replace(/<title>[^<]*<\/title>/, `<title>${t}</title>`).replace(/(<meta property="og:title" content=")[^"]*"/, `$1${t}"`);
  }
  if (DESCS[slug]) {
    const d = esc(DESCS[slug]);
    h = h.replace(/(<meta name="description" content=")[^"]*"/, `$1${d}"`).replace(/(<meta property="og:description" content=")[^"]*"/, `$1${d}"`);
  }
  const ft = (h.match(/<title>([^<]*)<\/title>/) || [])[1] || title;
  const fd = (h.match(/<meta name="description" content="([^"]*)"/) || [])[1] || desc;

  const extra = [
    `<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1">`,
    `<meta property="og:url" content="${canon}">`,
    `<meta property="og:site_name" content="Jesaron Energy">`,
    `<meta property="og:locale" content="en_IN">`,
    `<meta property="og:locale:alternate" content="ta_IN">`,
    `<meta property="og:image" content="${BASE}/og-image.jpg">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta property="og:image:alt" content="Jesaron Energy: rooftop solar for homes, businesses and farms in Tamil Nadu">`,
    `<meta name="twitter:title" content="${ft}">`,
    `<meta name="twitter:description" content="${fd}">`,
    `<meta name="twitter:image" content="${BASE}/og-image.jpg">`,
    `<link rel="apple-touch-icon" href="/apple-touch-icon.png">`,
    `<link rel="manifest" href="/site.webmanifest">`
  ];
  if (slug === "index") extra.push(`<link rel="preload" as="image" href="/images/flow-sunset.webp" fetchpriority="high">`);
  // drop what an earlier run added, then add the current set right after twitter:card
  h = h.replace(/<meta name="robots" content="index,follow[^>]*>\n?/g, "").replace(/<meta property="og:(url|site_name|locale|locale:alternate|image|image:width|image:height|image:alt)" content="[^"]*">\n?/g, "").replace(/<meta name="twitter:(title|description|image)" content="[^"]*">\n?/g, "").replace(/<link rel="(apple-touch-icon|manifest)" href="[^"]*">\n?/g, "").replace(/<link rel="preload" as="image" href="\/images\/flow-sunset.webp" fetchpriority="high">\n?/g, "");
  h = h.replace(/(<meta name="twitter:card"[^>]*>)/, `$1\n${extra.join("\n")}`);

  if (slug === "index" && !h.includes('"@type":"WebSite"')) {
    const graph = { "@context": "https://schema.org", "@graph": [
      { "@type": "WebSite", "@id": BASE + "/#website", url: BASE + "/", name: "Jesaron Energy", alternateName: "Jesaron Energy Tamil Nadu", inLanguage: ["en-IN", "ta-IN"], publisher: { "@id": BASE + "/#org" } },
      { "@type": "Organization", "@id": BASE + "/#org", name: "Jesaron Energy", url: BASE + "/", logo: { "@type": "ImageObject", url: BASE + "/logo.png", width: 900, height: 786 }, email: "business@jesaronenergy.com", telephone: "+917904724241" }
    ] };
    h = h.replace("</head>", `<script type="application/ld+json">${JSON.stringify(graph)}</script>\n</head>`);
  }
  if (h !== o) { fs.writeFileSync(f, h); touched++; }
}

/* web manifest */
fs.writeFileSync("site.webmanifest", JSON.stringify({
  name: "Jesaron Energy", short_name: "Jesaron", description: "Rooftop solar for homes, businesses, industries and farms in Tamil Nadu.",
  start_url: "/", scope: "/", display: "browser", background_color: "#07142a", theme_color: "#07142a", lang: "en-IN",
  icons: [{ src: "/icon-192.png", sizes: "192x192", type: "image/png" }, { src: "/icon-512.png", sizes: "512x512", type: "image/png" }]
}, null, 2) + "\n");

/* real 404 page (Vercel serves 404.html for unknown addresses), built from the contact page */
if (fs.existsSync("contact.html")) {
  let c = fs.readFileSync("contact.html", "utf8");
  const a = c.indexOf("<main"), b = c.indexOf("</main>");
  if (a > 0 && b > a) {
    const body = `<main><section class="sec" style="padding:96px 0 110px;text-align:center"><div class="wrap"><span class="eyebrow">Error 404</span><h1 style="margin:10px 0 14px">This page is not here</h1><p class="muted" style="max-width:560px;margin:0 auto 28px">The link may be old or mistyped. Go back home, or tell us what you were looking for and we will help on WhatsApp.</p><p><a class="btn" href="/">Back to home</a> <a class="btn btn-ghost-dark" href="/contact">Contact us</a></p></div></section>`;
    c = c.slice(0, a) + body + c.slice(b);
    c = c.replace(/<title>[^<]*<\/title>/, "<title>Page not found | Jesaron Energy</title>")
      .replace(/<meta name="description" content="[^"]*">/, '<meta name="description" content="This page was not found. Go back to Jesaron Energy home or contact us.">')
      .replace(/<meta name="robots" content="[^"]*">/, '<meta name="robots" content="noindex,follow">')
      .replace(/<link rel="canonical"[^>]*>\n?/, "").replace(/<link rel="alternate" hreflang[^>]*>\n?/g, "")
      .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>\n?/g, "");
    fs.writeFileSync("404.html", c);
  }
}
console.log("seo-post done: " + touched + " pages updated");
