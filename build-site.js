/* Builds the service pages, sitemap and SEO files for Jesaron Energy.
   Run:  node build-site.js                       (uses the Vercel link for the sitemap)
         node build-site.js https://your-domain.in  (once the real domain is connected)
   Safe to run again: pages are regenerated, the homepage is only patched once. */
const fs = require("fs");
process.chdir(__dirname);
const BASE = (process.argv[2] || "https://jeasaron-solar.vercel.app").replace(/\/$/, "");
const PHONE = ["+917904724241"];
const CITY_AREAS = [{ "@type": "State", name: "Tamil Nadu" }, ...[{"@type":"City","name":"Tenkasi"},{"@type":"City","name":"Tirunelveli"},{"@type":"City","name":"Thoothukudi"},{"@type":"City","name":"Nagercoil"},{"@type":"City","name":"Kanyakumari"},{"@type":"City","name":"Chennai"}]];
const ADDRESS = { "@type": "PostalAddress", streetAddress: "4/783-H, Suresh Complex, VOC Nagar, Suthamalli Vilakku", addressLocality: "Tirunelveli", addressRegion: "Tamil Nadu", postalCode: "627604", addressCountry: "IN" };
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const TA = {};                                   // every Tamil string collected here goes into i18n.js
const t = ([en, ta]) => { if (ta) TA[en] = ta; return esc(en); };

/* ---------------- shared Tamil strings ---------------- */
const C = {
  home: ["Home", "முகப்பு"], what: ["What we do", "நாங்கள் என்ன செய்கிறோம்"], how: ["How we work", "நாங்கள் எப்படி செயல்படுகிறோம்"],
  faq: ["Common questions", "பொதுவான கேள்விகள்"], other: ["Our other services", "எங்கள் மற்ற சேவைகள்"],
  cta: ["Tell us about your project", "உங்கள் திட்டத்தைப் பற்றி சொல்லுங்கள்"], more: ["Learn more", "மேலும் அறிக"],
  steps: [
    [["Site visit and study", "தள ஆய்வு மற்றும் மதிப்பீடு"], ["We check your roof or land, your bills and your goals.", "உங்கள் மேற்கூரை அல்லது நிலம், பில்கள், இலக்குகளைப் பார்ப்போம்."]],
    [["Design and quotation", "வடிவமைப்பு மற்றும் விலைப்பட்டியல்"], ["A system sized for your usage, with every item and price in writing.", "உங்கள் பயன்பாட்டிற்கு ஏற்ற சிஸ்டம்; ஒவ்வொரு பொருளும் விலையும் எழுத்தில்."]],
    [["Installation and approvals", "நிறுவல் மற்றும் அனுமதிகள்"], ["Our team installs, and we help with net metering or scheme paperwork.", "எங்கள் குழு நிறுவும்; நெட் மீட்டரிங் அல்லது திட்ட ஆவணங்களில் உதவுவோம்."]],
    [["Support and service", "ஆதரவு மற்றும் சேவை"], ["We stay reachable for questions and service.", "கேள்விகள் மற்றும் சேவைக்கு எப்போதும் தொடர்பில்."]]
  ]
};

