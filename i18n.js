/* Tamil / English toggle.
   The page is written in English. Every English text that appears in the page is looked up here
   (exact text, spaces ignored) and swapped for Tamil. Edit the Tamil on the right side only. */
const TA = {
  /* nav */
  "Systems": "சிஸ்டம்கள்", "Sizes": "அளவுகள்", "Solar day": "சோலார் நாள்", "Savings": "சேமிப்பு",
  "Process": "செயல்முறை", "Subsidy": "மானியம்", "FAQ": "கேள்விகள்", "Free site visit": "இலவச தள ஆய்வு",

  /* hero */
  "Let your roof": "உங்கள் மேற்கூரையே",
  "pay your EB bill.": "உங்கள் EB பில்லை கட்டட்டும்.",
  "Jesaron Energy plans, supplies and installs rooftop solar for homes. We visit your house, size the system for your real usage, and give you a clear written quotation.":
    "ஜெசரோன் எனர்ஜி வீடுகளுக்கான ரூஃப்டாப் சோலாரை திட்டமிட்டு, வழங்கி, நிறுவுகிறது. உங்கள் வீட்டிற்கு வந்து, உங்கள் உண்மையான பயன்பாட்டிற்கு ஏற்ற அளவை முடிவு செய்து, தெளிவான எழுத்துப்பூர்வ விலைப்பட்டியல் தருகிறோம்.",
  "Get a free site visit": "இலவச தள ஆய்வு பெறுங்கள்",
  "Calculate my savings": "என் சேமிப்பை கணக்கிடுங்கள்",
  "Free site visit and quotation": "இலவச தள ஆய்வு மற்றும் விலைப்பட்டியல்",
  "Subsidy paperwork support": "மானிய ஆவண உதவி",
  "Net metering follow-up with EB": "EB-யுடன் நெட் மீட்டரிங் பின்தொடர்வு",
  "Solar generating now": "இப்போது சோலார் உற்பத்தி",
  "Illustration": "விளக்கப்படம்",
  "Units sent to home": "வீட்டிற்கு வந்த யூனிட்",
  "Subsidy support": "மானிய உதவி", "Drag to rotate": "சுழற்ற இழுக்கவும்",
  "Net metering help": "நெட் மீட்டரிங் உதவி",

  /* stats strip */
  "made per month by 1 kW of solar": "1 kW சோலார் மாதம் தரும் யூனிட்",
  "shadow-free roof needed per kW": "ஒரு kW-க்கு தேவையான நிழலில்லா மேற்கூரை",
  "typical life of a solar panel": "சோலார் பேனலின் வழக்கமான ஆயுள்",
  "for the site visit and quotation": "தள ஆய்வு மற்றும் விலைப்பட்டியலுக்கு",

  /* marquee */
  "Rooftop Solar": "ரூஃப்டாப் சோலார்", "Net Metering": "நெட் மீட்டரிங்", "Subsidy Support": "மானிய உதவி",
  "On-grid": "ஆன்-கிரிட்", "Hybrid with Battery": "பேட்டரியுடன் ஹைப்ரிட்", "Off-grid": "ஆஃப்-கிரிட்",
  "Free Site Visit": "இலவச தள ஆய்வு", "Clear Quotation": "தெளிவான விலைப்பட்டியல்", "After-sales Service": "விற்பனைக்குப் பின் சேவை",

  /* systems */
  "Home solar systems": "வீட்டு சோலார் சிஸ்டம்கள்",
  "The right system for how you live": "உங்கள் வாழ்க்கைக்கு ஏற்ற சரியான சிஸ்டம்",
  "Most homes pick one of these three. We help you choose after seeing your roof and your EB bill.":
    "பெரும்பாலான வீடுகள் இந்த மூன்றில் ஒன்றைத் தேர்வு செய்கின்றன. உங்கள் மேற்கூரை மற்றும் EB பில்லைப் பார்த்த பிறகு தேர்வு செய்ய உதவுவோம்.",
  "Most popular": "அதிகம் தேர்வு",
  "On-grid (net metering)": "ஆன்-கிரிட் (நெட் மீட்டரிங்)",
  "Connected to the EB line. Solar runs your home in the daytime and extra units go back to the grid. Lowest cost, best savings for most homes.":
    "EB இணைப்புடன் இணைந்தது. பகலில் சோலார் உங்கள் வீட்டை இயக்கும்; மீதமுள்ள யூனிட்கள் கிரிட்டுக்குச் செல்லும். குறைந்த செலவு, பெரும்பாலான வீடுகளுக்கு அதிக சேமிப்பு.",
  "No batteries to maintain": "பேட்டரி பராமரிப்பு இல்லை",
  "Lowest upfront cost": "குறைந்த ஆரம்ப செலவு",
  "Subsidy eligible": "மானியத்திற்கு தகுதி",
  "Hybrid (with battery)": "ஹைப்ரிட் (பேட்டரியுடன்)",
  "Grid plus battery backup. Your fans, lights and essentials keep running during power cuts, and you still save on the bill.":
    "கிரிட் மற்றும் பேட்டரி பேக்அப். மின்வெட்டின் போதும் மின்விசிறி, விளக்குகள் போன்ற அத்தியாவசியங்கள் இயங்கும்; பில்லிலும் சேமிக்கலாம்.",
  "Backup during EB cuts": "EB மின்வெட்டில் பேக்அப்",
  "Good for frequent outages": "அடிக்கடி மின்வெட்டு உள்ள இடங்களுக்கு நல்லது",
  "Higher cost than on-grid": "ஆன்-கிரிட்டை விட அதிக செலவு",
  "Fully independent of the EB line, for farms, remote houses or places without a reliable connection.":
    "EB இணைப்பை சார்ந்திருக்காது; பண்ணைகள், தொலைதூர வீடுகள் அல்லது நம்பகமான மின் இணைப்பு இல்லாத இடங்களுக்கு.",
  "Works without grid": "கிரிட் இல்லாமலும் இயங்கும்",
  "Battery sized for your load": "உங்கள் தேவைக்கேற்ற பேட்டரி",
  "For special cases": "சிறப்பு தேவைகளுக்கு",

  /* sizes */
  "Popular sizes": "பிரபல அளவுகள்",
  "Pick a size to match your monthly units": "உங்கள் மாத யூனிட்டுக்கு ஏற்ற அளவைத் தேர்வு செய்யுங்கள்",
  "These are typical home sizes. Your exact size and price come in the written quotation after the site visit.":
    "இவை வழக்கமான வீட்டு அளவுகள். சரியான அளவும் விலையும் தள ஆய்வுக்குப் பிறகு எழுத்துப்பூர்வ விலைப்பட்டியலில் வரும்.",
  "All sizes": "அனைத்து அளவுகள்", "Up to 3 kW": "3 kW வரை", "5 kW and above": "5 kW மற்றும் அதற்கு மேல்",
  "Small family homes": "சிறிய குடும்ப வீடுகள்", "Average family homes": "சராசரி குடும்ப வீடுகள்",
  "Bigger homes, more AC use": "பெரிய வீடுகள், அதிக AC பயன்பாடு", "Large houses and villas": "பெரிய வீடுகள் மற்றும் வில்லாக்கள்",
  "Most chosen": "அதிகம் தேர்வு", "Makes": "உற்பத்தி", "Roof": "மேற்கூரை",
  "~240 units / month": "~240 யூனிட் / மாதம்", "~360 units / month": "~360 யூனிட் / மாதம்",
  "~600 units / month": "~600 யூனிட் / மாதம்", "~1,200 units / month": "~1,200 யூனிட் / மாதம்",
  "~200 sq ft": "~200 சதுர அடி", "~300 sq ft": "~300 சதுர அடி", "~500 sq ft": "~500 சதுர அடி", "~1,000 sq ft": "~1,000 சதுர அடி",
  "Ask for this size": "இந்த அளவு கேளுங்கள்",

  /* solar day */
  "A day with solar": "சோலாருடன் ஒரு நாள்",
  "Your roof works while you are away": "நீங்கள் வெளியே இருக்கும்போதும் உங்கள் மேற்கூரை வேலை செய்யும்",
  "Panels start making power after sunrise and peak around noon. What your home does not use goes back to the grid, and net metering counts those units for you.":
    "சூரிய உதயத்திற்குப் பிறகு பேனல்கள் மின்சாரம் தயாரிக்கத் தொடங்கி, நண்பகலில் உச்சத்தை எட்டும். வீடு பயன்படுத்தாதவை கிரிட்டுக்குச் செல்லும்; நெட் மீட்டரிங் அந்த யூனிட்களை கணக்கிடும்.",
  "Solar generation": "சோலார் உற்பத்தி", "Typical home usage": "வழக்கமான வீட்டு பயன்பாடு",
  "6 AM": "காலை 6", "9 AM": "காலை 9", "12 PM": "மதியம் 12", "3 PM": "மாலை 3", "6 PM": "மாலை 6",
  "Illustration of a typical clear day. Real output depends on weather and your roof.":
    "தெளிவான நாளின் விளக்கப்படம். உண்மையான உற்பத்தி வானிலை மற்றும் உங்கள் மேற்கூரையைப் பொறுத்தது.",

  /* calculator */
  "Savings estimate": "சேமிப்பு மதிப்பீடு",
  "How big a system does your home need?": "உங்கள் வீட்டிற்கு எவ்வளவு பெரிய சிஸ்டம் வேண்டும்?",
  "Check your last EB bill for the units used in a month. Move the slider to get a quick idea. The exact size comes after our site visit.":
    "கடந்த EB பில்லில் ஒரு மாதம் பயன்படுத்திய யூனிட்களைப் பாருங்கள். ஸ்லைடரை நகர்த்தி விரைவான யோசனை பெறுங்கள். சரியான அளவு எங்கள் தள ஆய்வுக்குப் பிறகு தெரியும்.",
  "1 kW of solar makes about 4 units a day in good sun": "நல்ல வெயிலில் 1 kW சோலார் நாளுக்கு சுமார் 4 யூனிட் தயாரிக்கும்",
  "1 kW needs roughly 100 sq ft of shadow-free roof": "1 kW-க்கு சுமார் 100 சதுர அடி நிழலில்லா மேற்கூரை தேவை",
  "Monthly electricity use": "மாத மின் பயன்பாடு", "units": "யூனிட்",
  "Suggested system": "பரிந்துரைக்கும் சிஸ்டம்", "Roof space needed": "தேவையான மேற்கூரை இடம்", "Solar units / month": "சோலார் யூனிட் / மாதம்",
  "Estimate only. Real output depends on roof direction, shade and weather. Cost and savings are given in your written quotation.":
    "மதிப்பீடு மட்டுமே. உண்மையான உற்பத்தி மேற்கூரையின் திசை, நிழல், வானிலையைப் பொறுத்தது. செலவு மற்றும் சேமிப்பு எழுத்துப்பூர்வ விலைப்பட்டியலில் தரப்படும்.",
  "Get exact quotation": "சரியான விலைப்பட்டியல் பெறுங்கள்",

  /* process */
  "How it works": "எப்படி செயல்படுகிறது",
  "From first call to free electricity": "முதல் அழைப்பிலிருந்து இலவச மின்சாரம் வரை",
  "Call or WhatsApp": "அழையுங்கள் அல்லது வாட்ஸ்அப்",
  "Tell us your area and monthly bill.": "உங்கள் பகுதி மற்றும் மாத பில்லைச் சொல்லுங்கள்.",
  "Site visit": "தள ஆய்வு",
  "We check roof space, direction and shade. Free.": "மேற்கூரை இடம், திசை, நிழலைப் பார்ப்போம். இலவசம்.",
  "Quotation": "விலைப்பட்டியல்",
  "System size, items and price in writing.": "சிஸ்டம் அளவு, பொருட்கள், விலை எழுத்தில்.",
  "Installation": "நிறுவல்",
  "Our team fits panels, inverter and wiring.": "எங்கள் குழு பேனல், இன்வெர்ட்டர், வயரிங் பொருத்தும்.",
  "Net meter & start": "நெட் மீட்டர் & தொடக்கம்",
  "We help with EB approval, then you go live.": "EB அனுமதிக்கு உதவுவோம்; பிறகு நீங்கள் சோலாரில் இயங்கலாம்.",

  /* subsidy */
  "Government subsidy": "அரசு மானியம்",
  "PM Surya Ghar rooftop subsidy": "பிஎம் சூர்யா கர் மேற்கூரை மானியம்",
  "Under the central government's PM Surya Ghar: Muft Bijli Yojana, eligible homes installing rooftop solar can receive a subsidy. We guide you through the portal registration and documents.":
    "மத்திய அரசின் பிஎம் சூர்யா கர்: முஃப்ட் பிஜிலி யோஜனா திட்டத்தின் கீழ், மேற்கூரை சோலார் நிறுவும் தகுதியுள்ள வீடுகள் மானியம் பெறலாம். போர்ட்டல் பதிவு மற்றும் ஆவணங்களில் நாங்கள் வழிகாட்டுவோம்.",
  "Subsidy amounts and rules are set by the government and can change. We confirm the current figures in your quotation.":
    "மானியத் தொகையும் விதிகளும் அரசால் நிர்ணயிக்கப்படுகின்றன; மாறலாம். தற்போதைய விவரங்களை உங்கள் விலைப்பட்டியலில் உறுதி செய்வோம்.",
  "Documents usually needed": "பொதுவாக தேவையான ஆவணங்கள்",
  "Latest EB bill": "சமீபத்திய EB பில்", "Aadhaar card": "ஆதார் அட்டை", "Bank account details": "வங்கி கணக்கு விவரங்கள்",
  "Property tax receipt or ownership proof": "சொத்து வரி ரசீது அல்லது உரிமை ஆவணம்",
  "Mobile number linked to Aadhaar": "ஆதாருடன் இணைந்த மொபைல் எண்",

  /* why */
  "Why Jesaron Energy": "ஏன் ஜெசரோன் எனர்ஜி",
  "Simple, honest, local": "எளிமை, நேர்மை, உள்ளூர்",
  "Honest sizing": "நேர்மையான அளவீடு",
  "Clear quotation": "தெளிவான விலைப்பட்டியல்",
  "We size by your real usage, not by what is easiest to sell.": "விற்க எளிதானதை அல்ல, உங்கள் உண்மையான பயன்பாட்டை வைத்து அளவு முடிவு செய்கிறோம்.",
  "Every panel, inverter and cable listed. No hidden charges.": "ஒவ்வொரு பேனல், இன்வெர்ட்டர், கேபிளும் பட்டியலிடப்படும். மறைமுக கட்டணம் இல்லை.",
  "Proper installation": "முறையான நிறுவல்",
  "Safe structure, earthing and wiring done to standard.": "பாதுகாப்பான ஸ்டாண்ட், எர்த்திங், வயரிங் தரத்திற்கேற்ப செய்யப்படும்.",
  "We stay reachable": "எப்போதும் தொடர்பில்",
  "Call us after installation. We handle service and questions.": "நிறுவலுக்குப் பிறகும் அழையுங்கள். சேவை மற்றும் கேள்விகளை நாங்கள் பார்த்துக்கொள்கிறோம்.",

  /* faq */
  "Questions": "கேள்விகள்",
  "Things people ask us": "மக்கள் அடிக்கடி கேட்பவை",
  "How much can I save on my EB bill?": "என் EB பில்லில் எவ்வளவு சேமிக்கலாம்?",
  "It depends on your usage and system size. A system sized for your monthly units can bring a large part of your bill down. We show the estimate in your quotation after the site visit.":
    "உங்கள் பயன்பாடு மற்றும் சிஸ்டம் அளவைப் பொறுத்தது. உங்கள் மாத யூனிட்டுக்கு ஏற்ற சிஸ்டம் பில்லின் பெரும்பகுதியைக் குறைக்கும். தள ஆய்வுக்குப் பிறகு விலைப்பட்டியலில் மதிப்பீடு காட்டுவோம்.",
  "Will it work on cloudy days or in monsoon?": "மேகமூட்டமான நாட்களிலும் மழைக்காலத்திலும் வேலை செய்யுமா?",
  "Yes, but it generates less. Over a full year the output evens out, and we size the system with that in mind.":
    "ஆம், ஆனால் உற்பத்தி குறையும். ஒரு முழு ஆண்டில் சராசரி சமநிலையாகும்; அதை மனதில் வைத்தே அளவு முடிவு செய்கிறோம்.",
  "What if I have a power cut?": "மின்வெட்டு ஏற்பட்டால் என்ன ஆகும்?",
  "A normal on-grid system switches off during an EB cut for safety. If you need backup, choose the hybrid system with battery.":
    "சாதாரண ஆன்-கிரிட் சிஸ்டம் பாதுகாப்பிற்காக EB மின்வெட்டில் நின்றுவிடும். பேக்அப் தேவைப்பட்டால் பேட்டரியுடன் ஹைப்ரிட் சிஸ்டத்தைத் தேர்வு செய்யுங்கள்.",
  "How long does installation take?": "நிறுவ எவ்வளவு நேரம் ஆகும்?",
  "The physical installation of a home system is usually a few days. Net metering approval from EB depends on their process, and we help you follow it up.":
    "வீட்டு சிஸ்டம் நிறுவ பொதுவாக சில நாட்கள் ஆகும். EB-யின் நெட் மீட்டரிங் அனுமதி அவர்களின் நடைமுறையைப் பொறுத்தது; அதை பின்தொடர நாங்கள் உதவுவோம்.",
  "Do the panels need maintenance?": "பேனல்களுக்கு பராமரிப்பு தேவையா?",
  "Very little. Cleaning the panels now and then keeps output good. We can guide you on this.":
    "மிகக் குறைவு. அவ்வப்போது பேனல்களை சுத்தம் செய்தால் உற்பத்தி நன்றாக இருக்கும். இதில் நாங்கள் வழிகாட்டுவோம்.",
  "Is my roof suitable?": "என் மேற்கூரை பொருத்தமானதா?",
  "Most concrete and sheet roofs work if there is open sky and little shade. We check this free during the site visit.":
    "திறந்த வானமும் குறைந்த நிழலும் இருந்தால் பெரும்பாலான காங்கிரீட் மற்றும் தகடு மேற்கூரைகள் பொருந்தும். தள ஆய்வின் போது இலவசமாக பார்ப்போம்.",

  /* contact + form */
  "Get started": "தொடங்குங்கள்",
  "Book your free site visit": "உங்கள் இலவச தள ஆய்வை பதிவு செய்யுங்கள்",
  "Send us your details and we will contact you on WhatsApp or phone to fix a visit.":
    "உங்கள் விவரங்களை அனுப்புங்கள்; வாட்ஸ்அப் அல்லது போனில் தொடர்பு கொண்டு வருகை நேரம் முடிவு செய்வோம்.",
  "Phone / WhatsApp": "போன் / வாட்ஸ்அப்", "Email": "மின்னஞ்சல்", "Area": "பகுதி", "Tamil Nadu": "தமிழ்நாடு",
  "Your name": "உங்கள் பெயர்", "Phone number": "தொலைபேசி எண்", "Area / town": "பகுதி / ஊர்",
  "Monthly EB units or bill (optional)": "மாத EB யூனிட் அல்லது பில் (விருப்பம்)",
  "Which system?": "எந்த சிஸ்டம்?",
  "Not sure, advise me": "தெரியவில்லை, ஆலோசனை தாருங்கள்",
  "Send on WhatsApp": "வாட்ஸ்அப்பில் அனுப்புங்கள்",
  "This opens WhatsApp with your details filled in. Nothing is stored on this website.":
    "இது உங்கள் விவரங்களுடன் வாட்ஸ்அப்பை திறக்கும். இந்த இணையதளத்தில் எதுவும் சேமிக்கப்படாது.",
  "Back to top": "மேலே செல்ல"
};