/* ---------------- the 7 pages ---------------- */
const PAGES = [
  {
    slug: "residential-solar", tag: ["Rooftop Energy Designed Around Your Home", "உங்கள் வீட்டிற்கு ஏற்ப வடிவமைக்கப்பட்ட ரூஃப்டாப் ஆற்றல்"], photo2: "images/family-terrace.webp", name: ["Residential Solar", "வீட்டு சோலார்"], photo: "images/structure-evening.webp", photoAlt: "Elevated rooftop solar structure with a family sit-out underneath (illustration)", pos: "50% 55%",
    title: "Residential Solar Installation in Tamil Nadu | Jesaron Energy",
    desc: "Rooftop solar for homes across Tamil Nadu. On-grid, hybrid and off-grid systems, free site visit, net metering and PM Surya Ghar subsidy support.",
    titleTa: "வீட்டு சோலார் நிறுவல் | ஜெசரோன் எனர்ஜி",
    h1: ["Rooftop solar for your home", "உங்கள் வீட்டிற்கான ரூஃப்டாப் சோலார்"],
    lead: ["Cut your monthly EB bill with a rooftop solar system sized for your family's real usage. We handle the site visit, design, installation, net metering and subsidy paperwork.", "உங்கள் குடும்பத்தின் உண்மையான பயன்பாட்டிற்கு ஏற்ற ரூஃப்டாப் சோலார் மூலம் மாத EB பில்லைக் குறையுங்கள். தள ஆய்வு, வடிவமைப்பு, நிறுவல், நெட் மீட்டரிங், மானிய ஆவணங்கள் அனைத்தையும் நாங்கள் பார்த்துக்கொள்கிறோம்."],
    feats: [
      [["On-grid systems", "ஆன்-கிரிட் சிஸ்டம்கள்"], ["Solar runs your home in the daytime and extra units go to the grid through net metering. The lowest-cost way to save.", "பகலில் சோலார் உங்கள் வீட்டை இயக்கும்; மீதமுள்ள யூனிட்கள் நெட் மீட்டரிங் மூலம் கிரிட்டுக்குச் செல்லும். சேமிக்க குறைந்த செலவான வழி."]],
      [["Hybrid systems with battery", "பேட்டரியுடன் ஹைப்ரிட் சிஸ்டம்கள்"], ["Keep fans, lights and essentials running during power cuts while still saving on your bill.", "மின்வெட்டிலும் மின்விசிறி, விளக்கு போன்ற அத்தியாவசியங்கள் இயங்கும்; பில்லிலும் சேமிக்கலாம்."]],
      [["Elevated terrace structures", "உயர்த்தப்பட்ட மாடி ஸ்டாண்ட்கள்"], ["Raised structures keep your terrace usable for drying clothes and family use, while the panels sit above.", "பேனல்கள் மேலே இருக்க, துணி காய வைக்கவும் குடும்பத் தேவைக்கும் மாடி பயன்படும்படி உயர்த்திய ஸ்டாண்ட்."]],
      [["Subsidy and net metering help", "மானியம் மற்றும் நெட் மீட்டரிங் உதவி", ], ["We guide you through the EB net metering application and the PM Surya Ghar subsidy portal.", "EB நெட் மீட்டரிங் விண்ணப்பம் மற்றும் பிஎம் சூர்யா கர் மானிய போர்ட்டலில் வழிகாட்டுவோம்."]]
    ],
    suitsTitle: ["Who it suits", "யாருக்கு பொருந்தும்"],
    suits: [["Independent houses with a concrete or sheet roof", "காங்கிரீட் அல்லது தகடு மேற்கூரை உள்ள தனி வீடுகள்"], ["Families who want to reduce a high monthly bill", "அதிக மாத பில்லைக் குறைக்க விரும்பும் குடும்பங்கள்"], ["Homes with frequent power cuts (hybrid)", "அடிக்கடி மின்வெட்டு உள்ள வீடுகள் (ஹைப்ரிட்)"], ["Villas and farmhouses with open terraces", "திறந்த மாடி உள்ள வில்லாக்கள் மற்றும் பண்ணை வீடுகள்"]],
    faqs: [
      [["What size solar system does my house need?", "என் வீட்டிற்கு எந்த அளவு சோலார் சிஸ்டம் தேவை?"], ["As a rough guide, 1 kW makes about 120 units a month. Check the monthly units on your EB bill and divide by 120. We confirm the final size after the site visit.", "தோராயமாக 1 kW மாதம் சுமார் 120 யூனிட் தயாரிக்கும். EB பில்லில் மாத யூனிட்டை 120-ஆல் வகுத்துப் பாருங்கள். இறுதி அளவை தள ஆய்வுக்குப் பிறகு உறுதி செய்வோம்."]],
      [["Is there a subsidy for home solar?", "வீட்டு சோலாருக்கு மானியம் உண்டா?"], ["Eligible homes can apply under the central government's PM Surya Ghar scheme. Amounts and rules change, so we confirm the current details in your quotation.", "தகுதியுள்ள வீடுகள் மத்திய அரசின் பிஎம் சூர்யா கர் திட்டத்தில் விண்ணப்பிக்கலாம். தொகையும் விதிகளும் மாறும்; தற்போதைய விவரங்களை விலைப்பட்டியலில் உறுதி செய்வோம்."]]
    ]
  },
  {
    slug: "commercial-solar", tag: ["Scalable Rooftop Energy for Business Efficiency", "வணிகத் திறனுக்கான விரிவாக்கக்கூடிய ரூஃப்டாப் ஆற்றல்"], photo2: "images/industrial-campus.webp", name: ["Commercial Solar", "வணிக சோலார்"], photo: "images/rooftop-industrial.webp", hero: "images/solar-sunset.webp", heroPos: "50% 65%", photoAlt: "Workers installing solar panels on a large factory roof", pos: "50% 50%",
    title: "Commercial Solar Installation in Tamil Nadu | Jesaron Energy",
    desc: "Solar power for shops, offices, schools, hospitals and hotels in Tamil Nadu. Lower your daytime electricity cost with a rooftop system designed around your load.",
    titleTa: "வணிக சோலார் நிறுவல் | ஜெசரோன் எனர்ஜி",
    h1: ["Commercial solar that lowers your running cost", "இயக்கச் செலவைக் குறைக்கும் வணிக சோலார்"],
    lead: ["Businesses use most of their power in the daytime, exactly when solar produces. We study your load and roof, design the system and install it with minimal disruption.", "வணிகங்கள் பெரும்பாலான மின்சாரத்தை பகலில் பயன்படுத்துகின்றன; சோலார் உற்பத்தி செய்வதும் அப்போதுதான். உங்கள் மின் தேவையையும் மேற்கூரையையும் ஆய்வு செய்து, குறைந்த இடையூறுடன் நிறுவுகிறோம்."],
    feats: [
      [["Load and bill study", "மின் தேவை மற்றும் பில் ஆய்வு"], ["We read your recent EB bills and connected load so the system is sized properly.", "சமீபத்திய EB பில்கள் மற்றும் இணைக்கப்பட்ட தேவையைப் படித்து, சிஸ்டத்தை சரியாக அளவிடுகிறோம்."]],
      [["Rooftop and shed systems", "மேற்கூரை மற்றும் ஷெட் சிஸ்டம்கள்"], ["Systems for concrete roofs, metal sheds and open terraces, with structures suited to each.", "காங்கிரீட் மேற்கூரை, உலோக ஷெட், திறந்த மாடிக்கு ஏற்ற ஸ்டாண்டுகளுடன் சிஸ்டம்கள்."]],
      [["Generation monitoring", "உற்பத்தி கண்காணிப்பு"], ["Track daily generation so you can see the savings and spot problems early.", "தினசரி உற்பத்தியைக் கண்காணித்து சேமிப்பைப் பார்க்கவும், பிரச்சனைகளை முன்னதாகவே கண்டறியவும்."]],
      [["Net metering and approvals", "நெட் மீட்டரிங் மற்றும் அனுமதிகள்"], ["We prepare the documents for the EB application and follow it up with you.", "EB விண்ணப்பத்திற்கான ஆவணங்களைத் தயாரித்து, உங்களுடன் சேர்ந்து பின்தொடர்வோம்."]]
    ],
    suitsTitle: ["Who it suits", "யாருக்கு பொருந்தும்"],
    suits: [["Shops, showrooms and offices", "கடைகள், ஷோரூம்கள் மற்றும் அலுவலகங்கள்"], ["Schools, colleges and hospitals", "பள்ளிகள், கல்லூரிகள் மற்றும் மருத்துவமனைகள்"], ["Hotels, restaurants and function halls", "ஹோட்டல்கள், உணவகங்கள் மற்றும் திருமண மண்டபங்கள்"], ["Apartment common areas and clubs", "அபார்ட்மெண்ட் பொது இடங்கள் மற்றும் கிளப்புகள்"]],
    faqs: [
      [["Does solar suit my business?", "என் தொழிலுக்கு சோலார் பொருந்துமா?"], ["If you use power in the daytime and have a shadow-free roof or open space, usually yes. We confirm with a free site visit and a bill study.", "பகலில் மின்சாரம் பயன்படுத்தி, நிழலில்லா மேற்கூரை அல்லது திறந்த இடம் இருந்தால் பெரும்பாலும் பொருந்தும். இலவச தள ஆய்வு மற்றும் பில் ஆய்வுடன் உறுதி செய்வோம்."]],
      [["How much roof space is needed?", "எவ்வளவு மேற்கூரை இடம் தேவை?"], ["Roughly 100 sq ft of shadow-free space per kW, so a 20 kW system needs about 2,000 sq ft.", "ஒரு kW-க்கு சுமார் 100 சதுர அடி நிழலில்லா இடம் தேவை; 20 kW சிஸ்டத்திற்கு சுமார் 2,000 சதுர அடி."]]
    ]
  },
  {
    slug: "industrial-solar", tag: ["Large-Scale Solar Built Around Your Plant Load", "உங்கள் ஆலை தேவைக்கேற்ப அமையும் பெரிய சோலார்"], photo2: "images/rooftop-industrial.webp", name: ["Industrial Solar", "தொழிற்சாலை சோலார்"], photo: "images/industrial-campus.webp", hero: "images/wind-sunset.webp", heroPos: "50% 60%", photoAlt: "Industrial building with rooftop and ground-mount solar (illustration)", pos: "50% 55%",
    title: "Industrial Rooftop Solar in Tamil Nadu | Jesaron Energy",
    desc: "Large rooftop and ground-mount solar for factories, warehouses and cold storage across Tamil Nadu. Reduce power cost with a system designed around your plant load.",
    titleTa: "தொழிற்சாலை சோலார் | ஜெசரோன் எனர்ஜி",
    h1: ["Industrial solar for factories and warehouses", "தொழிற்சாலை மற்றும் கிடங்குகளுக்கான சோலார்"],
    lead: ["Large roofs and steady daytime loads make industry a strong fit for solar. We design for your connected load, working schedule and safety needs.", "பெரிய மேற்கூரைகளும் நிலையான பகல் நேர மின் தேவையும் தொழிற்சாலைக்கு சோலாரை பொருத்தமாக்குகின்றன. உங்கள் இணைப்பு தேவை, வேலை நேரம், பாதுகாப்பு தேவைகளுக்கு ஏற்ப வடிவமைக்கிறோம்."],
    feats: [
      [["Large rooftop systems", "பெரிய மேற்கூரை சிஸ்டம்கள்"], ["Systems on factory sheds, warehouses and cold-storage roofs, with structures built for the roof type.", "தொழிற்சாலை ஷெட், கிடங்கு, குளிர்பதன கிடங்கு மேற்கூரைகளுக்கு ஏற்ற ஸ்டாண்டுகளுடன் சிஸ்டம்கள்."]],
      [["Ground-mount systems", "தரையில் நிறுவும் சிஸ்டம்கள்"], ["Where roofs are limited, open land can host a ground-mounted array.", "மேற்கூரை குறைவாக இருந்தால், திறந்த நிலத்தில் தரை ஸ்டாண்டில் பேனல்களை அமைக்கலாம்."]],
      [["Engineering and safety", "பொறியியல் மற்றும் பாதுகாப்பு"], ["String design, cable sizing, earthing and protection are planned and documented before work starts.", "வேலை தொடங்கும் முன் ஸ்ட்ரிங் வடிவமைப்பு, கேபிள் அளவு, எர்த்திங், பாதுகாப்பு ஆகியவை திட்டமிட்டு ஆவணப்படுத்தப்படும்."]],
      [["Planned installation", "திட்டமிட்ட நிறுவல்"], ["We schedule the work to avoid stopping your production.", "உங்கள் உற்பத்தி நிற்காதபடி வேலையை திட்டமிடுகிறோம்."]]
    ],
    suitsTitle: ["Who it suits", "யாருக்கு பொருந்தும்"],
    suits: [["Manufacturing units and mills", "உற்பத்தி நிறுவனங்கள் மற்றும் ஆலைகள்"], ["Warehouses and cold storage", "கிடங்குகள் மற்றும் குளிர்பதன கிடங்குகள்"], ["Engineering and food processing plants", "பொறியியல் மற்றும் உணவு பதப்படுத்தும் ஆலைகள்"], ["Companies with high daytime power use", "பகலில் அதிக மின்சாரம் பயன்படுத்தும் நிறுவனங்கள்"]],
    faqs: [
      [["Can solar run my entire factory?", "சோலார் என் தொழிற்சாலை முழுவதையும் இயக்குமா?"], ["Solar usually offsets a large part of daytime use. Night loads and backup still need the grid or other sources, so we size to your load pattern.", "சோலார் பொதுவாக பகல் பயன்பாட்டின் பெரும்பகுதியை ஈடுசெய்யும். இரவு தேவைக்கும் பேக்அப்புக்கும் கிரிட் அல்லது வேறு மூலம் தேவை; உங்கள் தேவை முறைக்கு ஏற்ப அளவிடுகிறோம்."]],
      [["How long does an industrial installation take?", "தொழிற்சாலை நிறுவ எவ்வளவு நேரம் ஆகும்?"], ["It depends on size and approvals. We give a timeline in the quotation after studying your site.", "அளவு மற்றும் அனுமதிகளைப் பொறுத்தது. உங்கள் இடத்தை ஆய்வு செய்தபின் விலைப்பட்டியலில் கால அட்டவணை தருவோம்."]]
    ]
  },
  {
    slug: "agricultural-solar", wide: true, tag: ["Daylight Power for Fields and Borewells", "வயல்கள் மற்றும் ஆழ்துளை கிணறுகளுக்கான பகல் ஒளி மின்சாரம்"], photo2: "images/farm-solar-field.webp", name: ["Agricultural Solar", "விவசாய சோலார்"], photo: "images/farm-solar-pump.webp", hero: "images/solar-sunset.webp", heroPos: "50% 72%", photoAlt: "Solar panels and a solar pump filling a farm pond", pos: "50% 60%",
    title: "Agricultural Solar & Solar Pumps | Jesaron Energy",
    desc: "Solar power for farms across Tamil Nadu: solar water pumping, farm power and cold rooms. Cut diesel and EB cost with a system built for your borewell and fields.",
    titleTa: "விவசாய சோலார் மற்றும் சோலார் பம்ப் | ஜெசரோன் எனர்ஜி",
    h1: ["Solar power for farms and borewells", "பண்ணைகள் மற்றும் ஆழ்துளை கிணறுகளுக்கான சோலார்"],
    lead: ["Pumping water is a big power cost for farmers. Solar pumps and farm power systems run on daylight, when you need the water most.", "நீர் இறைப்பது விவசாயிகளுக்கு பெரிய மின் செலவு. சோலார் பம்ப் மற்றும் பண்ணை மின் சிஸ்டம்கள் பகல் வெளிச்சத்தில் இயங்கும்; தண்ணீர் அதிகம் தேவைப்படும் நேரமும் அதுவே."],
    feats: [
      [["Solar water pumping", "சோலார் நீர் இறைப்பு"], ["Pump sets driven by solar panels for borewells, wells and farm ponds, sized to your water need.", "ஆழ்துளை கிணறு, கிணறு, பண்ணைக் குட்டைக்கு சோலார் பேனல்களால் இயங்கும் பம்ப், உங்கள் நீர் தேவைக்கு ஏற்ற அளவில்."]],
      [["Farm power", "பண்ணை மின்சாரம்"], ["Power for lighting, fencing, cold rooms and small processing units.", "விளக்கு, வேலி, குளிர் அறை, சிறு பதப்படுத்தும் அலகுகளுக்கு மின்சாரம்."]],
      [["Diesel replacement", "டீசலுக்கு மாற்று"], ["Replace diesel pump sets and reduce fuel cost and noise.", "டீசல் பம்ப் செட்களை மாற்றி எரிபொருள் செலவையும் சத்தத்தையும் குறையுங்கள்."]],
      [["Scheme guidance", "திட்ட வழிகாட்டுதல்"], ["Government schemes such as PM-KUSUM may support farmers. We guide you on eligibility and paperwork.", "பிஎம்-குசும் போன்ற அரசு திட்டங்கள் விவசாயிகளுக்கு உதவலாம். தகுதி மற்றும் ஆவணங்களில் வழிகாட்டுவோம்."]]
    ],
    suitsTitle: ["Who it suits", "யாருக்கு பொருந்தும்"],
    suits: [["Farmers with borewells or open wells", "ஆழ்துளை அல்லது திறந்த கிணறு உள்ள விவசாயிகள்"], ["Orchards, plantations and nurseries", "தோட்டங்கள், தோப்புகள் மற்றும் நாற்றங்கால்கள்"], ["Poultry and dairy farms", "கோழி மற்றும் பால் பண்ணைகள்"], ["Small agro-processing units", "சிறு வேளாண் பதப்படுத்தும் அலகுகள்"]],
    faqs: [
      [["Can a solar pump work without an EB connection?", "EB இணைப்பு இல்லாமல் சோலார் பம்ப் வேலை செய்யுமா?"], ["Yes. A solar pump runs directly on solar power, so it works where grid supply is poor or unavailable.", "ஆம். சோலார் பம்ப் நேரடியாக சோலார் மின்சாரத்தில் இயங்கும்; கிரிட் மின்சாரம் மோசமாக அல்லது இல்லாத இடங்களிலும் வேலை செய்யும்."]],
      [["Is there a subsidy for solar pumps?", "சோலார் பம்புகளுக்கு மானியம் உண்டா?"], ["Schemes like PM-KUSUM exist, but availability and rules vary by state and time. We check what applies to you.", "பிஎம்-குசும் போன்ற திட்டங்கள் உள்ளன; ஆனால் கிடைப்பதும் விதிகளும் மாநிலம் மற்றும் காலத்திற்கு ஏற்ப மாறும். உங்களுக்கு எது பொருந்தும் என்று பார்ப்போம்."]]
    ]
  },
  {
    slug: "solar-consultation", tag: ["Know Before You Invest", "முதலீடு செய்யும் முன் தெரிந்துகொள்ளுங்கள்"], photo2: "images/handshake.webp", name: ["Solar Consultation", "சோலார் ஆலோசனை"], photo: "images/solar-pylons-sunset.png", hero: "images/solar-sunset.webp", heroPos: "50% 40%", photoAlt: "Solar field and power lines at sunset", pos: "50% 45%",
    title: "Solar & Energy Consultation, System Design | Jesaron Energy",
    desc: "Honest solar and energy consultation: bill analysis, feasibility, savings estimate and detailed system design for homes, businesses and farms.",
    titleTa: "சோலார் மற்றும் ஆற்றல் ஆலோசனை, சிஸ்டம் வடிவமைப்பு | ஜெசரோன் எனர்ஜி",
    h1: ["Solar consultation and system design", "சோலார் ஆலோசனை மற்றும் சிஸ்டம் வடிவமைப்பு"],
    lead: ["Before you buy, know what size you need, what it costs and what you will save. We study your usage and design the system on paper first.", "வாங்குவதற்கு முன் உங்களுக்கு என்ன அளவு தேவை, செலவு எவ்வளவு, எவ்வளவு சேமிப்பு என்று தெரிந்துகொள்ளுங்கள். உங்கள் பயன்பாட்டை ஆய்வு செய்து, முதலில் காகிதத்தில் சிஸ்டத்தை வடிவமைக்கிறோம்."],
    feats: [
      [["Solar consultation", "சோலார் ஆலோசனை"], ["Is solar right for you? We check your roof, shade, budget and goals and give an honest answer.", "சோலார் உங்களுக்கு சரியா? மேற்கூரை, நிழல், பட்ஜெட், இலக்குகளைப் பார்த்து நேர்மையான பதில் தருவோம்."]],
      [["Energy consultation", "மின் ஆற்றல் ஆலோசனை"], ["We read your bills and usage pattern and suggest ways to cut consumption along with solar.", "பில்களையும் பயன்பாட்டு முறையையும் படித்து, சோலாருடன் மின் பயன்பாட்டைக் குறைக்கும் வழிகளைச் சொல்வோம்."]],
      [["Solar system design", "சோலார் சிஸ்டம் வடிவமைப்பு"], ["Panel layout, string and inverter sizing, structure design, cable and earthing plan, and a single-line diagram.", "பேனல் அமைப்பு, ஸ்ட்ரிங் மற்றும் இன்வெர்ட்டர் அளவு, ஸ்டாண்ட் வடிவமைப்பு, கேபிள் மற்றும் எர்த்திங் திட்டம், சிங்கிள்-லைன் வரைபடம்."]],
      [["Savings estimate", "சேமிப்பு மதிப்பீடு"], ["A clear estimate of generation and bill reduction in your written quotation.", "உற்பத்தி மற்றும் பில் குறைப்பின் தெளிவான மதிப்பீடு உங்கள் எழுத்துப்பூர்வ விலைப்பட்டியலில்."]]
    ],
    suitsTitle: ["Who it helps", "யாருக்கு உதவும்"],
    suits: [["Owners comparing several quotations", "பல விலைப்பட்டியல்களை ஒப்பிடும் உரிமையாளர்கள்"], ["Businesses planning a large rooftop", "பெரிய மேற்கூரை திட்டமிடும் வணிகங்கள்"], ["Builders and architects planning new buildings", "புதிய கட்டிடம் திட்டமிடும் கட்டுநர்கள் மற்றும் கட்டிடக் கலைஞர்கள்"], ["Anyone unsure whether solar will work for them", "சோலார் தனக்கு பொருந்துமா என்று தெரியாதவர்கள்"]],
    faqs: [
      [["Is the consultation free?", "ஆலோசனை இலவசமா?"], ["The first site visit and quotation are free. Detailed design for large projects is discussed with you upfront.", "முதல் தள ஆய்வும் விலைப்பட்டியலும் இலவசம். பெரிய திட்டங்களுக்கான விரிவான வடிவமைப்பு பற்றி முன்கூட்டியே பேசுவோம்."]],
      [["What do I need to share?", "நான் என்ன பகிர வேண்டும்?"], ["Your last 12 EB bills if you have them, photos or a plan of the roof, and your contact details.", "உங்களிடம் இருந்தால் கடந்த 12 EB பில்கள், மேற்கூரையின் புகைப்படங்கள் அல்லது வரைபடம், உங்கள் தொடர்பு விவரங்கள்."]]
    ]
  },
  {
    slug: "battery-energy-storage", tag: ["Store Your Sun, Keep Your Power On", "சூரிய ஆற்றலைச் சேமியுங்கள், மின்சாரத்தைத் தொடருங்கள்"], photo2: "images/battery-jesaron.webp", photo3: "images/battery-jesaron.webp", name: ["Battery Energy Storage Systems", "பேட்டரி ஆற்றல் சேமிப்பு சிஸ்டம்"], sq: true, photo: "images/bess-container-farm.webp", hero: "images/wind-sunset.webp", heroPos: "50% 78%", photoAlt: "Battery energy storage containers beside a large solar farm (illustrative image)", pos: "50% 50%",
    title: "Solar Battery Storage & Backup Systems | Jesaron Energy",
    desc: "Battery energy storage for homes and businesses: backup during power cuts, hybrid solar and off-grid systems sized to your load.",
    titleTa: "சோலார் பேட்டரி சேமிப்பு மற்றும் பேக்அப் | ஜெசரோன் எனர்ஜி",
    h1: ["Battery energy storage for backup and independence", "பேக்அப் மற்றும் சுயசார்புக்கான பேட்டரி ஆற்றல் சேமிப்பு"],
    lead: ["A battery stores your solar power for the evening and for power cuts. We size the battery to the loads you want to keep running.", "பேட்டரி உங்கள் சோலார் மின்சாரத்தை மாலைக்கும் மின்வெட்டுக்கும் சேமிக்கும். நீங்கள் இயங்க வைக்க விரும்பும் சாதனங்களுக்கு ஏற்ப பேட்டரியை அளவிடுகிறோம்."],
    feats: [
      [["Home backup", "வீட்டு பேக்அப்"], ["Run fans, lights, Wi-Fi, fridge and chosen loads during power cuts.", "மின்வெட்டில் மின்விசிறி, விளக்கு, வை-ஃபை, ஃபிரிட்ஜ் மற்றும் தேர்வு செய்த சாதனங்களை இயக்கலாம்."]],
      [["Hybrid solar and battery", "சோலார் மற்றும் பேட்டரி ஹைப்ரிட்"], ["Solar charges the battery in the day and supports the home at night.", "பகலில் சோலார் பேட்டரியை சார்ஜ் செய்யும்; இரவில் வீட்டிற்கு உதவும்."]],
      [["Business backup", "வணிக பேக்அப்"], ["Keep billing systems, lights, cold storage or key machines running.", "பில்லிங் சிஸ்டம், விளக்கு, குளிர்பதனம் அல்லது முக்கிய இயந்திரங்கள் நிற்காமல் இயங்கும்."]],
      [["Off-grid storage", "ஆஃப்-கிரிட் சேமிப்பு"], ["Batteries sized for farms and remote sites without reliable grid power.", "நம்பகமான கிரிட் மின்சாரம் இல்லாத பண்ணைகள் மற்றும் தொலைதூர இடங்களுக்கு ஏற்ற பேட்டரிகள்."]]
    ],
    suitsTitle: ["Who it suits", "யாருக்கு பொருந்தும்"],
    suits: [["Areas with frequent power cuts", "அடிக்கடி மின்வெட்டு உள்ள பகுதிகள்"], ["Families who work or study from home", "வீட்டிலிருந்து வேலை அல்லது படிப்பவர்கள்"], ["Shops and clinics that cannot stop", "நிற்க முடியாத கடைகள் மற்றும் கிளினிக்குகள்"], ["Off-grid and remote sites", "ஆஃப்-கிரிட் மற்றும் தொலைதூர இடங்கள்"]],
    faqs: [
      [["How long will a battery run my home?", "பேட்டரி என் வீட்டை எவ்வளவு நேரம் இயக்கும்?"], ["It depends on the battery size and what you connect. We size it to the backup hours you want.", "பேட்டரியின் அளவையும் இணைக்கும் சாதனங்களையும் பொறுத்தது. நீங்கள் விரும்பும் பேக்அப் நேரத்திற்கு ஏற்ப அளவிடுகிறோம்."]],
      [["Which battery type is used?", "எந்த வகை பேட்டரி பயன்படுத்தப்படுகிறது?"], ["Lithium batteries are common today, and lead-acid is also available. We recommend by your budget and use, and list the make in your quotation.", "இன்று லித்தியம் பேட்டரிகள் பொதுவானவை; லெட்-ஆசிட் பேட்டரிகளும் கிடைக்கும். பட்ஜெட் மற்றும் பயன்பாட்டிற்கு ஏற்ப பரிந்துரைத்து, பிராண்டை விலைப்பட்டியலில் தருவோம்."]]
    ]
  },
  {
    slug: "solar-products", tag: ["Quality Parts, Clearly Listed", "தரமான பாகங்கள், தெளிவான பட்டியல்"], photo2: "images/wind-sunset.webp", name: ["Solar Products", "சோலார் பொருட்கள்"], photo: "images/structure-storm-wide.webp", photoAlt: "Elevated mounting structure with solar modules on a terrace, shown in heavy rain (illustration)", pos: "50% 40%",
    title: "Solar Panels, Inverters & Mounting Structures | Jesaron Energy",
    desc: "Solar modules, inverters, mounting structures, batteries and accessories supplied with installation for homes, businesses and farms.",
    titleTa: "சோலார் பேனல், இன்வெர்ட்டர், ஸ்டாண்ட் | ஜெசரோன் எனர்ஜி",
    h1: ["Solar products we supply and install", "நாங்கள் வழங்கி நிறுவும் சோலார் பொருட்கள்"],
    lead: ["A solar system is only as good as its parts. We supply the full set and tell you what each item is and why we chose it.", "சோலார் சிஸ்டம் அதன் பாகங்களின் தரத்தைப் பொறுத்தது. முழு தொகுப்பையும் வழங்கி, ஒவ்வொன்றும் என்ன, ஏன் தேர்வு செய்தோம் என்று சொல்வோம்."],
    feats: [
      [["Solar Modules", "சோலார் மாட்யூல்கள்"], ["Mono-crystalline panels in the wattage that fits your roof. Bifacial and high-efficiency options where they make sense.", "உங்கள் மேற்கூரைக்கு ஏற்ற வாட்டேஜில் மோனோ-கிரிஸ்டலைன் பேனல்கள். பொருத்தமான இடங்களில் பைஃபேசியல் மற்றும் உயர்-திறன் தேர்வுகள்."]],
      [["Solar Inverters", "சோலார் இன்வெர்ட்டர்கள்"], ["On-grid, hybrid and off-grid inverters with monitoring so you can see your generation.", "உற்பத்தியைப் பார்க்க கண்காணிப்புடன் ஆன்-கிரிட், ஹைப்ரிட், ஆஃப்-கிரிட் இன்வெர்ட்டர்கள்."]],
      [["Mounting Structures", "பொருத்தும் ஸ்டாண்ட்கள்"], ["Hot-dip galvanised and powder-coated structures, from flat-roof frames to raised terrace structures.", "ஹாட்-டிப் கால்வனைஸ்டு மற்றும் பவுடர் கோட் ஸ்டாண்ட்கள்; தட்டை மேற்கூரை ஃப்ரேம் முதல் உயர்த்திய மாடி ஸ்டாண்ட் வரை."]],
      [["Batteries & Storage", "பேட்டரிகள் & சேமிப்பு"], ["Lithium and lead-acid batteries for backup and hybrid systems.", "பேக்அப் மற்றும் ஹைப்ரிட் சிஸ்டம்களுக்கு லித்தியம் மற்றும் லெட்-ஆசிட் பேட்டரிகள்."]],
      [["Solar Accessories", "சோலார் துணைப்பொருட்கள்"], ["Cables, connectors, DC and AC protection, earthing kits and monitoring devices.", "கேபிள், கனெக்டர், DC மற்றும் AC பாதுகாப்பு, எர்த்திங் கிட், கண்காணிப்பு கருவிகள்."]]
    ],
    suitsTitle: ["Why the parts matter", "பாகங்கள் ஏன் முக்கியம்"],
    suits: [["Right size for your load", "உங்கள் தேவைக்கு ஏற்ற அளவு"], ["Safe protection and earthing", "பாதுகாப்பான பாதுகாப்பு மற்றும் எர்த்திங்"], ["A clear list of every item in your quotation", "விலைப்பட்டியலில் ஒவ்வொரு பொருளின் தெளிவான பட்டியல்"], ["Brand and warranty terms written down", "பிராண்ட் மற்றும் வாரண்டி நிபந்தனைகள் எழுத்தில்"]],
    faqs: [
      [["Which brands do you use?", "எந்த பிராண்டுகளைப் பயன்படுத்துகிறீர்கள்?"], ["We list the exact brand, model and warranty of every item in your quotation. Ask us for options at different budgets.", "ஒவ்வொரு பொருளின் பிராண்ட், மாடல், வாரண்டியை உங்கள் விலைப்பட்டியலில் தருவோம். வெவ்வேறு பட்ஜெட்டுக்கான தேர்வுகளைக் கேளுங்கள்."]],
      [["What is a raised terrace structure?", "உயர்த்திய மாடி ஸ்டாண்ட் என்றால் என்ன?"], ["A tall structure that holds panels above your terrace. It keeps the floor usable and also gives shade.", "மாடிக்கு மேலே பேனல்களைத் தாங்கும் உயரமான ஸ்டாண்ட். தரைப்பகுதியை பயன்படுத்தவும், நிழல் கிடைக்கவும் உதவும்."]]
    ]
  }
];


/* ---------------- product pages (one page per product in the Products menu; Batteries uses /battery-energy-storage) ---------------- */
const PRODUCT_PAGES = [
  {
    kind: "product", slug: "solar-modules", tag: ["Panels Sized to Your Roof", "உங்கள் மேற்கூரைக்கு ஏற்ற பேனல்கள்"], photo: "images/rooftop-home.webp", hero: "images/flow-sunset.webp", heroPos: "50% 76%", photo3: "images/structure-evening.webp", photoAlt: "Solar panels installed on a rooftop", pos: "50% 50%", photo2: "images/residential-home.webp",
    name: ["Solar Modules", "சோலார் மாட்யூல்கள்"],
    title: "Solar Modules and Panels for Homes and Businesses | Jesaron Energy",
    desc: "Mono-crystalline, TOPCon and bifacial solar modules supplied and installed by Jesaron Energy across Tamil Nadu. Brand, model and warranty listed in your quotation.",
    titleTa: "சோலார் மாட்யூல்கள் மற்றும் பேனல்கள் | ஜெசரோன் எனர்ஜி",
    h1: ["Solar modules chosen for your roof", "உங்கள் மேற்கூரைக்காக தேர்ந்தெடுத்த சோலார் மாட்யூல்கள்"],
    lead: ["The solar module is the part that turns sunlight into power. We help you pick the right type and wattage for your roof space and your bill, and we write the brand, model and warranty in your quotation.", "சோலார் மாட்யூல் தான் சூரிய ஒளியை மின்சாரமாக மாற்றுகிறது. உங்கள் மேற்கூரை இடம் மற்றும் பில்லுக்கு ஏற்ற வகை, வாட்டேஜைத் தேர்வு செய்ய உதவுவோம்; பிராண்ட், மாடல், வாரண்டியை விலைப்பட்டியலில் எழுதித் தருவோம்."],
    feats: [
      [["Mono-crystalline panels", "மோனோ-கிரிஸ்டலைன் பேனல்கள்"], ["High-efficiency cells that make more power from the same roof space.", "ஒரே மேற்கூரை இடத்தில் அதிக மின்சாரம் தரும் உயர்-திறன் செல்கள்."]],
      [["TOPCon and half-cut cells", "TOPCon மற்றும் ஹாஃப்-கட் செல்கள்"], ["Newer cell design that handles heat and partial shade better.", "வெப்பத்தையும் பகுதி நிழலையும் சிறப்பாக சமாளிக்கும் புதிய செல் வடிவமைப்பு."]],
      [["Bifacial options", "பைஃபேசியல் தேர்வுகள்"], ["Panels that also catch light reflected from below, useful on open terraces and ground-mount sites.", "கீழிருந்து வரும் பிரதிபலிப்பு ஒளியையும் பயன்படுத்தும் பேனல்கள்; திறந்த மாடி மற்றும் தரை அமைப்புகளுக்கு ஏற்றது."]],
      [["Right wattage for your roof", "உங்கள் மேற்கூரைக்கு ஏற்ற வாட்டேஜ்"], ["We match panel size and count to your shadow-free space, so no roof area is wasted.", "நிழல் இல்லாத இடத்துக்கு ஏற்ப பேனல் அளவையும் எண்ணிக்கையையும் பொருத்துவோம்."]]
    ],
    suitsTitle: ["What we check before choosing", "தேர்வு செய்வதற்கு முன் நாங்கள் பார்ப்பது"],
    suits: [["Shadow-free roof area and direction", "நிழல் இல்லாத மேற்கூரை இடம் மற்றும் திசை"], ["Your monthly units and sanctioned load", "உங்கள் மாத யூனிட்கள் மற்றும் அனுமதிக்கப்பட்ட மின் தேவை"], ["Warranty terms written in your quotation", "விலைப்பட்டியலில் எழுதப்பட்ட வாரண்டி நிபந்தனைகள்"], ["Subsidy rules, where you apply for one", "மானியத்துக்கு விண்ணப்பித்தால் அதன் விதிமுறைகள்"]],
    faqs: [
      [["How long do solar panels last?", "சோலார் பேனல்கள் எத்தனை ஆண்டுகள் நீடிக்கும்?"], ["Good panels keep producing for 25 years or more, with slow, small drops in output each year. The performance warranty on your quotation tells you the exact terms.", "நல்ல பேனல்கள் 25 ஆண்டுகள் அல்லது அதற்கு மேல் மின்சாரம் தரும்; ஆண்டுதோறும் உற்பத்தி மெதுவாக சிறிதளவு குறையும். சரியான நிபந்தனைகள் உங்கள் விலைப்பட்டியலில் இருக்கும்."]],
      [["Do I need special panels for the PM Surya Ghar subsidy?", "PM சூர்யா கர் மானியத்துக்கு சிறப்பு பேனல்கள் தேவையா?"], ["The scheme has its own rules on the type of module. We check this before we quote, so your system qualifies if you want the subsidy.", "இந்த திட்டத்தில் மாட்யூல் வகைக்கு தனி விதிமுறைகள் உள்ளன. மானியம் வேண்டுமெனில் தகுதி பெறும்படி, விலைப்பட்டியலுக்கு முன்பே அதைச் சரிபார்ப்போம்."]],
      [["Does cleaning matter?", "பேனலை சுத்தம் செய்வது முக்கியமா?"], ["Dust and bird droppings cut output. Clean the panels with water now and then, early in the morning or in the evening when they are cool.", "தூசி, பறவை எச்சம் உற்பத்தியைக் குறைக்கும். காலை அல்லது மாலை பேனல்கள் குளிர்ந்திருக்கும்போது அவ்வப்போது தண்ணீரால் சுத்தம் செய்யுங்கள்."]]
    ]
  },
  {
    kind: "product", slug: "solar-inverters", tag: ["The Brain of Your System", "உங்கள் சிஸ்டத்தின் மூளை"], photo: "images/smart-home-flow.webp", hero: "images/flow-sunset.webp", heroPos: "50% 30%", photo3: "images/solar-inverter-kit.webp", photoAlt: "Home powered by solar with an inverter and monitoring (illustration)", pos: "50% 50%", photo2: "images/rooftop-home.webp",
    name: ["Solar Inverters", "சோலார் இன்வெர்ட்டர்கள்"],
    title: "Solar Inverters: On-Grid, Hybrid and Off-Grid | Jesaron Energy",
    desc: "On-grid, hybrid and off-grid solar inverters with generation monitoring, supplied and installed by Jesaron Energy across Tamil Nadu.",
    titleTa: "சோலார் இன்வெர்ட்டர்கள்: ஆன்-கிரிட், ஹைப்ரிட், ஆஃப்-கிரிட் | ஜெசரோன் எனர்ஜி",
    h1: ["The right inverter for your system", "உங்கள் சிஸ்டத்துக்கு ஏற்ற இன்வெர்ட்டர்"],
    lead: ["Panels make DC power. The inverter turns it into the AC power your home uses and shows what you generate. We pick the type that fits how you use power, and list the brand, model and warranty in writing.", "பேனல்கள் DC மின்சாரம் தரும்; இன்வெர்ட்டர் அதை வீட்டில் பயன்படும் AC மின்சாரமாக மாற்றி, உற்பத்தியைக் காட்டும். நீங்கள் மின்சாரம் பயன்படுத்தும் விதத்துக்கு ஏற்ற வகையைத் தேர்ந்து, பிராண்ட், மாடல், வாரண்டியை எழுத்தில் தருவோம்."],
    feats: [
      [["On-grid inverters", "ஆன்-கிரிட் இன்வெர்ட்டர்கள்"], ["Run your home from solar in the daytime and send extra units to the grid through net metering.", "பகலில் வீட்டை சோலாரில் இயக்கி, மிச்ச யூனிட்களை நெட் மீட்டரிங் மூலம் கிரிட்டுக்கு அனுப்பும்."]],
      [["Hybrid inverters", "ஹைப்ரிட் இன்வெர்ட்டர்கள்"], ["Work with a battery so important loads keep running when the grid goes off.", "பேட்டரியுடன் இணைந்து, மின்தடையின்போதும் முக்கிய சாதனங்களை இயக்கும்."]],
      [["Off-grid inverters", "ஆஃப்-கிரிட் இன்வெர்ட்டர்கள்"], ["Stand-alone systems with batteries for farms and places without a reliable grid.", "நம்பகமான மின் இணைப்பு இல்லாத வயல், இடங்களுக்கு பேட்டரியுடன் தனித்து இயங்கும் சிஸ்டம்."]],
      [["Phone monitoring", "போன் கண்காணிப்பு"], ["Check daily and monthly generation from your phone. App features depend on the inverter brand.", "தினசரி, மாத உற்பத்தியை போனில் பாருங்கள். ஆப் வசதிகள் இன்வெர்ட்டர் பிராண்டைப் பொறுத்தது."]]
    ],
    suitsTitle: ["How we choose", "நாங்கள் எப்படி தேர்வு செய்கிறோம்"],
    suits: [["Size matched to your solar array and load", "உங்கள் சோலார் அமைப்பு மற்றும் மின் தேவைக்கு ஏற்ற அளவு"], ["On-grid, hybrid or off-grid, based on your power cuts and goals", "மின்தடை மற்றும் தேவைக்கு ஏற்ப ஆன்-கிரிட், ஹைப்ரிட் அல்லது ஆஃப்-கிரிட்"], ["Safe AC and DC protection and earthing", "பாதுகாப்பான AC, DC பாதுகாப்பு மற்றும் எர்த்திங்"], ["Warranty and service terms written down", "வாரண்டி மற்றும் சேவை நிபந்தனைகள் எழுத்தில்"]],
    faqs: [
      [["Will my solar work during a power cut?", "மின்தடையின்போது சோலார் வேலை செய்யுமா?"], ["A normal on-grid inverter switches off during a power cut, for the safety of line workers. To keep power on, you need a hybrid inverter with a battery.", "சாதாரண ஆன்-கிரிட் இன்வெர்ட்டர் மின்தடையின்போது, லைன் ஊழியர்களின் பாதுகாப்புக்காக, நின்றுவிடும். மின்சாரம் தொடர, பேட்டரியுடன் கூடிய ஹைப்ரிட் இன்வெர்ட்டர் தேவை."]],
      [["Which inverter type should I take?", "எந்த வகை இன்வெர்ட்டர் எடுக்க வேண்டும்?"], ["If power cuts are rare, on-grid gives the best saving for the cost. If you need backup, take hybrid. We explain the difference at the site visit.", "மின்தடை அரிது என்றால் செலவுக்கு ஏற்ற சிறந்த சேமிப்பு ஆன்-கிரிட். பேக்அப் தேவை என்றால் ஹைப்ரிட். தள ஆய்வில் வேறுபாட்டை விளக்குவோம்."]],
      [["How long does an inverter last?", "இன்வெர்ட்டர் எத்தனை ஆண்டுகள் நீடிக்கும்?"], ["An inverter usually has a shorter life than panels, so the warranty matters. We write the warranty years in your quotation.", "இன்வெர்ட்டரின் ஆயுள் பொதுவாக பேனல்களை விட குறைவு; அதனால் வாரண்டி முக்கியம். வாரண்டி ஆண்டுகளை விலைப்பட்டியலில் எழுதுவோம்."]]
    ]
  },
  {
    kind: "product", slug: "mounting-structures", tag: ["Built to Stand the Weather", "வானிலையைத் தாங்கும்படி கட்டப்பட்டது"], photo: "images/mounting-structure.webp", hero: "images/structure-storm-wide.webp", photo3: "images/structure-evening.webp", photoAlt: "Raised solar mounting structure in a storm (illustration)", pos: "50% 40%", photo2: "images/structure-family.webp",
    name: ["Mounting Structures", "மவுண்டிங் ஸ்டாண்ட்கள்"],
    title: "Solar Mounting Structures for Roofs and Terraces | Jesaron Energy",
    desc: "Hot-dip galvanised solar mounting structures for flat roofs, sheet roofs, raised terraces and ground-mount sites in Tamil Nadu.",
    titleTa: "சோலார் மவுண்டிங் ஸ்டாண்ட்கள் | ஜெசரோன் எனர்ஜி",
    h1: ["Mounting structures built for Tamil Nadu weather", "தமிழ்நாட்டு வானிலைக்கு ஏற்ப கட்டிய மவுண்டிங் ஸ்டாண்ட்கள்"],
    lead: ["The structure holds your panels for 25 years, through wind, rain and coastal air. We build it from hot-dip galvanised steel and choose the design for your roof or land.", "ஸ்டாண்ட் உங்கள் பேனல்களை காற்று, மழை, கடற்கரை காற்று என அனைத்தையும் தாங்கி 25 ஆண்டுகள் தாங்க வேண்டும். ஹாட்-டிப் கால்வனைஸ்டு ஸ்டீலில் உருவாக்கி, உங்கள் மேற்கூரை அல்லது நிலத்துக்கு ஏற்ற வடிவமைப்பைத் தேர்வு செய்வோம்."],
    feats: [
      [["Flat-roof frames", "தட்டை மேற்கூரை ஃப்ரேம்கள்"], ["Tilted frames set at the right angle for the best yearly output.", "ஆண்டு முழுவதும் சிறந்த உற்பத்திக்கு சரியான கோணத்தில் அமைக்கப்பட்ட ஃப்ரேம்கள்."]],
      [["Sheet-roof mounting", "தகரக் கூரை பொருத்தம்"], ["Rail and clamp systems for metal sheet roofs on factories, sheds and farms.", "தொழிற்சாலை, ஷெட், பண்ணை தகரக் கூரைகளுக்கான ரெயில் மற்றும் கிளாம்ப் அமைப்பு."]],
      [["Raised terrace structures", "உயர்த்திய மாடி ஸ்டாண்ட்கள்"], ["Tall structures that hold panels above the terrace, keeping the floor usable and giving shade.", "மாடிக்கு மேலே பேனல்களைத் தாங்கும் உயரமான ஸ்டாண்ட்; தரையையும் பயன்படுத்தலாம், நிழலும் கிடைக்கும்."]],
      [["Ground-mount structures", "தரையில் பொருத்தும் ஸ்டாண்ட்கள்"], ["For farms and open land, with foundations designed for the soil and wind.", "வயல் மற்றும் திறந்த நிலத்துக்கு; மண் மற்றும் காற்றுக்கு ஏற்ற அடித்தளத்துடன்."]]
    ],
    suitsTitle: ["What makes them last", "ஏன் நீண்ட காலம் நிற்கும்"],
    suits: [["Hot-dip galvanised steel against rust", "துருவைத் தடுக்கும் ஹாட்-டிப் கால்வனைஸ்டு ஸ்டீல்"], ["Designed for high wind speeds", "அதிக காற்றின் வேகத்தைத் தாங்கும் வடிவமைப்பு"], ["Welds inspected before the structure leaves the workshop", "ஸ்டாண்ட் வெளியே செல்லும் முன் வெல்டிங் ஆய்வு"], ["Structural sign-off by a Chartered Engineer", "Chartered Engineer-இன் கட்டமைப்பு சான்றிதழ்"]],
    faqs: [
      [["What is a raised terrace structure?", "உயர்த்திய மாடி ஸ்டாண்ட் என்றால் என்ன?"], ["A tall structure that holds panels above your terrace. It keeps the floor usable and also gives shade.", "மாடிக்கு மேலே பேனல்களைத் தாங்கும் உயரமான ஸ்டாண்ட். தரைப்பகுதியை பயன்படுத்தவும், நிழல் கிடைக்கவும் உதவும்."]],
      [["Will it rust near the coast?", "கடற்கரைப் பகுதியில் துருப்பிடிக்குமா?"], ["Hot-dip galvanising protects steel well against humid and salty air. We tell you the coating thickness in your quotation.", "ஈரப்பதம், உப்புக் காற்றிலிருந்து ஹாட்-டிப் கால்வனைசிங் ஸ்டீலை நன்கு பாதுகாக்கும். பூச்சின் தடிமனை விலைப்பட்டியலில் தெரிவிப்போம்."]],
      [["Can the structure be made to fit my roof?", "என் மேற்கூரைக்கு ஏற்ப ஸ்டாண்டை செய்ய முடியுமா?"], ["Yes. We measure your roof at the site visit and make the structure to fit, instead of forcing a standard frame.", "முடியும். தள ஆய்வில் மேற்கூரையை அளந்து, சாதாரண ஃப்ரேமை திணிக்காமல் ஏற்றபடி ஸ்டாண்டை செய்வோம்."]]
    ]
  },
  {
    kind: "product", slug: "solar-accessories", tag: ["The Small Parts That Keep It Safe", "பாதுகாப்பைத் தரும் சிறிய பாகங்கள்"], photo: "images/accessories-kit.webp", hero: "images/structure-storm-wide.webp", heroPos: "50% 35%", photo3: "images/accessories-range.webp", contain: true, photoAlt: "Rooftop solar installation with cabling and protection equipment", pos: "50% 50%", photo2: "images/rooftop-industrial.webp",
    name: ["Solar Accessories", "சோலார் துணைப்பொருட்கள்"],
    title: "Solar Cables, Protection and Earthing Accessories | Jesaron Energy",
    desc: "Solar cables, connectors, DC and AC protection boxes, earthing kits and monitoring devices supplied with every Jesaron Energy installation.",
    titleTa: "சோலார் கேபிள், பாதுகாப்பு, எர்த்திங் துணைப்பொருட்கள் | ஜெசரோன் எனர்ஜி",
    h1: ["Cables, protection and earthing, done properly", "கேபிள், பாதுகாப்பு, எர்த்திங் சரியாக"],
    lead: ["Panels and inverter get the attention, but cables, protection and earthing decide how safe and steady the system is. We supply these with every installation and list them in your quotation.", "பேனல், இன்வெர்ட்டருக்குத் தான் கவனம் கிடைக்கும்; ஆனால் சிஸ்டம் எவ்வளவு பாதுகாப்பாக, நிலையாக இருக்கும் என்பதை கேபிள், பாதுகாப்பு, எர்த்திங் தீர்மானிக்கும். ஒவ்வொரு நிறுவலுடனும் இவற்றை வழங்கி, விலைப்பட்டியலில் பட்டியலிடுவோம்."],
    feats: [
      [["Solar cables and connectors", "சோலார் கேபிள் மற்றும் கனெக்டர்கள்"], ["UV-resistant DC cables and tight connectors, sized for the current they carry.", "புற ஊதா எதிர்ப்பு DC கேபிள்கள் மற்றும் இறுக்கமான கனெக்டர்கள்; மின்னோட்டத்துக்கு ஏற்ற அளவில்."]],
      [["DC and AC protection", "DC மற்றும் AC பாதுகாப்பு"], ["Protection boxes with breakers and surge protection between panels, inverter and your board.", "பேனல், இன்வெர்ட்டர், உங்கள் போர்டுக்கு இடையே பிரேக்கர், சர்ஜ் பாதுகாப்புடன் கூடிய பாதுகாப்பு பெட்டிகள்."]],
      [["Earthing kits", "எர்த்திங் கிட்"], ["Proper earthing for the structure and equipment, and lightning protection where needed.", "ஸ்டாண்ட் மற்றும் உபகரணங்களுக்கு சரியான எர்த்திங்; தேவைப்படும் இடங்களில் மின்னல் பாதுகாப்பு."]],
      [["Monitoring devices", "கண்காணிப்பு கருவிகள்"], ["Data loggers and meters so you can see your generation and spot problems early.", "உற்பத்தியைப் பார்க்கவும், பிரச்சினைகளை முன்கூட்டியே கண்டறியவும் டேட்டா லாகர்கள், மீட்டர்கள்."]]
    ],
    suitsTitle: ["Why these parts matter", "இந்த பாகங்கள் ஏன் முக்கியம்"],
    suits: [["Safe protection against surges and faults", "மின் ஏற்றம், பழுதிலிருந்து பாதுகாப்பு"], ["Correct cable size to avoid heat and power loss", "வெப்பம், மின் இழப்பைத் தவிர்க்க சரியான கேபிள் அளவு"], ["Earthing checked at handover", "ஒப்படைக்கும்போது எர்த்திங் சோதனை"], ["Every item listed in your quotation", "ஒவ்வொரு பொருளும் விலைப்பட்டியலில்"]],
    faqs: [
      [["Are accessories included in the quotation?", "துணைப்பொருட்கள் விலைப்பட்டியலில் அடங்குமா?"], ["Yes. Cables, protection boxes, earthing and fittings are listed item by item, so there are no hidden extras.", "ஆம். கேபிள், பாதுகாப்பு பெட்டி, எர்த்திங், பொருத்திகள் ஒவ்வொன்றும் தனித்தனியாக பட்டியலிடப்படும்; மறைந்த கூடுதல் செலவு இல்லை."]],
      [["Why does earthing matter?", "எர்த்திங் ஏன் முக்கியம்?"], ["Earthing carries stray current safely into the ground. It protects people and equipment from shocks and lightning.", "எர்த்திங் தவறிய மின்னோட்டத்தை பாதுகாப்பாக நிலத்துக்கு அனுப்பும். மின் அதிர்ச்சி, மின்னலிலிருந்து மனிதர்களையும் உபகரணங்களையும் காக்கும்."]]
    ]
  }
];