const TA_ATTR = { "e.g. 300 units": "எ.கா. 300 யூனிட்" };
const TA_TITLE = "ஜெசரோன் எனர்ஜி | வீட்டிற்கான ரூஃப்டாப் சோலார்";

(function () {
  const EN_TITLE = document.title;
  const orig = new WeakMap();            // text node -> its English text
  const origAttr = new WeakMap();        // input -> its English placeholder
  const norm = s => s.replace(/\s+/g, " ").trim();
  let miss = [];

  // <option> texts double as values sent to WhatsApp; pin the English value first
  document.querySelectorAll("option").forEach(o => o.value = o.value);

  function apply(lang) {
    const tamil = lang === "ta";
    document.documentElement.lang = tamil ? "ta" : "en";
    document.title = tamil ? TA_TITLE : EN_TITLE;
    miss = [];
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: n => /^(SCRIPT|STYLE|NOSCRIPT)$/.test(n.parentNode.nodeName) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
    });
    for (let n; (n = w.nextNode());) {
      if (!orig.has(n)) { if (!norm(n.nodeValue)) continue; orig.set(n, n.nodeValue); }
      const en = orig.get(n), key = norm(en);
      if (!tamil) { n.nodeValue = en; continue; }
      const t = TA[key];
      if (t) n.nodeValue = en.match(/^\s*/)[0] + t + en.match(/\s*$/)[0];
      else if (/[A-Za-z]{3,}/.test(key) && !/^(Jesaron|Energy|INVERTER|METER|Your Power Our Promise\.?|©)/.test(key)) miss.push(key);
    }
    document.querySelectorAll("[placeholder]").forEach(el => {
      if (!origAttr.has(el)) origAttr.set(el, el.placeholder);
      const en = origAttr.get(el);
      el.placeholder = tamil ? (TA_ATTR[en] || en) : en;
    });
    const btn = document.getElementById("lang");
    if (btn) { btn.textContent = tamil ? "EN" : "தமிழ்"; btn.setAttribute("aria-label", tamil ? "Switch to English" : "தமிழுக்கு மாற்று"); }
    try { localStorage.setItem("lang", lang); } catch (e) {}
    window.__untranslated = miss;
    dispatchEvent(new Event("langchange"));
  }

  let saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  const start = saved || ((navigator.language || "").toLowerCase().startsWith("ta") ? "ta" : "en");

  document.getElementById("lang").addEventListener("click", () => apply(document.documentElement.lang === "ta" ? "en" : "ta"));
  // marquee clone is made by main.js, so wait for it before the first pass
  if (start === "ta") apply("ta");
  else document.getElementById("lang").textContent = "தமிழ்";
})();