/* MODULE_SECTION: Jesaron SS-600+ series solar module (from the Jesaron product sheet) */
const panelSvg = () => {
  let cells = "";
  const cols = 6, rows = 12, w = 22, h = 11.5, x0 = 14, y0 = 14;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) cells += `<rect x="${(x0 + c * (w + 1.6)).toFixed(1)}" y="${(y0 + r * (h + 1.6)).toFixed(1)}" width="${w}" height="${h}" rx="1.2"/>`;
  return `<svg class="mod-svg" viewBox="0 0 170 215" role="img" aria-label="Illustration of a half-cut bifacial solar module"><defs><linearGradient id="mdg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1b3d78"/><stop offset="1" stop-color="#0a1a3a"/></linearGradient><linearGradient id="mds" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><clipPath id="mdc"><rect x="4" y="4" width="162" height="207" rx="4"/></clipPath></defs><rect x="2" y="2" width="166" height="211" rx="6" fill="#0c1424" stroke="#2c3a58" stroke-width="2"/><rect x="4" y="4" width="162" height="207" rx="4" fill="url(#mdg)"/><g fill="#0b1630" stroke="#5f86c9" stroke-width=".5" stroke-opacity=".6">${cells}</g><path d="M4 108.5H166" stroke="#7da2e6" stroke-width="1.2" opacity=".7"/><g clip-path="url(#mdc)"><rect class="mod-shine" x="-60" y="0" width="50" height="215" fill="url(#mds)" transform="skewX(-18)"/></g></svg>`;
};
const MODULE_SECTION = () => {
  const stats = [
    ["30", " years", " ஆண்டுகள்", ["Performance warranty", "செயல்திறன் உத்தரவாதம்"]],
    ["12", " years", " ஆண்டுகள்", ["Product warranty", "பொருள் உத்தரவாதம்"]]
  ];
  const tests = [
    ["100+ points quality checklist", "100+ புள்ளிகள் கொண்ட தர சரிபார்ப்பு பட்டியல்"],
    ["Factory inspection as per ISO sampling", "ISO மாதிரி முறையின்படி தொழிற்சாலை ஆய்வு"],
    ["Incoming raw material inspection", "மூலப்பொருள் வருகை ஆய்வு"],
    ["X-ray (EL image) test of each solar panel", "ஒவ்வொரு சோலார் பேனலுக்கும் X-ray (EL படம்) சோதனை"],
    ["Mechanical load test", "இயந்திர சுமை சோதனை"],
    ["Power and efficiency test", "மின் திறன் மற்றும் செயல்திறன் சோதனை"],
    ["Ultraviolet light exposure test", "புற ஊதா ஒளி வெளிப்பாட்டு சோதனை"]
  ];
  return `<section class="sec modsec" id="modules">
  <div class="wrap">
    <div class="head"><span class="eyebrow">${t(["Solar modules", "சோலார் மாட்யூல்கள்"])}</span><h2>${t(["Jesaron SS-600+ series", "ஜெசரோன் SS-600+ சீரிஸ்"])}</h2>
      <p>${t(["A solar panel designed for homes. TOPCon half-cut G2G bifacial module.", "வீடுகளுக்காக வடிவமைக்கப்பட்ட சோலார் பேனல். TOPCon ஹாஃப்-கட் G2G பைஃபேஷியல் மாட்யூல்."])}</p></div>
    <div class="mod-grid">
      <div class="mod-art rv rv-l"><span class="mod3d" aria-hidden="true"><span class="mod3d-in"><span class="mod3d-f"><svg viewBox="0 0 250 350" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id="frf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4f6fa"/><stop offset=".5" stop-color="#aeb6c6"/><stop offset="1" stop-color="#e9edf4"/></linearGradient>
    <linearGradient id="cef" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#16275a"/><stop offset="1" stop-color="#070d22"/></linearGradient>
    <linearGradient id="glf" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <clipPath id="cpf"><rect x="11" y="11" width="228" height="328"/></clipPath>
  </defs>
  <rect x="1" y="1" width="248" height="348" rx="5" fill="url(#frf)" stroke="#8d97aa" stroke-width="1.2"/>
  <rect x="7" y="7" width="236" height="336" rx="2" fill="#0a1230"/>
  <g fill="url(#cef)"><rect x="11.70" y="11.70" width="36.60" height="25.52" rx="1"/><rect x="49.70" y="11.70" width="36.60" height="25.52" rx="1"/><rect x="87.70" y="11.70" width="36.60" height="25.52" rx="1"/><rect x="125.70" y="11.70" width="36.60" height="25.52" rx="1"/><rect x="163.70" y="11.70" width="36.60" height="25.52" rx="1"/><rect x="201.70" y="11.70" width="36.60" height="25.52" rx="1"/><rect x="11.70" y="38.62" width="36.60" height="25.52" rx="1"/><rect x="49.70" y="38.62" width="36.60" height="25.52" rx="1"/><rect x="87.70" y="38.62" width="36.60" height="25.52" rx="1"/><rect x="125.70" y="38.62" width="36.60" height="25.52" rx="1"/><rect x="163.70" y="38.62" width="36.60" height="25.52" rx="1"/><rect x="201.70" y="38.62" width="36.60" height="25.52" rx="1"/><rect x="11.70" y="65.53" width="36.60" height="25.52" rx="1"/><rect x="49.70" y="65.53" width="36.60" height="25.52" rx="1"/><rect x="87.70" y="65.53" width="36.60" height="25.52" rx="1"/><rect x="125.70" y="65.53" width="36.60" height="25.52" rx="1"/><rect x="163.70" y="65.53" width="36.60" height="25.52" rx="1"/><rect x="201.70" y="65.53" width="36.60" height="25.52" rx="1"/><rect x="11.70" y="92.45" width="36.60" height="25.52" rx="1"/><rect x="49.70" y="92.45" width="36.60" height="25.52" rx="1"/><rect x="87.70" y="92.45" width="36.60" height="25.52" rx="1"/><rect x="125.70" y="92.45" width="36.60" height="25.52" rx="1"/><rect x="163.70" y="92.45" width="36.60" height="25.52" rx="1"/><rect x="201.70" y="92.45" width="36.60" height="25.52" rx="1"/><rect x="11.70" y="119.37" width="36.60" height="25.52" rx="1"/><rect x="49.70" y="119.37" width="36.60" height="25.52" rx="1"/><rect x="87.70" y="119.37" width="36.60" height="25.52" rx="1"/><rect x="125.70" y="119.37" width="36.60" height="25.52" rx="1"/><rect x="163.70" y="119.37" width="36.60" height="25.52" rx="1"/><rect x="201.70" y="119.37" width="36.60" height="25.52" rx="1"/><rect x="11.70" y="146.28" width="36.60" height="25.52" rx="1"/><rect x="49.70" y="146.28" width="36.60" height="25.52" rx="1"/><rect x="87.70" y="146.28" width="36.60" height="25.52" rx="1"/><rect x="125.70" y="146.28" width="36.60" height="25.52" rx="1"/><rect x="163.70" y="146.28" width="36.60" height="25.52" rx="1"/><rect x="201.70" y="146.28" width="36.60" height="25.52" rx="1"/><rect x="11.70" y="178.20" width="36.60" height="25.52" rx="1"/><rect x="49.70" y="178.20" width="36.60" height="25.52" rx="1"/><rect x="87.70" y="178.20" width="36.60" height="25.52" rx="1"/><rect x="125.70" y="178.20" width="36.60" height="25.52" rx="1"/><rect x="163.70" y="178.20" width="36.60" height="25.52" rx="1"/><rect x="201.70" y="178.20" width="36.60" height="25.52" rx="1"/><rect x="11.70" y="205.12" width="36.60" height="25.52" rx="1"/><rect x="49.70" y="205.12" width="36.60" height="25.52" rx="1"/><rect x="87.70" y="205.12" width="36.60" height="25.52" rx="1"/><rect x="125.70" y="205.12" width="36.60" height="25.52" rx="1"/><rect x="163.70" y="205.12" width="36.60" height="25.52" rx="1"/><rect x="201.70" y="205.12" width="36.60" height="25.52" rx="1"/><rect x="11.70" y="232.03" width="36.60" height="25.52" rx="1"/><rect x="49.70" y="232.03" width="36.60" height="25.52" rx="1"/><rect x="87.70" y="232.03" width="36.60" height="25.52" rx="1"/><rect x="125.70" y="232.03" width="36.60" height="25.52" rx="1"/><rect x="163.70" y="232.03" width="36.60" height="25.52" rx="1"/><rect x="201.70" y="232.03" width="36.60" height="25.52" rx="1"/><rect x="11.70" y="258.95" width="36.60" height="25.52" rx="1"/><rect x="49.70" y="258.95" width="36.60" height="25.52" rx="1"/><rect x="87.70" y="258.95" width="36.60" height="25.52" rx="1"/><rect x="125.70" y="258.95" width="36.60" height="25.52" rx="1"/><rect x="163.70" y="258.95" width="36.60" height="25.52" rx="1"/><rect x="201.70" y="258.95" width="36.60" height="25.52" rx="1"/><rect x="11.70" y="285.87" width="36.60" height="25.52" rx="1"/><rect x="49.70" y="285.87" width="36.60" height="25.52" rx="1"/><rect x="87.70" y="285.87" width="36.60" height="25.52" rx="1"/><rect x="125.70" y="285.87" width="36.60" height="25.52" rx="1"/><rect x="163.70" y="285.87" width="36.60" height="25.52" rx="1"/><rect x="201.70" y="285.87" width="36.60" height="25.52" rx="1"/><rect x="11.70" y="312.78" width="36.60" height="25.52" rx="1"/><rect x="49.70" y="312.78" width="36.60" height="25.52" rx="1"/><rect x="87.70" y="312.78" width="36.60" height="25.52" rx="1"/><rect x="125.70" y="312.78" width="36.60" height="25.52" rx="1"/><rect x="163.70" y="312.78" width="36.60" height="25.52" rx="1"/><rect x="201.70" y="312.78" width="36.60" height="25.52" rx="1"/></g>
  <path d="M20.50 12.00v24.92M30.00 12.00v24.92M39.50 12.00v24.92M58.50 12.00v24.92M68.00 12.00v24.92M77.50 12.00v24.92M96.50 12.00v24.92M106.00 12.00v24.92M115.50 12.00v24.92M134.50 12.00v24.92M144.00 12.00v24.92M153.50 12.00v24.92M172.50 12.00v24.92M182.00 12.00v24.92M191.50 12.00v24.92M210.50 12.00v24.92M220.00 12.00v24.92M229.50 12.00v24.92M20.50 38.92v24.92M30.00 38.92v24.92M39.50 38.92v24.92M58.50 38.92v24.92M68.00 38.92v24.92M77.50 38.92v24.92M96.50 38.92v24.92M106.00 38.92v24.92M115.50 38.92v24.92M134.50 38.92v24.92M144.00 38.92v24.92M153.50 38.92v24.92M172.50 38.92v24.92M182.00 38.92v24.92M191.50 38.92v24.92M210.50 38.92v24.92M220.00 38.92v24.92M229.50 38.92v24.92M20.50 65.83v24.92M30.00 65.83v24.92M39.50 65.83v24.92M58.50 65.83v24.92M68.00 65.83v24.92M77.50 65.83v24.92M96.50 65.83v24.92M106.00 65.83v24.92M115.50 65.83v24.92M134.50 65.83v24.92M144.00 65.83v24.92M153.50 65.83v24.92M172.50 65.83v24.92M182.00 65.83v24.92M191.50 65.83v24.92M210.50 65.83v24.92M220.00 65.83v24.92M229.50 65.83v24.92M20.50 92.75v24.92M30.00 92.75v24.92M39.50 92.75v24.92M58.50 92.75v24.92M68.00 92.75v24.92M77.50 92.75v24.92M96.50 92.75v24.92M106.00 92.75v24.92M115.50 92.75v24.92M134.50 92.75v24.92M144.00 92.75v24.92M153.50 92.75v24.92M172.50 92.75v24.92M182.00 92.75v24.92M191.50 92.75v24.92M210.50 92.75v24.92M220.00 92.75v24.92M229.50 92.75v24.92M20.50 119.67v24.92M30.00 119.67v24.92M39.50 119.67v24.92M58.50 119.67v24.92M68.00 119.67v24.92M77.50 119.67v24.92M96.50 119.67v24.92M106.00 119.67v24.92M115.50 119.67v24.92M134.50 119.67v24.92M144.00 119.67v24.92M153.50 119.67v24.92M172.50 119.67v24.92M182.00 119.67v24.92M191.50 119.67v24.92M210.50 119.67v24.92M220.00 119.67v24.92M229.50 119.67v24.92M20.50 146.58v24.92M30.00 146.58v24.92M39.50 146.58v24.92M58.50 146.58v24.92M68.00 146.58v24.92M77.50 146.58v24.92M96.50 146.58v24.92M106.00 146.58v24.92M115.50 146.58v24.92M134.50 146.58v24.92M144.00 146.58v24.92M153.50 146.58v24.92M172.50 146.58v24.92M182.00 146.58v24.92M191.50 146.58v24.92M210.50 146.58v24.92M220.00 146.58v24.92M229.50 146.58v24.92M20.50 178.50v24.92M30.00 178.50v24.92M39.50 178.50v24.92M58.50 178.50v24.92M68.00 178.50v24.92M77.50 178.50v24.92M96.50 178.50v24.92M106.00 178.50v24.92M115.50 178.50v24.92M134.50 178.50v24.92M144.00 178.50v24.92M153.50 178.50v24.92M172.50 178.50v24.92M182.00 178.50v24.92M191.50 178.50v24.92M210.50 178.50v24.92M220.00 178.50v24.92M229.50 178.50v24.92M20.50 205.42v24.92M30.00 205.42v24.92M39.50 205.42v24.92M58.50 205.42v24.92M68.00 205.42v24.92M77.50 205.42v24.92M96.50 205.42v24.92M106.00 205.42v24.92M115.50 205.42v24.92M134.50 205.42v24.92M144.00 205.42v24.92M153.50 205.42v24.92M172.50 205.42v24.92M182.00 205.42v24.92M191.50 205.42v24.92M210.50 205.42v24.92M220.00 205.42v24.92M229.50 205.42v24.92M20.50 232.33v24.92M30.00 232.33v24.92M39.50 232.33v24.92M58.50 232.33v24.92M68.00 232.33v24.92M77.50 232.33v24.92M96.50 232.33v24.92M106.00 232.33v24.92M115.50 232.33v24.92M134.50 232.33v24.92M144.00 232.33v24.92M153.50 232.33v24.92M172.50 232.33v24.92M182.00 232.33v24.92M191.50 232.33v24.92M210.50 232.33v24.92M220.00 232.33v24.92M229.50 232.33v24.92M20.50 259.25v24.92M30.00 259.25v24.92M39.50 259.25v24.92M58.50 259.25v24.92M68.00 259.25v24.92M77.50 259.25v24.92M96.50 259.25v24.92M106.00 259.25v24.92M115.50 259.25v24.92M134.50 259.25v24.92M144.00 259.25v24.92M153.50 259.25v24.92M172.50 259.25v24.92M182.00 259.25v24.92M191.50 259.25v24.92M210.50 259.25v24.92M220.00 259.25v24.92M229.50 259.25v24.92M20.50 286.17v24.92M30.00 286.17v24.92M39.50 286.17v24.92M58.50 286.17v24.92M68.00 286.17v24.92M77.50 286.17v24.92M96.50 286.17v24.92M106.00 286.17v24.92M115.50 286.17v24.92M134.50 286.17v24.92M144.00 286.17v24.92M153.50 286.17v24.92M172.50 286.17v24.92M182.00 286.17v24.92M191.50 286.17v24.92M210.50 286.17v24.92M220.00 286.17v24.92M229.50 286.17v24.92M20.50 313.08v24.92M30.00 313.08v24.92M39.50 313.08v24.92M58.50 313.08v24.92M68.00 313.08v24.92M77.50 313.08v24.92M96.50 313.08v24.92M106.00 313.08v24.92M115.50 313.08v24.92M134.50 313.08v24.92M144.00 313.08v24.92M153.50 313.08v24.92M172.50 313.08v24.92M182.00 313.08v24.92M191.50 313.08v24.92M210.50 313.08v24.92M220.00 313.08v24.92M229.50 313.08v24.92" stroke="rgba(170,190,235,.3)" stroke-width=".45" fill="none"/>
  
  <g clip-path="url(#cpf)"><rect class="mod3d-glare" x="-90" y="-20" width="70" height="390" fill="url(#glf)" transform="skewX(-18)"/></g>
</svg></span><span class="mod3d-b"><svg viewBox="0 0 250 350" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id="frb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4f6fa"/><stop offset=".5" stop-color="#aeb6c6"/><stop offset="1" stop-color="#e9edf4"/></linearGradient>
    <linearGradient id="ceb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#53638e"/><stop offset="1" stop-color="#2e3d66"/></linearGradient>
    <linearGradient id="glb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <clipPath id="cpb"><rect x="11" y="11" width="228" height="328"/></clipPath>
  </defs>
  <rect x="1" y="1" width="248" height="348" rx="5" fill="url(#frb)" stroke="#8d97aa" stroke-width="1.2"/>
  <rect x="7" y="7" width="236" height="336" rx="2" fill="#cfd6e6"/>
  <g fill="url(#ceb)"><rect x="11.70" y="11.70" width="36.60" height="25.52" rx="1"/><rect x="49.70" y="11.70" width="36.60" height="25.52" rx="1"/><rect x="87.70" y="11.70" width="36.60" height="25.52" rx="1"/><rect x="125.70" y="11.70" width="36.60" height="25.52" rx="1"/><rect x="163.70" y="11.70" width="36.60" height="25.52" rx="1"/><rect x="201.70" y="11.70" width="36.60" height="25.52" rx="1"/><rect x="11.70" y="38.62" width="36.60" height="25.52" rx="1"/><rect x="49.70" y="38.62" width="36.60" height="25.52" rx="1"/><rect x="87.70" y="38.62" width="36.60" height="25.52" rx="1"/><rect x="125.70" y="38.62" width="36.60" height="25.52" rx="1"/><rect x="163.70" y="38.62" width="36.60" height="25.52" rx="1"/><rect x="201.70" y="38.62" width="36.60" height="25.52" rx="1"/><rect x="11.70" y="65.53" width="36.60" height="25.52" rx="1"/><rect x="49.70" y="65.53" width="36.60" height="25.52" rx="1"/><rect x="87.70" y="65.53" width="36.60" height="25.52" rx="1"/><rect x="125.70" y="65.53" width="36.60" height="25.52" rx="1"/><rect x="163.70" y="65.53" width="36.60" height="25.52" rx="1"/><rect x="201.70" y="65.53" width="36.60" height="25.52" rx="1"/><rect x="11.70" y="92.45" width="36.60" height="25.52" rx="1"/><rect x="49.70" y="92.45" width="36.60" height="25.52" rx="1"/><rect x="87.70" y="92.45" width="36.60" height="25.52" rx="1"/><rect x="125.70" y="92.45" width="36.60" height="25.52" rx="1"/><rect x="163.70" y="92.45" width="36.60" height="25.52" rx="1"/><rect x="201.70" y="92.45" width="36.60" height="25.52" rx="1"/><rect x="11.70" y="119.37" width="36.60" height="25.52" rx="1"/><rect x="49.70" y="119.37" width="36.60" height="25.52" rx="1"/><rect x="87.70" y="119.37" width="36.60" height="25.52" rx="1"/><rect x="125.70" y="119.37" width="36.60" height="25.52" rx="1"/><rect x="163.70" y="119.37" width="36.60" height="25.52" rx="1"/><rect x="201.70" y="119.37" width="36.60" height="25.52" rx="1"/><rect x="11.70" y="146.28" width="36.60" height="25.52" rx="1"/><rect x="49.70" y="146.28" width="36.60" height="25.52" rx="1"/><rect x="87.70" y="146.28" width="36.60" height="25.52" rx="1"/><rect x="125.70" y="146.28" width="36.60" height="25.52" rx="1"/><rect x="163.70" y="146.28" width="36.60" height="25.52" rx="1"/><rect x="201.70" y="146.28" width="36.60" height="25.52" rx="1"/><rect x="11.70" y="178.20" width="36.60" height="25.52" rx="1"/><rect x="49.70" y="178.20" width="36.60" height="25.52" rx="1"/><rect x="87.70" y="178.20" width="36.60" height="25.52" rx="1"/><rect x="125.70" y="178.20" width="36.60" height="25.52" rx="1"/><rect x="163.70" y="178.20" width="36.60" height="25.52" rx="1"/><rect x="201.70" y="178.20" width="36.60" height="25.52" rx="1"/><rect x="11.70" y="205.12" width="36.60" height="25.52" rx="1"/><rect x="49.70" y="205.12" width="36.60" height="25.52" rx="1"/><rect x="87.70" y="205.12" width="36.60" height="25.52" rx="1"/><rect x="125.70" y="205.12" width="36.60" height="25.52" rx="1"/><rect x="163.70" y="205.12" width="36.60" height="25.52" rx="1"/><rect x="201.70" y="205.12" width="36.60" height="25.52" rx="1"/><rect x="11.70" y="232.03" width="36.60" height="25.52" rx="1"/><rect x="49.70" y="232.03" width="36.60" height="25.52" rx="1"/><rect x="87.70" y="232.03" width="36.60" height="25.52" rx="1"/><rect x="125.70" y="232.03" width="36.60" height="25.52" rx="1"/><rect x="163.70" y="232.03" width="36.60" height="25.52" rx="1"/><rect x="201.70" y="232.03" width="36.60" height="25.52" rx="1"/><rect x="11.70" y="258.95" width="36.60" height="25.52" rx="1"/><rect x="49.70" y="258.95" width="36.60" height="25.52" rx="1"/><rect x="87.70" y="258.95" width="36.60" height="25.52" rx="1"/><rect x="125.70" y="258.95" width="36.60" height="25.52" rx="1"/><rect x="163.70" y="258.95" width="36.60" height="25.52" rx="1"/><rect x="201.70" y="258.95" width="36.60" height="25.52" rx="1"/><rect x="11.70" y="285.87" width="36.60" height="25.52" rx="1"/><rect x="49.70" y="285.87" width="36.60" height="25.52" rx="1"/><rect x="87.70" y="285.87" width="36.60" height="25.52" rx="1"/><rect x="125.70" y="285.87" width="36.60" height="25.52" rx="1"/><rect x="163.70" y="285.87" width="36.60" height="25.52" rx="1"/><rect x="201.70" y="285.87" width="36.60" height="25.52" rx="1"/><rect x="11.70" y="312.78" width="36.60" height="25.52" rx="1"/><rect x="49.70" y="312.78" width="36.60" height="25.52" rx="1"/><rect x="87.70" y="312.78" width="36.60" height="25.52" rx="1"/><rect x="125.70" y="312.78" width="36.60" height="25.52" rx="1"/><rect x="163.70" y="312.78" width="36.60" height="25.52" rx="1"/><rect x="201.70" y="312.78" width="36.60" height="25.52" rx="1"/></g>
  <path d="M20.50 12.00v24.92M30.00 12.00v24.92M39.50 12.00v24.92M58.50 12.00v24.92M68.00 12.00v24.92M77.50 12.00v24.92M96.50 12.00v24.92M106.00 12.00v24.92M115.50 12.00v24.92M134.50 12.00v24.92M144.00 12.00v24.92M153.50 12.00v24.92M172.50 12.00v24.92M182.00 12.00v24.92M191.50 12.00v24.92M210.50 12.00v24.92M220.00 12.00v24.92M229.50 12.00v24.92M20.50 38.92v24.92M30.00 38.92v24.92M39.50 38.92v24.92M58.50 38.92v24.92M68.00 38.92v24.92M77.50 38.92v24.92M96.50 38.92v24.92M106.00 38.92v24.92M115.50 38.92v24.92M134.50 38.92v24.92M144.00 38.92v24.92M153.50 38.92v24.92M172.50 38.92v24.92M182.00 38.92v24.92M191.50 38.92v24.92M210.50 38.92v24.92M220.00 38.92v24.92M229.50 38.92v24.92M20.50 65.83v24.92M30.00 65.83v24.92M39.50 65.83v24.92M58.50 65.83v24.92M68.00 65.83v24.92M77.50 65.83v24.92M96.50 65.83v24.92M106.00 65.83v24.92M115.50 65.83v24.92M134.50 65.83v24.92M144.00 65.83v24.92M153.50 65.83v24.92M172.50 65.83v24.92M182.00 65.83v24.92M191.50 65.83v24.92M210.50 65.83v24.92M220.00 65.83v24.92M229.50 65.83v24.92M20.50 92.75v24.92M30.00 92.75v24.92M39.50 92.75v24.92M58.50 92.75v24.92M68.00 92.75v24.92M77.50 92.75v24.92M96.50 92.75v24.92M106.00 92.75v24.92M115.50 92.75v24.92M134.50 92.75v24.92M144.00 92.75v24.92M153.50 92.75v24.92M172.50 92.75v24.92M182.00 92.75v24.92M191.50 92.75v24.92M210.50 92.75v24.92M220.00 92.75v24.92M229.50 92.75v24.92M20.50 119.67v24.92M30.00 119.67v24.92M39.50 119.67v24.92M58.50 119.67v24.92M68.00 119.67v24.92M77.50 119.67v24.92M96.50 119.67v24.92M106.00 119.67v24.92M115.50 119.67v24.92M134.50 119.67v24.92M144.00 119.67v24.92M153.50 119.67v24.92M172.50 119.67v24.92M182.00 119.67v24.92M191.50 119.67v24.92M210.50 119.67v24.92M220.00 119.67v24.92M229.50 119.67v24.92M20.50 146.58v24.92M30.00 146.58v24.92M39.50 146.58v24.92M58.50 146.58v24.92M68.00 146.58v24.92M77.50 146.58v24.92M96.50 146.58v24.92M106.00 146.58v24.92M115.50 146.58v24.92M134.50 146.58v24.92M144.00 146.58v24.92M153.50 146.58v24.92M172.50 146.58v24.92M182.00 146.58v24.92M191.50 146.58v24.92M210.50 146.58v24.92M220.00 146.58v24.92M229.50 146.58v24.92M20.50 178.50v24.92M30.00 178.50v24.92M39.50 178.50v24.92M58.50 178.50v24.92M68.00 178.50v24.92M77.50 178.50v24.92M96.50 178.50v24.92M106.00 178.50v24.92M115.50 178.50v24.92M134.50 178.50v24.92M144.00 178.50v24.92M153.50 178.50v24.92M172.50 178.50v24.92M182.00 178.50v24.92M191.50 178.50v24.92M210.50 178.50v24.92M220.00 178.50v24.92M229.50 178.50v24.92M20.50 205.42v24.92M30.00 205.42v24.92M39.50 205.42v24.92M58.50 205.42v24.92M68.00 205.42v24.92M77.50 205.42v24.92M96.50 205.42v24.92M106.00 205.42v24.92M115.50 205.42v24.92M134.50 205.42v24.92M144.00 205.42v24.92M153.50 205.42v24.92M172.50 205.42v24.92M182.00 205.42v24.92M191.50 205.42v24.92M210.50 205.42v24.92M220.00 205.42v24.92M229.50 205.42v24.92M20.50 232.33v24.92M30.00 232.33v24.92M39.50 232.33v24.92M58.50 232.33v24.92M68.00 232.33v24.92M77.50 232.33v24.92M96.50 232.33v24.92M106.00 232.33v24.92M115.50 232.33v24.92M134.50 232.33v24.92M144.00 232.33v24.92M153.50 232.33v24.92M172.50 232.33v24.92M182.00 232.33v24.92M191.50 232.33v24.92M210.50 232.33v24.92M220.00 232.33v24.92M229.50 232.33v24.92M20.50 259.25v24.92M30.00 259.25v24.92M39.50 259.25v24.92M58.50 259.25v24.92M68.00 259.25v24.92M77.50 259.25v24.92M96.50 259.25v24.92M106.00 259.25v24.92M115.50 259.25v24.92M134.50 259.25v24.92M144.00 259.25v24.92M153.50 259.25v24.92M172.50 259.25v24.92M182.00 259.25v24.92M191.50 259.25v24.92M210.50 259.25v24.92M220.00 259.25v24.92M229.50 259.25v24.92M20.50 286.17v24.92M30.00 286.17v24.92M39.50 286.17v24.92M58.50 286.17v24.92M68.00 286.17v24.92M77.50 286.17v24.92M96.50 286.17v24.92M106.00 286.17v24.92M115.50 286.17v24.92M134.50 286.17v24.92M144.00 286.17v24.92M153.50 286.17v24.92M172.50 286.17v24.92M182.00 286.17v24.92M191.50 286.17v24.92M210.50 286.17v24.92M220.00 286.17v24.92M229.50 286.17v24.92M20.50 313.08v24.92M30.00 313.08v24.92M39.50 313.08v24.92M58.50 313.08v24.92M68.00 313.08v24.92M77.50 313.08v24.92M96.50 313.08v24.92M106.00 313.08v24.92M115.50 313.08v24.92M134.50 313.08v24.92M144.00 313.08v24.92M153.50 313.08v24.92M172.50 313.08v24.92M182.00 313.08v24.92M191.50 313.08v24.92M210.50 313.08v24.92M220.00 313.08v24.92M229.50 313.08v24.92" stroke="rgba(255,255,255,.35)" stroke-width=".45" fill="none"/>
  <rect x="49" y="166" width="22" height="13" rx="2" fill="#1a1f2b" stroke="#3a4560" stroke-width=".8"/><path d="M55 179c-2 14 -8 18 -14 22M65 179c2 14 8 18 14 22" stroke="#11151e" stroke-width="1.6" fill="none"/><rect x="114" y="166" width="22" height="13" rx="2" fill="#1a1f2b" stroke="#3a4560" stroke-width=".8"/><path d="M120 179c-2 14 -8 18 -14 22M130 179c2 14 8 18 14 22" stroke="#11151e" stroke-width="1.6" fill="none"/><rect x="179" y="166" width="22" height="13" rx="2" fill="#1a1f2b" stroke="#3a4560" stroke-width=".8"/><path d="M185 179c-2 14 -8 18 -14 22M195 179c2 14 8 18 14 22" stroke="#11151e" stroke-width="1.6" fill="none"/>
  <g clip-path="url(#cpb)"><rect class="mod3d-glare" x="-90" y="-20" width="70" height="390" fill="url(#glb)" transform="skewX(-18)"/></g>
</svg></span></span></span><span class="mod-badge">${t(["TOPCon Half-Cut G2G Bifacial", "TOPCon ஹாஃப்-கட் G2G பைஃபேஷியல்"])}</span><span class="mod-cap"><b class="cf">${t(["Front side: generates power", "முன்புறம்: மின்சாரம் உற்பத்தி"])}</b><b class="cb">${t(["Rear side: also collects reflected light", "பின்புறம்: பிரதிபலிக்கும் ஒளியையும் சேகரிக்கும்"])}</b></span></div>
      <div class="mod-stats">
        ${stats.map(([n, s, sta, l], i) => `<div class="mod-stat rv" style="--i:${i}"><b data-count="${n}" data-suffix="${s}" data-suffix-ta="${sta}">0</b><span>${t(l)}</span></div>`).join("\n        ")}
        <div class="mod-stat rv" style="--i:2"><b>&gt; 22%</b><span>${t(["Module efficiency", "மாட்யூல் செயல்திறன்"])}</span></div>
        <div class="mod-stat rv" style="--i:3"><b>${t(["Up to 4.99 W", "4.99 W வரை"])}</b><span>${t(["Power tolerance", "மின் அளவு சகிப்பு"])}</span></div>
      </div>
    </div>
    <div class="mod-tests rv">
      <h3>${t(["Quality testing standards", "தர சோதனை தரநிலைகள்"])}</h3>
      <ul class="ticks dark">
        ${tests.map(x => `<li>${t(x)}</li>`).join("\n        ")}
      </ul>
    </div>
  </div>
</section>
`;
};


/* INVERTER_SECTION: solar inverters block on the products page */
const INVERTER_SECTION = (img = "images/solar-inverter-photo.webp", alt = "Wall-mounted solar inverter with display, isolator switch and energy meter", w = 900, h = 600) => {
  const items = [
    [["On-grid inverters", "ஆன்-கிரிட் இன்வெர்ட்டர்கள்"], ["Run your home from solar in the daytime and send extra units to the grid through net metering.", "பகலில் வீட்டை சோலாரில் இயக்கி, மீதமுள்ள யூனிட்களை நெட் மீட்டரிங் மூலம் கிரிட்டுக்கு அனுப்புகிறது."]],
    [["Hybrid inverters", "ஹைப்ரிட் இன்வெர்ட்டர்கள்"], ["Work with a battery so important loads keep running when the grid goes off.", "பேட்டரியுடன் இணைந்து, மின்தடை நேரத்திலும் முக்கிய சாதனங்களை இயக்கும்."]],
    [["Off-grid inverters", "ஆஃப்-கிரிட் இன்வெர்ட்டர்கள்"], ["Stand-alone systems with batteries for farms and places without a reliable grid.", "நம்பகமான மின் இணைப்பு இல்லாத பண்ணைகள் மற்றும் இடங்களுக்கான பேட்டரியுடன் கூடிய தனிச் சிஸ்டம்."]],
    [["Monitoring", "கண்காணிப்பு"], ["Check your daily and monthly generation from your phone. App features depend on the inverter brand.", "தினசரி மற்றும் மாத உற்பத்தியை உங்கள் போனில் பார்க்கலாம். ஆப் வசதிகள் இன்வெர்ட்டர் பிராண்டைப் பொறுத்தது."]]
  ];
  return `<section class="sec invsec" id="inverters">
  <div class="wrap inv-grid">
    <div class="inv-art rv rv-l"><span class="inv-3d"><img src="${img}" alt="${alt}" width="${w}" height="${h}" loading="lazy"><i class="inv-glare"></i><span class="inv-badge"><b></b>${t(["Live monitoring on your phone", "உங்கள் போனில் நேரடி கண்காணிப்பு"])}</span></span></div>
    <div class="inv-copy">
      <span class="eyebrow">${t(["Solar inverters", "சோலார் இன்வெர்ட்டர்கள்"])}</span>
      <h2>${t(["The brain of your solar system", "உங்கள் சோலார் சிஸ்டத்தின் மூளை"])}</h2>
      <p class="muted">${t(["The inverter turns panel power into the power your home uses and shows what you generate. We list the exact brand, model and warranty in your quotation.", "இன்வெர்ட்டர் பேனல் மின்சாரத்தை வீட்டுக்குத் தேவையான மின்சாரமாக மாற்றி, உற்பத்தியைக் காட்டுகிறது. சரியான பிராண்ட், மாடல், உத்தரவாதத்தை உங்கள் விலைப்பட்டியலில் குறிப்பிடுகிறோம்."])}</p>
      <div class="inv-list">
        ${items.map(([h, d], i) => `<div class="inv-item rv" style="--i:${i}"><h3>${t(h)}</h3><p>${t(d)}</p></div>`).join("\n        ")}
      </div>
    </div>
  </div>
</section>
`;
};


/* GROUND_SECTION: ground-mounted solar block on the commercial page */
const GROUND_SECTION = () => {
  const items = [
    [["Made for open land", "திறந்த நிலத்துக்கு ஏற்றது"], ["Factories, institutions, farms and warehouses with spare land can host a large solar plant without using the roof.", "கூடுதல் நிலம் உள்ள தொழிற்சாலை, நிறுவனம், பண்ணை, கிடங்குகள் மேற்கூரையைப் பயன்படுத்தாமல் பெரிய சோலார் அமைக்கலாம்."]],
    [["Best angle and direction", "சிறந்த சாய்வும் திசையும்"], ["Panels are set at the tilt and direction that gives the best yearly output for your location.", "உங்கள் இடத்துக்கு ஆண்டு முழுவதும் அதிக உற்பத்தி தரும் சாய்விலும் திசையிலும் பேனல்கள் அமைக்கப்படும்."]],
    [["Easy to clean and service", "சுத்தம் செய்யவும் பராமரிக்கவும் எளிது"], ["Rows with walking space make cleaning and maintenance simple and safe.", "நடக்க இடமுள்ள வரிசைகள் சுத்தம் மற்றும் பராமரிப்பை எளிதாகவும் பாதுகாப்பாகவும் ஆக்குகின்றன."]],
    [["Grows with your load", "உங்கள் தேவையுடன் வளரும்"], ["Start with the capacity you need today and add more rows later as your power use grows.", "இன்றைய தேவைக்கு ஏற்ற அளவில் தொடங்கி, மின் பயன்பாடு உயரும்போது வரிசைகளை சேர்க்கலாம்."]]
  ];
  return `<section class="sec alt gmsec" id="ground-mount">
  <div class="wrap gm-grid">
    <div class="gm-art rv rv-l"><img src="images/ground-mount-solar.webp" alt="Ground-mounted solar plant on open land (illustrative image)" width="1100" height="688" loading="lazy"></div>
    <div class="gm-copy">
      <span class="eyebrow">${t(["Ground-mounted solar", "தரையில் அமைக்கும் சோலார்"])}</span>
      <h2>${t(["Open land? Go ground-mounted", "திறந்த நிலம் உள்ளதா? தரையில் அமைக்கலாம்"])}</h2>
      <p class="muted">${t(["When roof space is limited or the roof is not suitable, panels can stand on a mounting structure on open land. We design the layout, structure and electrical system around your site and your load.", "மேற்கூரை இடம் குறைவாக இருந்தாலோ பொருத்தமில்லாவிட்டாலோ, திறந்த நிலத்தில் மவுண்டிங் ஸ்டாண்டில் பேனல்களை அமைக்கலாம். உங்கள் இடம் மற்றும் மின் தேவைக்கு ஏற்ப அமைப்பு, ஸ்டாண்ட், மின் சிஸ்டத்தை வடிவமைக்கிறோம்."])}</p>
      <div class="gm-list">
        ${items.map(([h, d], i) => `<div class="gm-item rv" style="--i:${i}"><h3>${t(h)}</h3><p>${t(d)}</p></div>`).join("\n        ")}
      </div>
      <p class="cp-note">${t(["Suitability depends on land, shading and grid connection. We confirm this during the site visit.", "பொருத்தம் நிலம், நிழல், மின் இணைப்பைப் பொறுத்தது. தள ஆய்வில் இதை உறுதி செய்வோம்."])}</p>
      <p><a class="btn" href="/contact">${t(["Ask about ground-mounted solar", "தரை சோலார் பற்றி கேளுங்கள்"])}</a></p>
    </div>
  </div>
</section>
`;
};

/* SPEC_SECTION: mounting-structure specifications (from the Jesaron technical sheet) */
const SPEC_SECTION = () => {
  const rows = [
    [["Wind speed resistance", "காற்றின் வேக எதிர்ப்பு"], ["Rated and certified up to 190 km/h. Suited to cyclone-prone zones and high-altitude rooftop installations.", "190 கிமீ/மணி வரை தரம் மதிப்பிடப்பட்டு சான்றளிக்கப்பட்டது. புயல் பாதிப்பு பகுதிகள் மற்றும் உயரமான மாடி நிறுவல்களுக்கு ஏற்றது."]],
    [["Corrosion protection", "துரு பாதுகாப்பு"], ["Hot-dip galvanized (HDG) with a minimum coating thickness of 80 microns, giving an anti-corrosion lifespan of 10+ years.", "குறைந்தது 80 மைக்ரான் தடிமன் கொண்ட ஹாட்-டிப் கால்வனைஸ் (HDG) பூச்சு, 10+ ஆண்டுகள் துரு எதிர்ப்பு ஆயுள்."]],
    [["Welding quality assurance", "வெல்டிங் தர உறுதி"], ["100% of welds are verified by certified welding inspectors for structural integrity.", "அனைத்து வெல்டிங்குகளும் சான்றளிக்கப்பட்ட வெல்டிங் ஆய்வாளர்களால் சரிபார்க்கப்படுகின்றன."]],
    [["Compliance and certification", "இணக்கம் மற்றும் சான்றிதழ்"], ["Validated, tested and certified by licensed Chartered Engineers.", "உரிமம் பெற்ற சார்ட்டர்டு இன்ஜினியர்களால் சரிபார்க்கப்பட்டு, சோதிக்கப்பட்டு, சான்றளிக்கப்பட்டது."]]
  ];
  const cards = [
    ["190", " km/h", " கிமீ/மணி", ["Wind rated", "காற்று தாங்கும் திறன்"], ["Engineered for severe storms, strong gusts and cyclonic conditions.", "கடும் புயல், வலுவான காற்று, புயல் சூழ்நிலைகளுக்காக வடிவமைக்கப்பட்டது."]],
    ["80", " micron", " மைக்ரான்", ["HDG coating", "HDG பூச்சு"], ["Hot-dip galvanization for 10+ years of rust protection in humid conditions.", "ஈரப்பத சூழலில் 10+ ஆண்டுகள் துரு பாதுகாப்புக்கான ஹாட்-டிப் கால்வனைசேஷன்."]],
    ["100", "%", "%", ["Weld inspection", "வெல்டிங் ஆய்வு"], ["Every structural weld is inspected by certified welding professionals.", "ஒவ்வொரு கட்டமைப்பு வெல்டிங்கும் சான்றளிக்கப்பட்ட நிபுணர்களால் ஆய்வு செய்யப்படுகிறது."]],
    ["10", "+ yrs", "+ ஆண்டுகள்", ["Anti-corrosion life", "துரு எதிர்ப்பு ஆயுள்"], ["Backed by Chartered Engineer sign-off and structural R&D.", "சார்ட்டர்டு இன்ஜினியர் ஒப்புதல் மற்றும் கட்டமைப்பு ஆராய்ச்சியின் ஆதரவுடன்."]]
  ];
  return `<section class="sec spec" id="mms">
  <div class="wrap">
    <div class="head"><span class="eyebrow">${t(["Mounting structures", "மவுண்டிங் ஸ்டாண்ட்கள்"])}</span><h2>${t(["High-performance solar mounting structures", "உயர் செயல்திறன் சோலார் மவுண்டிங் ஸ்டாண்ட்கள்"])}</h2>
      <p>${t(["Designed through R&D with structural engineers, certified by Chartered Engineers and built for harsh coastal and high-wind sites.", "கட்டமைப்பு பொறியாளர்களுடன் இணைந்த ஆராய்ச்சியில் வடிவமைக்கப்பட்டு, சார்ட்டர்டு இன்ஜினியர்களால் சான்றளிக்கப்பட்டு, கடுமையான கடலோர மற்றும் அதிக காற்று பகுதிகளுக்காக உருவாக்கப்பட்டது."])}</p></div>
    <div class="spec-stage">
      <div class="ss-col">${cards.slice(0, 2).map(([n, s, sta, h, d], i) => `<div class="spec-card rv" style="--i:${i}"><b data-count="${n}" data-suffix="${s}" data-suffix-ta="${sta}">0</b><h3>${t(h)}</h3><p>${t(d)}</p></div>`).join("")}</div>
      <div class="ss-mid rv rv-z">${require("./tour-data.js").viewer(t)}</div>
      <div class="ss-col">${cards.slice(2, 4).map(([n, s, sta, h, d], i) => `<div class="spec-card rv" style="--i:${i}"><b data-count="${n}" data-suffix="${s}" data-suffix-ta="${sta}">0</b><h3>${t(h)}</h3><p>${t(d)}</p></div>`).join("")}</div>
    </div>
    <div class="spec-table rv">
      <div class="r h"><span>${t(["Parameter", "அளவுரு"])}</span><span>${t(["Specification standard", "விவரக்குறிப்பு தரம்"])}</span></div>
      ${rows.map(([k, v]) => `<div class="r"><span>${t(k)}</span><span>${t(v)}</span></div>`).join("\n      ")}
    </div>
    <p class="cp-note">${t(["Wind warranty: we provide a wind warranty on our mounting structures, backed by weld verification and Chartered Engineer certification.", "காற்று உத்தரவாதம்: எங்கள் மவுண்டிங் ஸ்டாண்ட்களுக்கு வெல்டிங் சரிபார்ப்பு மற்றும் சார்ட்டர்டு இன்ஜினியர் சான்றிதழ் ஆதரவுடன் காற்று உத்தரவாதம் வழங்குகிறோம்."])}</p>
  </div>
</section>
`;
};
const byslug = Object.fromEntries(PAGES.map(p => [p.slug, p]));

/* ---------------- icons ---------------- */
const ICON = [
  '<rect x="3" y="5" width="18" height="12" rx="1.5"/><path d="M9 5v12M15 5v12M3 11h18M8 21h8M12 17v4"/>',
  '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 15l3-6 2 4 3-5"/>',
  '<path d="M3 20h18M6 20V10l6-5 6 5v10M9 20v-6h6v6"/>',
  '<circle cx="12" cy="12" r="8"/><path d="M12 12l4-3M8 16h8"/>',
  '<path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/>'
];
const icon = i => `<div class="ico"><svg viewBox="0 0 24 24">${ICON[i % 5]}</svg></div>`;

/* ---------------- shared chunks taken from the homepage ---------------- */
let idx = fs.readFileSync("index.html", "utf8");
const grab = (a, b) => { const i = idx.indexOf(a); const j = idx.indexOf(b, i) + b.length; return idx.slice(i, j); };

/* ---------------- patch the homepage once ---------------- */
function patchHome() {
  const rep = (from, to) => { if (!idx.includes(from)) { console.warn("home: text not found:", from.slice(0, 50)); return; } idx = idx.replace(from, () => to); };
  const SEO_TITLE = "Solar Panel Installation in Tamil Nadu | Jesaron Energy";
  const SEO_DESC = "Jesaron Energy designs and installs rooftop solar for homes, businesses, industries and farms in Tamil Nadu. Free site visit, written quote, subsidy support.";
  idx = idx.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${SEO_TITLE}</title>`);
  idx = idx.replace(/<meta name="description" content="[^"]*">/, () => `<meta name="description" content="${SEO_DESC}">`);
  idx = idx.replace(/<meta property="og:title" content="[^"]*">/, () => `<meta property="og:title" content="${SEO_TITLE}">`);
  idx = idx.replace(/<meta property="og:description" content="[^"]*">/, () => `<meta property="og:description" content="${SEO_DESC}">`);
  if (!/<html[^>]*data-title-ta/.test(idx)) idx = idx.replace('<html lang="en">', '<html lang="en" data-title-ta="தமிழ்நாட்டில் சோலார் பேனல் நிறுவல் | ஜெசரோன் எனர்ஜி">');
  if (!idx.includes('rel="canonical"')) idx = idx.replace("<link rel=\"icon\"", () => `<link rel="canonical" href="${BASE}/">\n<link rel="icon"`);

  // hero + about wording now covers every segment
  rep("Jesaron Energy plans, supplies and installs rooftop solar for homes. We visit your house, size the system for your real usage, and give you a clear written quotation.",
      "Jesaron Energy designs, supplies and installs solar for homes, businesses, industries and farms. We visit your site, size the system for your real usage, and give you a clear written quotation.");
  rep("Jesaron Energy helps homeowners switch to rooftop solar. We start with your EB bill and your roof, not with a sales pitch.",
      "Jesaron Energy designs and installs solar for homes, businesses, industries and farms. We start with your bill and your site, not with a sales pitch.");
  rep("Every home gets a site visit, a system sized for its real usage, and a written quotation that lists every item. After installation we stay in touch for service and questions.",
      "Every project gets a site visit, a system sized for its real usage, and a written quotation that lists every item. After installation we stay in touch for service and questions.");
  idx = idx.replace(/<figure class="about-photo">[\s\S]*?<\/figure>/, () => `<figure class="about-photo"><a class="ap-link" href="/about" aria-label="Read more about Jesaron Energy">
      <img src="images/structure-family.webp" alt="Elevated rooftop solar structure with a family sit-out underneath (illustration)" width="1083" height="812" loading="lazy" style="object-position:50% 60%">
      <figcaption>Elevated terrace solar structure (illustration)</figcaption>
      <span class="ap-go">Read our story <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></a>
    </figure>`);
  idx = idx.split('<a class="btn" href="#contact">Talk to us</a>\n    </div>\n    <figure class="about-photo">').join('<a class="btn" href="#contact">Talk to us</a> <a class="btn-line ap-more" href="/about">More about us <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>\n    </div>\n    <figure class="about-photo">');

  // menu
  idx = idx.replace(/<nav class="links" id="links">[\s\S]*?<\/nav>/, () => `<nav class="links" id="links">
      <a href="#top">Home</a>
      <a href="#about">About</a>
      <div class="dd"><a href="#solutions" class="dd-t" aria-haspopup="true">Services</a><div class="dd-m" role="menu"><a href="/residential-solar" role="menuitem">Residential Solar</a><a href="/commercial-solar" role="menuitem">Commercial Solar</a><a href="/industrial-solar" role="menuitem">Industrial Solar</a><a href="/agricultural-solar" role="menuitem">Agricultural Solar</a><a href="/solar-consultation" role="menuitem">Solar Consultation</a><a href="/battery-energy-storage" role="menuitem">Battery Energy Storage</a><a href="/solar-sizes" role="menuitem">Solar Sizes</a><a href="/solutions" class="dd-all" role="menuitem">All services</a></div></div>
      <div class="dd"><a href="#products" class="dd-t" aria-haspopup="true">Products</a><div class="dd-m" role="menu"><a href="/solar-modules" role="menuitem">Solar Modules</a><a href="/solar-inverters" role="menuitem">Solar Inverters</a><a href="/mounting-structures" role="menuitem">Mounting Structures</a><a href="/battery-energy-storage" role="menuitem">Batteries &amp; Storage</a><a href="/solar-accessories" role="menuitem">Solar Accessories</a><a href="/solar-products" class="dd-all" role="menuitem">All products</a></div></div>
      <a href="#calc">Solar Calculator</a>
      <a href="/guarantee-solar">Guarantee Solar</a>
      <a href="#subsidy">Subsidy</a>
      <a href="#faq">FAQ</a>
      <button class="lang" id="lang" type="button" aria-label="தமிழுக்கு மாற்று">தமிழ்</button>
      <a class="btn btn-sm" href="#contact">Free site visit</a>
    </nav>`);

  // scrolling tags
  idx = idx.replace(/<div class="mq-track" id="mq">[\s\S]*?<\/div>/, () => `<div class="mq-track" id="mq">
    <span>Residential Solar</span><span>Commercial Solar</span><span>Industrial Solar</span><span>Agricultural Solar</span><span>Solar Consultation</span><span>System Design</span><span>Battery Storage</span><span>Net Metering</span><span>Subsidy Support</span><span>After-sales Service</span>
  </div>`);

  if (idx.includes('id="solutions"')) return;
  const card = (p, blurb, i) => `<a class="card sol-card" href="/${p.slug}">${icon(i)}<h3>${t(p.name)}</h3><p>${t(blurb)}</p><span class="more">${t(C.more)}</span></a>`;
  const blurbs = {
    "residential-solar": ["Rooftop systems for houses and villas, with net metering and subsidy help.", "வீடுகள் மற்றும் வில்லாக்களுக்கு ரூஃப்டாப் சிஸ்டம்; நெட் மீட்டரிங் மற்றும் மானிய உதவியுடன்."],
    "commercial-solar": ["Shops, offices, schools and hospitals saving on daytime power.", "கடைகள், அலுவலகங்கள், பள்ளிகள், மருத்துவமனைகள் பகல் மின்சாரத்தில் சேமிக்கலாம்."],
    "industrial-solar": ["Large rooftop and ground-mount systems for factories and warehouses.", "தொழிற்சாலை மற்றும் கிடங்குகளுக்கு பெரிய மேற்கூரை மற்றும் தரை சிஸ்டம்கள்."],
    "agricultural-solar": ["Solar pumps and farm power for borewells and fields.", "ஆழ்துளை கிணறு மற்றும் வயல்களுக்கு சோலார் பம்ப் மற்றும் பண்ணை மின்சாரம்."]
  };
  const exp = [
    ["solar-consultation", ["Solar Consultation", "சோலார் ஆலோசனை"], ["An honest answer on whether solar suits you, before you spend.", "செலவு செய்யும் முன், சோலார் உங்களுக்கு பொருந்துமா என்ற நேர்மையான பதில்."]],
    ["solar-consultation", ["Energy Consultation", "மின் ஆற்றல் ஆலோசனை"], ["Read your bills and find ways to use less power.", "பில்களைப் படித்து, குறைந்த மின்சாரம் பயன்படுத்தும் வழிகளைக் கண்டறிதல்."]],
    ["solar-consultation", ["Solar System Design", "சோலார் சிஸ்டம் வடிவமைப்பு"], ["Layout, sizing, structure and protection planned on paper first.", "அமைப்பு, அளவு, ஸ்டாண்ட், பாதுகாப்பு ஆகியவை முதலில் காகிதத்தில் திட்டமிடப்படும்."]],
    ["battery-energy-storage", ["Battery Energy Storage Systems", "பேட்டரி ஆற்றல் சேமிப்பு சிஸ்டம்"], ["Backup for power cuts and storage for hybrid and off-grid systems.", "மின்வெட்டுக்கு பேக்அப்; ஹைப்ரிட் மற்றும் ஆஃப்-கிரிட் சிஸ்டம்களுக்கு சேமிப்பு."]]
  ];
  const prods = [["Solar Modules", "சோலார் மாட்யூல்கள்"], ["Solar Inverters", "சோலார் இன்வெர்ட்டர்கள்"], ["Mounting Structures", "பொருத்தும் ஸ்டாண்ட்கள்"], ["Batteries & Storage", "பேட்டரிகள் & சேமிப்பு"], ["Solar Accessories", "சோலார் துணைப்பொருட்கள்"]];
  const block = `<!-- SOLUTIONS -->
<section class="sec alt" id="solutions">
  <div class="wrap">
    <div class="head"><span class="pillhead">${t(["Solar for everyone", "அனைவருக்கும் சோலார்"])}</span><h2>${t(["Solar for homes, businesses, industries and farms", "வீடுகள், வணிகங்கள், தொழிற்சாலைகள், பண்ணைகளுக்கான சோலார்"])}</h2>
      <p>${t(["Pick the segment that matches you. Each page explains what we do, who it suits and the common questions.", "உங்களுக்கு பொருந்தும் பிரிவைத் தேர்வு செய்யுங்கள். ஒவ்வொரு பக்கமும் நாங்கள் என்ன செய்கிறோம், யாருக்கு பொருந்தும், பொதுவான கேள்விகளை விளக்கும்."])}</p></div>
    <div class="sol">
      ${["residential-solar", "commercial-solar", "industrial-solar", "agricultural-solar"].map((s, i) => card(byslug[s], blurbs[s], [2, 0, 3, 4][i])).join("\n      ")}
    </div>
  </div>
</section>

<!-- EXPERT SERVICES -->
<section class="sec" id="expert-services">
  <div class="wrap">
    <div class="head"><span class="eyebrow">${t(["Expert services", "நிபுணர் சேவைகள்"])}</span><h2>${t(["Plan it right, store it well", "சரியாக திட்டமிடுங்கள், நன்றாக சேமியுங்கள்"])}</h2></div>
    <div class="sol">
      ${exp.map(([s, n, b], i) => `<a class="card sol-card" href="/${s}">${icon([1, 3, 1, 4][i])}<h3>${t(n)}</h3><p>${t(b)}</p><span class="more">${t(C.more)}</span></a>`).join("\n      ")}
    </div>
  </div>
</section>

<!-- PRODUCTS -->
<section class="sec alt" id="products">
  <div class="wrap about">
    <div class="about-copy">
      <span class="eyebrow">${t(["Solar products", "சோலார் பொருட்கள்"])}</span>
      <h2>${t(["Parts we supply and install", "நாங்கள் வழங்கி நிறுவும் பாகங்கள்"])}</h2>
      <p class="muted">${t(["A solar system is only as good as its parts. Every item, brand and warranty is written in your quotation.", "சோலார் சிஸ்டம் அதன் பாகங்களின் தரத்தைப் பொறுத்தது. ஒவ்வொரு பொருள், பிராண்ட், வாரண்டியும் உங்கள் விலைப்பட்டியலில் எழுதப்படும்."])}</p>
      <ul class="prodlist">
        ${prods.map(p => `<li><a href="/solar-products">${t(p)}</a></li>`).join("\n        ")}
      </ul>
      <a class="btn" href="/solar-products">${t(["See all products", "அனைத்து பொருட்களையும் பார்க்க"])}</a>
    </div>
    <figure class="about-photo wide">
      <img src="images/solar-sunset.webp" alt="Solar panels and wind turbines at sunset" width="1200" height="898" loading="lazy">
      <figcaption>${t(["Clean power, every day", "தினமும் தூய்மையான மின்சாரம்"])}</figcaption>
    </figure>
  </div>
</section>

`;
  idx = idx.replace("<!-- SYSTEMS -->", () => block + "<!-- SYSTEMS -->");
}
patchHome();

/* footer columns on the homepage: Services replaces Systems */
if (idx.includes("<h4>Systems</h4>")) {
  const a = idx.indexOf("<h4>Systems</h4>"), b = idx.indexOf("</ul>", a) + 5;
  idx = idx.slice(0, a) + `<h4>Services</h4>
      <ul>${PAGES.map(p => `<li><a href="/${p.slug}">${t(p.name)}</a></li>`).join("")}</ul>` + idx.slice(b);
}
idx = idx.replace('<li><a href="#popular">', '<li><a href="#sizes">');

/* JSON-LD for the homepage */
const org = {
  "@context": "https://schema.org", "@type": "LocalBusiness", name: "Jesaron Energy", slogan: "Your Power Our Promise", url: BASE + "/", telephone: PHONE,
  description: "Solar for homes, businesses, industries and farms: design, supply, installation, net metering and subsidy support.",
  areaServed: CITY_AREAS, address: ADDRESS, image: BASE + "/logo.png",
  hasOfferCatalog: { "@type": "OfferCatalog", name: "Solar services", itemListElement: PAGES.map(p => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: p.name[0], url: BASE + "/" + p.slug } })) }
};
idx = idx.replace(/<link rel="(canonical|alternate)"[^>]*>\n?/g, "");
idx = idx.replace('<link rel="icon"', () => `<link rel="canonical" href="${BASE}/">\n<link rel="alternate" hreflang="en-IN" href="${BASE}/">\n<link rel="alternate" hreflang="ta-IN" href="${BASE}/?lang=ta">\n<link rel="alternate" hreflang="x-default" href="${BASE}/">\n<link rel="icon"`);
idx = idx.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, () => `<script type="application/ld+json">${JSON.stringify(org)}</script>`);
fs.writeFileSync("index.html", idx);
idx = fs.readFileSync("index.html", "utf8");


/* ---------------- more FAQs per page, so every page answers what its visitors actually ask ---------------- */
const EXTRA_FAQS = {
  "residential-solar": [
    [["How long does installation take?", "நிறுவ எவ்வளவு நாள் ஆகும்?"], ["For a typical home, installation takes a few days once the materials arrive. Approvals such as net metering depend on the EB, so we give a realistic timeline in your quotation.", "ஒரு சாதாரண வீட்டுக்கு பொருட்கள் வந்த பிறகு நிறுவ சில நாட்கள் ஆகும். நெட் மீட்டரிங் போன்ற அனுமதிகள் EB-யைப் பொறுத்தது; அதனால் உண்மையான கால அளவை விலைப்பட்டியலில் தெரிவிப்போம்."]],
    [["What is net metering?", "நெட் மீட்டரிங் என்றால் என்ன?"], ["Net metering lets your home send extra solar units to the grid and use them later. Your EB bill is reduced by the units you send. We prepare the application and follow it up.", "நெட் மீட்டரிங்கில் உங்கள் வீட்டில் மிச்சமாகும் சோலார் யூனிட்கள் கிரிட்டுக்குச் சென்று, பின்னர் பயன்படும். அனுப்பிய யூனிட்கள் அளவுக்கு EB பில் குறையும். விண்ணப்பத்தை நாங்கள் தயார் செய்து பின்தொடர்வோம்."]],
    [["Does solar work on cloudy or rainy days?", "மேகமூட்டம், மழை நாட்களில் சோலார் வேலை செய்யுமா?"], ["Yes, but it makes less power. A system is sized for the whole year's sunshine, so the yearly saving still works out.", "ஆம், ஆனால் உற்பத்தி குறையும். ஆண்டு முழுவதற்கான சூரிய ஒளியை வைத்து சிஸ்டம் அளவிடப்படுவதால், ஆண்டுச் சேமிப்பு சரியாகவே இருக்கும்."]],
    [["Do I need a battery for home solar?", "வீட்டு சோலாருக்கு பேட்டரி தேவையா?"], ["Not always. An on-grid system without a battery gives the best saving for the cost. Add a battery only if you face frequent power cuts and want backup.", "எப்போதும் தேவையில்லை. பேட்டரி இல்லாத ஆன்-கிரிட் சிஸ்டம் செலவுக்கு ஏற்ற சிறந்த சேமிப்பைத் தரும். அடிக்கடி மின்தடை இருந்து பேக்அப் வேண்டும் என்றால் மட்டும் பேட்டரி சேர்க்கலாம்."]]
  ],
  "commercial-solar": [
    [["Will solar cut my bill during the day?", "பகலில் சோலார் என் பில்லைக் குறைக்குமா?"], ["Yes. Solar supplies your daytime load first, so you buy fewer units from the grid. Businesses that work in the daytime benefit the most.", "ஆம். பகல் நேர தேவையை முதலில் சோலார் பூர்த்தி செய்வதால், கிரிட்டிலிருந்து வாங்கும் யூனிட்கள் குறையும். பகலில் இயங்கும் தொழில்களுக்கு அதிக பலன்."]],
    [["Will installation disturb my business?", "நிறுவல் என் தொழிலுக்கு இடையூறாக இருக்குமா?"], ["We plan the work around your working hours where possible and agree the schedule with you beforehand.", "முடிந்தவரை உங்கள் வேலை நேரத்துக்கு ஏற்ப திட்டமிட்டு, அட்டவணையை முன்பே உங்களுடன் ஒப்புக்கொள்வோம்."]],
    [["Can I see my generation?", "என் உற்பத்தியைப் பார்க்க முடியுமா?"], ["Yes. A monitoring app or display shows what your system makes, so you can compare it with your bill.", "முடியும். கண்காணிப்பு ஆப் அல்லது டிஸ்பிளே உங்கள் சிஸ்டம் எவ்வளவு உற்பத்தி செய்கிறது என்று காட்டும்; பில்லுடன் ஒப்பிடலாம்."]],
    [["Who looks after the system later?", "பின்னர் சிஸ்டத்தை யார் கவனிப்பார்கள்?"], ["We stay reachable for service and questions after installation.", "நிறுவலுக்குப் பிறகும் சேவை மற்றும் கேள்விகளுக்கு நாங்கள் தொடர்பில் இருப்போம்."]]
  ],
  "industrial-solar": [
    [["Do you study my load before designing?", "வடிவமைக்கும் முன் என் மின் தேவையை ஆய்வு செய்வீர்களா?"], ["Yes. We study your daytime load, sanctioned demand and the roof or land available before we size the system.", "ஆம். சிஸ்டத்தை அளவிடும் முன் உங்கள் பகல் நேர தேவை, அனுமதிக்கப்பட்ட டிமாண்ட், கிடைக்கும் மேற்கூரை அல்லது நிலத்தை ஆய்வு செய்வோம்."]],
    [["Roof or ground-mount for a factory?", "தொழிற்சாலைக்கு மேற்கூரையா, தரையில் பொருத்துவதா?"], ["A roof is quicker and uses idle space. Ground-mount suits large loads or plants with no spare roof. We compare both at the site visit.", "மேற்கூரை விரைவானது, பயன்படாத இடத்தைப் பயன்படுத்தும். பெரிய தேவை அல்லது மேற்கூரை இல்லாத ஆலைக்கு தரையில் பொருத்துவது ஏற்றது. தள ஆய்வில் இரண்டையும் ஒப்பிடுவோம்."]],
    [["Can my roof take the load?", "என் மேற்கூரை எடையைத் தாங்குமா?"], ["Our engineers check the roof sheeting and structure at the site visit and design the mounting to suit it.", "எங்கள் பொறியாளர்கள் தள ஆய்வில் கூரைத் தகடு, கட்டமைப்பைச் சரிபார்த்து, அதற்கு ஏற்ப ஸ்டாண்டை வடிவமைப்பார்கள்."]],
    [["What monitoring do I get?", "என்ன கண்காணிப்பு கிடைக்கும்?"], ["You can see generation and basic performance data to spot dips early. The details depend on the inverter and monitoring set chosen.", "உற்பத்தி மற்றும் அடிப்படை செயல்திறன் தரவைப் பார்த்து, குறைவுகளை முன்பே கண்டறியலாம். விவரங்கள் தேர்ந்தெடுத்த இன்வெர்ட்டர், கண்காணிப்பு கருவியைப் பொறுத்தது."]]
  ],
  "agricultural-solar": [
    [["What size solar pump do I need?", "எந்த அளவு சோலார் பம்ப் தேவை?"], ["It depends on the borewell depth, your water need and the pump type. We check these at the site visit and size the panels to match.", "ஆழ்துளை கிணற்றின் ஆழம், தண்ணீர் தேவை, பம்ப் வகையைப் பொறுத்தது. தள ஆய்வில் இவற்றைச் சரிபார்த்து, அதற்கு ஏற்ப பேனல்களை அளவிடுவோம்."]],
    [["Can a solar pump run at night?", "இரவில் சோலார் பம்ப் ஓடுமா?"], ["Panels power the pump in the daytime. For water at other times, many farmers store water in a tank during the day.", "பகலில் பேனல்கள் பம்பை இயக்கும். மற்ற நேரங்களில் தண்ணீருக்காக, பல விவசாயிகள் பகலிலேயே தொட்டியில் சேமிப்பார்கள்."]],
    [["Does a solar pump need much maintenance?", "சோலார் பம்புக்கு அதிக பராமரிப்பு தேவையா?"], ["Very little. Keep the panels clean and free of shade. We stay reachable for service.", "மிகக் குறைவு. பேனல்களை சுத்தமாகவும் நிழல் இல்லாமலும் வைத்திருங்கள். சேவைக்கு நாங்கள் தொடர்பில் இருப்போம்."]],
    [["Can I run farm lights or small motors too?", "பண்ணை விளக்கு, சிறிய மோட்டார் இயக்க முடியுமா?"], ["Yes. A solar system can also run lights and small motors. We size it for what you connect.", "முடியும். சோலார் சிஸ்டம் விளக்குகள், சிறிய மோட்டார்களையும் இயக்கும். இணைக்கும் சாதனங்களுக்கு ஏற்ப அளவிடுவோம்."]]
  ],
  "solar-consultation": [
    [["How long does the consultation take?", "ஆலோசனைக்கு எவ்வளவு நேரம் ஆகும்?"], ["A site visit for a home or shop usually takes about an hour. Larger sites take longer.", "வீடு அல்லது கடைக்கு தள ஆய்வு பொதுவாக ஒரு மணி நேரம் ஆகும். பெரிய இடங்களுக்கு அதிக நேரம் ஆகும்."]],
    [["Do I have to buy after the consultation?", "ஆலோசனைக்குப் பிறகு வாங்கியே ஆக வேண்டுமா?"], ["No. The consultation and quotation are free and there is no obligation to go ahead.", "இல்லை. ஆலோசனையும் விலைப்பட்டியலும் இலவசம்; தொடர வேண்டும் என்ற கட்டாயம் இல்லை."]],
    [["What happens at the site visit?", "தள ஆய்வில் என்ன நடக்கும்?"], ["We check your roof or land, shading and direction, your bills and your goals, then explain the size and type that suits you.", "மேற்கூரை அல்லது நிலம், நிழல், திசை, உங்கள் பில், இலக்குகளைச் சரிபார்த்து, உங்களுக்கு ஏற்ற அளவு மற்றும் வகையை விளக்குவோம்."]],
    [["Can you explain another company's quotation?", "வேறு நிறுவனத்தின் விலைப்பட்டியலை விளக்க முடியுமா?"], ["Yes. Share it with us and we will explain the items, brands and warranty in plain words.", "முடியும். எங்களிடம் பகிருங்கள்; பொருட்கள், பிராண்டுகள், வாரண்டியை எளிய வார்த்தைகளில் விளக்குவோம்."]]
  ],
  "battery-energy-storage": [
    [["Can I add a battery to my existing solar?", "இருக்கும் சோலாருடன் பேட்டரி சேர்க்க முடியுமா?"], ["Often yes, but it depends on your inverter. A hybrid inverter or an AC-coupled battery may be needed. We check at the site visit.", "பெரும்பாலும் முடியும்; ஆனால் உங்கள் இன்வெர்ட்டரைப் பொறுத்தது. ஹைப்ரிட் இன்வெர்ட்டர் அல்லது AC-கப்பிள்டு பேட்டரி தேவைப்படலாம். தள ஆய்வில் சரிபார்ப்போம்."]],
    [["How long does a battery last?", "பேட்டரி எத்தனை ஆண்டுகள் நீடிக்கும்?"], ["Life depends on the battery type, how deeply it is used and the warranty. We write the warranty terms in your quotation.", "ஆயுள் பேட்டரி வகை, எவ்வளவு ஆழமாக பயன்படுத்துகிறீர்கள், வாரண்டியைப் பொறுத்தது. வாரண்டி நிபந்தனைகளை விலைப்பட்டியலில் எழுதுவோம்."]],
    [["Is a battery safe at home?", "வீட்டில் பேட்டரி பாதுகாப்பானதா?"], ["A battery needs proper protection, ventilation and placement. We fit it with the right breakers and earthing and keep space around it.", "பேட்டரிக்கு சரியான பாதுகாப்பு, காற்றோட்டம், இடம் தேவை. சரியான பிரேக்கர், எர்த்திங்குடன் சுற்றிலும் இடம் விட்டு பொருத்துவோம்."]],
    [["Does the battery work during a power cut?", "மின்தடையின்போது பேட்டரி வேலை செய்யுமா?"], ["With a hybrid inverter and battery, yes. The loads you choose keep running during a cut. We decide the loads together with you.", "ஹைப்ரிட் இன்வெர்ட்டருடன் பேட்டரி இருந்தால் ஆம். நீங்கள் தேர்ந்தெடுத்த சாதனங்கள் மின்தடையிலும் இயங்கும். எந்த சாதனங்கள் என்பதை உங்களுடன் சேர்ந்து முடிவு செய்வோம்."]]
  ],
  "solar-products": [
    [["Do you only supply, or supply and install?", "பொருட்களை மட்டும் தருவீர்களா, நிறுவவும் செய்வீர்களா?"], ["We supply and install, so one team is responsible for the full system.", "நாங்கள் வழங்கி நிறுவவும் செய்வோம்; முழு சிஸ்டத்துக்கும் ஒரே குழு பொறுப்பு."]],
    [["Are warranties given in writing?", "வாரண்டி எழுத்தில் கிடைக்குமா?"], ["Yes. The warranty terms of the panels, inverter and battery are written in your quotation.", "ஆம். பேனல், இன்வெர்ட்டர், பேட்டரி வாரண்டி நிபந்தனைகள் உங்கள் விலைப்பட்டியலில் எழுதப்படும்."]],
    [["Can I choose the brand?", "பிராண்டை நான் தேர்வு செய்யலாமா?"], ["Yes. We suggest options at different budgets and list the brand and model you choose.", "ஆம். வெவ்வேறு பட்ஜெட்டுக்கான தேர்வுகளைச் சொல்லி, நீங்கள் தேர்ந்த பிராண்ட், மாடலை பட்டியலிடுவோம்."]],
    [["Who services the products later?", "பின்னர் பொருட்களுக்கு யார் சேவை செய்வார்கள்?"], ["We stay your first point of contact for service, and help with the maker's warranty process where needed.", "சேவைக்கு நாங்களே முதல் தொடர்பு; தேவைப்படும்போது தயாரிப்பாளரின் வாரண்டி நடைமுறைக்கும் உதவுவோம்."]]
  ],
  "solar-modules": [
    [["What is the difference between mono and bifacial panels?", "மோனோ மற்றும் பைஃபேசியல் பேனல்களுக்கு என்ன வேறுபாடு?"], ["A mono panel collects light from the front. A bifacial panel also collects light reflected onto its back, which helps most on light-coloured roofs and open ground.", "மோனோ பேனல் முன்புறத்தில் ஒளியைப் பெறும். பைஃபேசியல் பேனல் பின்புறத்தில் பிரதிபலிக்கும் ஒளியையும் பெறும்; வெளிர் நிற மேற்கூரை, திறந்த தரையில் அதிக பலன்."]],
    [["How many panels will my roof take?", "என் மேற்கூரையில் எத்தனை பேனல்கள் பொருந்தும்?"], ["It depends on your shadow-free area, roughly 100 sq ft for each kW. We measure at the site visit and give you the exact count.", "நிழல் இல்லாத இடத்தைப் பொறுத்தது; ஒரு kW-க்கு சுமார் 100 சதுர அடி. தள ஆய்வில் அளந்து சரியான எண்ணிக்கையைத் தருவோம்."]]
  ],
  "solar-inverters": [
    [["What size inverter do I need?", "எந்த அளவு இன்வெர்ட்டர் தேவை?"], ["It is usually close to the size of your solar array. We match it to your panels and load and write the size in your quotation.", "பொதுவாக உங்கள் சோலார் அமைப்பின் அளவுக்கு அருகில் இருக்கும். பேனல்கள், மின் தேவைக்கு ஏற்ப பொருத்தி, அளவை விலைப்பட்டியலில் எழுதுவோம்."]],
    [["What if the inverter shows a fault?", "இன்வெர்ட்டரில் பழுது காட்டினால் என்ன செய்வது?"], ["Call us. We guide you through simple checks, and our team handles service under the warranty.", "எங்களை அழையுங்கள். எளிய சோதனைகளை வழிகாட்டுவோம்; வாரண்டியில் சேவையை எங்கள் குழு கவனிக்கும்."]]
  ],
  "mounting-structures": [
    [["How much wind can the structure take?", "ஸ்டாண்ட் எவ்வளவு காற்றைத் தாங்கும்?"], ["Our structures are designed for high wind speeds, rated up to 190 km/h and certified by Chartered Engineers.", "எங்கள் ஸ்டாண்ட்கள் அதிக காற்றின் வேகத்துக்கு வடிவமைக்கப்பட்டவை; 190 கிமீ/மணி வரை தாங்கும் தரத்தில், Chartered Engineers சான்றிதழுடன்."]],
    [["Will fixing the structure damage my roof?", "ஸ்டாண்ட் பொருத்துவது என் மேற்கூரையை பாதிக்குமா?"], ["We use fixing and sealing methods that suit your roof type, and we agree the method with you at the site visit.", "உங்கள் மேற்கூரை வகைக்கு ஏற்ற பொருத்தல், சீலிங் முறைகளைப் பயன்படுத்துவோம்; தள ஆய்வில் முறையை உங்களுடன் முடிவு செய்வோம்."]]
  ],
  "solar-accessories": [
    [["Which protection devices are fitted?", "என்ன பாதுகாப்பு சாதனங்கள் பொருத்தப்படும்?"], ["Breakers and surge protection on both the DC and AC side, matched to the size of your system.", "உங்கள் சிஸ்டம் அளவுக்கு ஏற்ப DC மற்றும் AC பக்கங்களில் பிரேக்கர்கள், சர்ஜ் பாதுகாப்பு."]],
    [["Do the cables need replacing often?", "கேபிள்களை அடிக்கடி மாற்ற வேண்டுமா?"], ["Solar-rated, UV-resistant cables are made for outdoor use and last many years. We check them during service.", "சோலாருக்கான புற ஊதா எதிர்ப்பு கேபிள்கள் வெளிப்புறத்துக்காக உருவாக்கப்பட்டவை; பல ஆண்டுகள் நீடிக்கும். சேவையின்போது சரிபார்ப்போம்."]],
    [["Can monitoring be added to an existing system?", "இருக்கும் சிஸ்டத்தில் கண்காணிப்பு சேர்க்க முடியுமா?"], ["In many cases yes, depending on your inverter. We check at a site visit.", "பல சமயங்களில் முடியும்; உங்கள் இன்வெர்ட்டரைப் பொறுத்தது. தள ஆய்வில் சரிபார்ப்போம்."]]
  ]
};
[...PAGES, ...PRODUCT_PAGES].forEach(pg => { if (EXTRA_FAQS[pg.slug]) pg.faqs = [...pg.faqs, ...EXTRA_FAQS[pg.slug]]; });

/* ---------------- header / footer for inner pages ---------------- */
const fixLinks = h => h.replace(/href="#(?!top")/g, 'href="/#');
const header = fixLinks(grab('<div class="progress"', "</header>")).replace('<a href="#top">Home</a>', '<a href="/">Home</a>');
const footer = fixLinks(grab('<footer class="foot', "</footer>")).replace('<li><a href="#top">Home</a></li>', '<li><a href="/">Home</a></li>');
const waFloat = grab('<a class="wa" id="waFloat"', "</a>");

/* ---------------- build each page ---------------- */
const FONTS = idx.match(/<link href="https:\/\/fonts\.googleapis\.com[^>]*>/)[0];
[...PAGES, ...PRODUCT_PAGES].forEach(p => {
  const url = `${BASE}/${p.slug}`;
  TA[p.name[0]] = p.name[1];
  const other = p.kind === "product" ? [byslug["solar-products"], ...PRODUCT_PAGES.filter(x => x.slug !== p.slug), byslug["battery-energy-storage"]] : PAGES.filter(x => x.slug !== p.slug);
  const ld = [
    { "@context": "https://schema.org", "@type": "Service", name: p.name[0], description: p.desc, areaServed: "Tamil Nadu, India", url, provider: { "@type": "LocalBusiness", name: "Jesaron Energy", telephone: PHONE, url: BASE + "/", address: ADDRESS } },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: p.faqs.map(([q, a]) => ({ "@type": "Question", name: q[0], acceptedAnswer: { "@type": "Answer", text: a[0] } })) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: BASE + "/" }, { "@type": "ListItem", position: 2, name: p.name[0], item: url }] }
  ];
  const SLIM_ALL = ["solar-products", "solar-modules", "solar-inverters", "mounting-structures"].includes(p.slug);
  const SLIM_ANY = SLIM_ALL || p.kind === "product";
  const html = `<!doctype html>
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
    <h1>${t(p.name)}</h1>
    <nav class="crumbs" aria-label="Breadcrumb"><a href="/">${t(C.home)}</a><span>/</span>${p.kind === "product" ? `<a href="/solar-products">${t(["Products", "பொருட்கள்"])}</a>` : `<a href="/#solutions">${t(["Services", "சேவைகள்"])}</a>`}<span>/</span><span>${t(p.name)}</span></nav>
  </div>
</section>

${SLIM_ALL ? "" : `<section class="sec intro">
  <div class="wrap intro-grid">
    <div class="collage${p.wide ? " wide" : ""}${p.sq ? " sq" : ""}">
      <img class="c1${p.contain ? " ct" : ""}" src="/${p.photo}" alt="${esc(p.photoAlt)}" width="800" height="600" loading="lazy" style="object-position:${p.pos}">
      <div class="badge25"><b>25+</b><span>${t(["Years", "ஆண்டுகள்"])}</span><small>${t(["Typical panel life", "பேனலின் வழக்கமான ஆயுள்"])}</small></div>
    </div>
    <div class="intro-copy">
      <span class="eyebrow">${t(p.tag)}</span>
      <h2 class="fillhead">${t(p.h1)}</h2>
      <p class="muted">${t(p.lead)}</p>
      <div class="mini">
        ${p.feats.slice(0, 2).map(([n, d], i) => `<div>${icon(i)}<h3>${t(n)}</h3><p>${t(d)}</p></div>`).join("\n        ")}
      </div>
      <div class="cta">
        <a class="btn" href="/#contact">${t(["Get a free site visit", "இலவச தள ஆய்வு பெறுங்கள்"])}</a>
        <a class="btn btn-ghost-dark" href="/#contact">${t(["Contact", "தொடர்புக்கு"])}</a>
      </div>
    </div>
  </div>
</section>
`}

${SLIM_ANY ? "" : `<section class="sec alt how">
  <div class="wrap how-grid">
    <div><span class="eyebrow">${t(C.how)}</span><h2>${t(["From first call to working system", "முதல் அழைப்பிலிருந்து இயங்கும் சிஸ்டம் வரை"])}</h2></div>
    <div class="how-text">
      <p>${t(["We take an engineering-led approach: site evaluation, shading review and data-backed planning come first, so the system is sized for your real usage.", "நாங்கள் பொறியியல் அடிப்படையில் செயல்படுகிறோம்: முதலில் தள மதிப்பீடு, நிழல் ஆய்வு, தரவு அடிப்படையிலான திட்டமிடல்; உங்கள் உண்மையான பயன்பாட்டிற்கு ஏற்ற அளவில் சிஸ்டம் அமையும்."])}</p>
      <p>${t(["Installation follows clear safety and quality checks, and you can see your daily generation so results stay clear and dependable.", "நிறுவல் தெளிவான பாதுகாப்பு மற்றும் தரச் சோதனைகளுடன் நடக்கும்; தினசரி உற்பத்தியைப் பார்க்கலாம்; முடிவுகள் தெளிவாகவும் நம்பகமாகவும் இருக்கும்."])}</p>
    </div>
  </div>
  <div class="wrap">
    <ol class="steps s4" id="steps">
      ${C.steps.map(([n, d], i) => `<li><span>${i + 1}</span><h3>${t(n)}</h3><p>${t(d)}</p></li>`).join("\n      ")}
    </ol>
  </div>
</section>
`}

${SLIM_ANY ? "" : `<section class="sec adv">
  <div class="wrap adv-grid">
    <div class="adv-photo${p.wide ? " wide" : ""}">
      <img${p.contain ? " class=\"ct\"" : ""} src="/${p.photo3 || p.photo2}" alt="" width="800" height="600" loading="lazy">
      <div class="floatcard"><h3>${t(p.name)}</h3><p>${t(["Designed around your site and your bill.", "உங்கள் இடம் மற்றும் பில்லுக்கு ஏற்ப வடிவமைக்கப்பட்டது."])}</p></div>
    </div>
    <div class="adv-copy">
      <span class="eyebrow">${t(p.suitsTitle)}</span>
      <h2 class="stack"><span>${t(["Why choose", "ஏன் தேர்வு செய்ய வேண்டும்"])}</span> ${t(p.name)}</h2>
      <p class="muted">${t(["A well-designed system gives steady output, clear numbers and fewer surprises over its long life.", "நன்கு வடிவமைக்கப்பட்ட சிஸ்டம் நிலையான உற்பத்தி, தெளிவான கணக்கு, குறைந்த எதிர்பாராத சிக்கல்களை நீண்ட ஆயுளில் தரும்."])}</p>
      <ul class="ticks dark">
        ${p.suits.map(x => `<li>${t(x)}</li>`).join("\n        ")}
      </ul>
    </div>
  </div>
  <div class="wrap">
    <div class="adv-cards">
      ${[...p.feats.slice(2), [["Written quotation", "எழுத்துப்பூர்வ விலைப்பட்டியல்"], ["Every item and price listed before you decide.", "முடிவு செய்யும் முன் ஒவ்வொரு பொருளும் விலையும் பட்டியலிடப்படும்."]], [["Support after installation", "நிறுவலுக்குப் பிறகு ஆதரவு"], ["We stay reachable for service and questions.", "சேவை மற்றும் கேள்விகளுக்கு தொடர்பில் இருப்போம்."]]].map(([n, d], i) => `<article class="card">${icon(i + 2)}<h3>${t(n)}</h3><p>${t(d)}</p></article>`).join("\n      ")}
    </div>
  </div>
</section>
`}

${p.slug === "commercial-solar" ? GROUND_SECTION() : p.slug === "solar-products" ? MODULE_SECTION() + INVERTER_SECTION() + SPEC_SECTION() : p.slug === "solar-modules" ? MODULE_SECTION() : p.slug === "solar-inverters" ? INVERTER_SECTION() : p.slug === "mounting-structures" ? SPEC_SECTION() : ""}

<section class="sec alt" id="faq">
  <div class="wrap faq-wrap">
    <aside class="faq-side">
      <div class="head"><span class="eyebrow">${t(["FAQ", "கேள்வி பதில்"])}</span><h2>${t(C.faq)}</h2></div>
      <p class="muted">${t(["Cannot find your answer? Ask us on WhatsApp or book a free site visit.", "பதில் கிடைக்கவில்லையா? வாட்ஸ்அப்பில் கேளுங்கள் அல்லது இலவச தள ஆய்வை பதிவு செய்யுங்கள்."])}</p>
      <div class="faq-cta">
        <a class="btn" href="#" data-wa>${t(["Chat on WhatsApp", "வாட்ஸ்அப்பில் பேசுங்கள்"])}</a>
        <a class="btn btn-ghost-dark" href="/#contact">${t(["Book your free site visit", "உங்கள் இலவச தள ஆய்வை பதிவு செய்யுங்கள்"])}</a>
      </div>
    </aside>
    <div class="faq">
      ${p.faqs.map(([q, a]) => `<details><summary>${t(q)}</summary><p>${t(a)}</p></details>`).join("\n      ")}
    </div>
  </div>
</section>

<section class="sec">
  <div class="wrap">
    <div class="head"><h2>${t(p.kind === "product" ? ["More solar products", "மேலும் சோலார் பொருட்கள்"] : C.other)}</h2></div>
    <div class="chips">
      ${other.map(o => `<a href="/${o.slug}">${t(o.name)}</a>`).join("\n      ")}
    </div>
  </div>
</section>

</main>

${footer}

${waFloat}

<script src="/main.js"></script>
<script src="/theme.js"></script>
<script src="/i18n.js"></script>
</body>
</html>
`;
  fs.writeFileSync(p.slug + ".html", html);
});

/* ---------------- sitemap, robots, vercel config ---------------- */
const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${["", ...PAGES.map(p => p.slug), ...PRODUCT_PAGES.map(p => p.slug)].map(s => `  <url><loc>${BASE}/${s}</loc><lastmod>${today}</lastmod></url>`).join("\n")}
</urlset>
`);
fs.writeFileSync("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${BASE}/sitemap.xml\n`);
fs.writeFileSync("vercel.json", JSON.stringify({ cleanUrls: true, trailingSlash: false, redirects: [{ source: "/rooftop-solar-tirunelveli", destination: "/rooftop-solar-tamil-nadu", permanent: true }] }, null, 2) + "\n");

/* ---------------- Tamil dictionary ---------------- */
Object.assign(TA, {
  "Guarantee Solar": "உத்தரவாத சோலார்", "Solutions": "தீர்வுகள்", "Products": "பொருட்கள்", "Services": "சேவைகள்", "Home": "முகப்பு",
  "Residential Solar": "வீட்டு சோலார்", "Commercial Solar": "வணிக சோலார்", "Industrial Solar": "தொழிற்சாலை சோலார்", "Agricultural Solar": "விவசாய சோலார்",
  "Solar Consultation": "சோலார் ஆலோசனை", "System Design": "சிஸ்டம் வடிவமைப்பு", "Battery Storage": "பேட்டரி சேமிப்பு",
  "Jesaron Energy designs, supplies and installs solar for homes, businesses, industries and farms. We visit your site, size the system for your real usage, and give you a clear written quotation.": "ஜெசரோன் எனர்ஜி வீடுகள், வணிகங்கள், தொழிற்சாலைகள், பண்ணைகளுக்கான சோலாரை வடிவமைத்து, வழங்கி, நிறுவுகிறது. உங்கள் இடத்திற்கு வந்து, உண்மையான பயன்பாட்டிற்கு ஏற்ற அளவை முடிவு செய்து, தெளிவான எழுத்துப்பூர்வ விலைப்பட்டியல் தருகிறோம்.",
  "Jesaron Energy designs and installs solar for homes, businesses, industries and farms. We start with your bill and your site, not with a sales pitch.": "ஜெசரோன் எனர்ஜி வீடுகள், வணிகங்கள், தொழிற்சாலைகள், பண்ணைகளுக்கு சோலாரை வடிவமைத்து நிறுவுகிறது. விற்பனைப் பேச்சில் அல்ல, உங்கள் பில்லிலும் இடத்திலும் தொடங்குகிறோம்.",
  "Every project gets a site visit, a system sized for its real usage, and a written quotation that lists every item. After installation we stay in touch for service and questions.": "ஒவ்வொரு திட்டத்திற்கும் தள ஆய்வு, உண்மையான பயன்பாட்டிற்கு ஏற்ற அளவு, ஒவ்வொரு பொருளும் பட்டியலிடப்பட்ட எழுத்துப்பூர்வ விலைப்பட்டியல் கிடைக்கும். நிறுவலுக்குப் பிறகும் சேவைக்கும் கேள்விகளுக்கும் தொடர்பில் இருப்போம்.",
  "Elevated terrace structure during installation": "நிறுவலின் போது உயர்த்திய மாடி ஸ்டாண்ட்",
  "Book your free site visit": "உங்கள் இலவச தள ஆய்வை பதிவு செய்யுங்கள்",
  "Address": "முகவரி", "Call us": "அழைக்க",
  "4/783-H, Suresh Complex, VOC Nagar, Suthamalli Vilakku, Tirunelveli - 627604": "4/783-H, சுரேஷ் காம்ப்ளக்ஸ், வி.ஓ.சி நகர், சுத்தமல்லி விலக்கு, திருநெல்வேலி - 627604",
  "Tamil Nadu": "தமிழ்நாடு"
});
let j = fs.readFileSync("i18n.js", "utf8");
j = j.replace('document.title = tamil ? TA_TITLE : EN_TITLE;', 'document.title = tamil ? (document.documentElement.dataset.titleTa || TA_TITLE) : EN_TITLE;');
const present = k => j.includes(JSON.stringify(k) + ":");
const add = Object.entries(TA).filter(([k, v]) => v && !present(k)).map(([k, v]) => "  " + JSON.stringify(k) + ": " + JSON.stringify(v)).join(",\n");
if (add) j = j.replace('  "Back to top": "மேலே செல்ல"', () => add + ',\n  "Back to top": "மேலே செல்ல"');
fs.writeFileSync("i18n.js", j);

/* ---------------- main.js guards so the scripts also run on the inner pages ---------------- */
let m = fs.readFileSync("main.js", "utf8");
const g = (from, to) => { if (!m.includes(to) && m.includes(from)) m = m.replace(from, () => to); };
g('$("#yr").textContent', '$("#yr") && ($("#yr").textContent');
g('= new Date().getFullYear();', '= new Date().getFullYear());');
g('$("[data-area]").textContent = SITE.area;', '$$("[data-area]").forEach(el => el.textContent = SITE.area);');
g('const prog = $("#progress");\naddEventListener("scroll", () => {', 'const prog = $("#progress");\nif (prog) addEventListener("scroll", () => {');
g('setInterval(() => {\n  const kw = 3', 'if (kwEl) setInterval(() => {\n  const kw = 3');
g('unitsIn.addEventListener("input", calc);', 'if (unitsIn) unitsIn.addEventListener("input", calc);');
g('\ncalc();\n$("#calcCta").addEventListener(', '\nif (unitsIn) calc();\n$("#calcCta")?.addEventListener(');
g('$("#enq").addEventListener("submit"', '$("#enq")?.addEventListener("submit"');
g('  $$("#kw,#area,#gen").forEach(el => delete el.dataset.v);\n  calc();', '  $$("#kw,#area,#gen").forEach(el => delete el.dataset.v);\n  if (unitsIn) calc();');
fs.writeFileSync("main.js", m);

/* ---------------- local server: clean URLs ---------------- */
let d = fs.readFileSync("dev-server.js", "utf8");
if (!d.includes('+ ".html"')) {
  d = d.replace("const f = path.join(root, p);", 'let f = path.join(root, p); if (!path.extname(f) && fs.existsSync(f + ".html")) f += ".html";');
  fs.writeFileSync("dev-server.js", d);
}

/* ---------------- styles ---------------- */
let c = fs.readFileSync("style.css", "utf8");
if (!c.includes("/* ===== service pages ===== */")) {
  c += `
/* ===== service pages ===== */
.phero{position:relative;min-height:420px;display:grid;align-items:center;color:#fff;overflow:hidden;isolation:isolate}
.phero-bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2}
.phero-shade{position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,rgba(8,14,10,.9),rgba(8,14,10,.62) 55%,rgba(8,14,10,.3))}
.phero-in{padding-top:64px;padding-bottom:64px}
.phero h1{font-family:"Manrope","Noto Sans Tamil",sans-serif;font-weight:800;letter-spacing:-.035em;font-size:clamp(30px,4.6vw,54px);line-height:1.08;max-width:720px;margin-bottom:14px;text-shadow:0 4px 30px rgba(0,0,0,.35)}
.phero .lead{color:#e0e4d6;max-width:620px;margin:0 0 24px;font-size:16px}
.crumbs{display:flex;gap:8px;font-size:12.5px;font-weight:600;color:#cfd4c3;margin-bottom:18px}
.crumbs a{color:#f3d58e}
.phero .btn-ghost{border-color:rgba(255,255,255,.6);color:#fff}
.phero .btn-ghost:hover{background:#fff;color:var(--ink)}
.feats{grid-template-columns:repeat(4,1fr)}
.feats .card{padding:24px 20px}
.steps.s4{grid-template-columns:repeat(4,1fr)}
.chips{display:flex;flex-wrap:wrap;gap:10px}
.chips a{background:#fff;border:1px solid var(--line);border-radius:99px;padding:10px 18px;font-weight:700;font-size:13.5px;transition:background .25s,color .25s,border-color .25s,transform .25s}
.chips a:hover{background:var(--ink);color:#fff;border-color:var(--ink);transform:translateY(-2px)}
.sol{display:grid;grid-template-columns:repeat(4,1fr);gap:18px}
.sol-card{display:block;padding:26px 22px}
.sol-card p{min-height:66px}
.sol-card .more{display:inline-block;font-weight:700;font-size:13.5px;color:var(--gold-d)}
.sol-card .more::after{content:" \\2192";transition:margin .2s}
.sol-card:hover .more::after{margin-left:6px}
.prodlist{margin:6px 0 22px;display:grid;gap:8px}
.prodlist a{display:flex;align-items:center;justify-content:space-between;background:#fff;border:1px solid var(--line);border-radius:14px;padding:13px 16px;font-weight:700;font-size:14px;transition:border-color .25s,transform .25s}
.prodlist a::after{content:"\\2192";color:var(--gold-d)}
.prodlist a:hover{border-color:var(--gold);transform:translateX(4px)}
.about-photo.wide{aspect-ratio:4/3}
.body.inner .hero{display:none}
@media (max-width:1000px){.feats,.sol{grid-template-columns:1fr 1fr}.steps.s4{grid-template-columns:1fr 1fr}}
@media (max-width:640px){.feats,.sol,.steps.s4{grid-template-columns:1fr}.phero{min-height:360px}.sol-card p{min-height:0}}
`;
  fs.writeFileSync("style.css", c);
}
console.log("built:", PAGES.map(p => p.slug).join(", "), "| base:", BASE, "| tamil strings:", Object.keys(TA).length);
