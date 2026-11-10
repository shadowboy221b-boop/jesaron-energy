/* Extra written content for the standalone pages. Every string is [English, Tamil].
   No prices, subsidy amounts or project counts are stated: those need client confirmation. */
module.exports = function (T, esc) {
  const t = p => esc(T(p));
  const sec = (cls, inner) => `<section class="sec ${cls}"><div class="wrap">${inner}</div></section>`;
  const head = (eb, h, lead) => `<div class="head cp-head"><span class="eyebrow">${t(eb)}</span><h2>${t(h)}</h2>${lead ? `<p class="muted">${t(lead)}</p>` : ""}</div>`;
  const cards = list => `<div class="cp-grid">${list.map(([h, p, href]) => `<${href ? "a href=\"" + href + "\"" : "div"} class="card cp-card"><h3>${t(h)}</h3><p>${t(p)}</p>${href ? `<span class="link">${t(["Read more", "மேலும் அறிய"])}</span>` : ""}</${href ? "a" : "div"}>`).join("")}</div>`;
  const steps = list => `<ol class="cp-steps">${list.map(([h, p], i) => `<li><b>${i + 1}</b><div><h3>${t(h)}</h3><p>${t(p)}</p></div></li>`).join("")}</ol>`;
  const ticks = list => `<ul class="ticks dark cp-ticks">${list.map(x => `<li>${t(x)}</li>`).join("")}</ul>`;
  const note = p => `<p class="cp-note">${t(p)}</p>`;
  const cta = (h, b) => `<section class="sec cp-cta"><div class="wrap"><h2>${t(h)}</h2><div class="cp-btns"><a class="btn" href="/contact">${t(["Book your free site visit", "உங்கள் இலவச தள ஆய்வை பதிவு செய்யுங்கள்"])}</a><a class="btn btn-ghost-dark" href="#" data-wa>${t(["Chat on WhatsApp", "வாட்ஸ்அப்பில் பேசுங்கள்"])}</a></div></div></section>`;
  const C = {};

  C.about = [
    sec("alt", head(["Our vision", "எங்கள் நோக்கம்"], ["Pure air for the next generation", "அடுத்த தலைமுறைக்கு தூய காற்று"], null) +
      '<p class="cp-quote">' + t(["To breathe life back into our communities by replacing toxic emissions with pure, life-giving air. We envision a future where every clean kilowatt-hour we generate directly heals human health, reduces respiratory illnesses, and safeguards the beating heart of future generations across India. The purest form of energy is the one that protects human life.", "நச்சுப் புகையை மாற்றி தூய, உயிர் தரும் காற்றை வழங்கி, நம் சமூகங்களுக்கு மீண்டும் உயிர் கொடுப்பதே எங்கள் நோக்கம். நாங்கள் உருவாக்கும் ஒவ்வொரு தூய கிலோவாட்-மணி நேரமும் மனித ஆரோக்கியத்தை நேரடியாக குணப்படுத்தி, சுவாச நோய்களைக் குறைத்து, இந்தியா முழுவதும் வரும் தலைமுறைகளின் இதயத் துடிப்பைக் காக்கும் எதிர்காலத்தை நாங்கள் காண்கிறோம். தூய்மையான ஆற்றல் என்பது மனித உயிரைக் காக்கும் ஆற்றலே."]) + '</p>'),
    sec("", head(["Our mission", "எங்கள் பணி"], ["Three things we hold ourselves to", "நாங்கள் எங்களுக்கே விதித்துக்கொண்ட மூன்று உறுதிகள்"], null) +
      cards([
        [["Engineer excellence", "சிறப்பைப் பொறியியலாக்குவது"], ["Deliver precision-designed renewable and battery storage infrastructure that optimises lifetime energy yield, durability and financial return on investment.", "வாழ்நாள் மின் உற்பத்தி, உறுதித்தன்மை, முதலீட்டு வருவாயை உயர்த்தும் துல்லியமாக வடிவமைக்கப்பட்ட புதுப்பிக்கத்தக்க ஆற்றல் மற்றும் பேட்டரி சேமிப்பு அமைப்புகளை வழங்குவது."]],
        [["Accelerate the clean energy transition", "தூய ஆற்றல் மாற்றத்தை விரைவுபடுத்துவது"], ["Make the move to renewable energy seamless and commercially viable for homes, businesses, industries and farms.", "வீடுகள், வணிகங்கள், தொழிற்சாலைகள், பண்ணைகளுக்கு புதுப்பிக்கத்தக்க ஆற்றலுக்கு மாறுவதை எளிமையாகவும் லாபகரமாகவும் ஆக்குவது."]],
        [["Lead through execution", "செயல்பாட்டின் மூலம் முன்னிலை"], ["Use our technical foundation and field-tested engineering discipline to guarantee quality in every design, product supply and installation.", "எங்கள் தொழில்நுட்ப அடித்தளத்தையும் களத்தில் சோதிக்கப்பட்ட பொறியியல் ஒழுக்கத்தையும் கொண்டு ஒவ்வொரு வடிவமைப்பு, பொருள் விநியோகம், நிறுவலிலும் தரத்தை உறுதி செய்வது."]]
      ])),
    sec("alt", head(["What we do", "நாங்கள் என்ன செய்கிறோம்"], ["End-to-end clean energy, built for Indian conditions", "இந்திய சூழ்நிலைக்கு ஏற்ற முழுமையான தூய ஆற்றல் தீர்வுகள்"], ["We serve residential, commercial, industrial, agricultural and utility-scale clients across India's varied geography and climate.", "இந்தியாவின் பல்வேறு நிலப்பரப்பு மற்றும் காலநிலைக்கு ஏற்ப வீடு, வணிகம், தொழிற்சாலை, விவசாயம் மற்றும் பெரிய அளவிலான வாடிக்கையாளர்களுக்கு சேவை செய்கிறோம்."]) +
      cards([
        [["Solar PV systems", "சோலார் PV சிஸ்டம்கள்"], ["Complete EPC (engineering, procurement and construction) for rooftop, ground-mounted and agricultural solar pump and grid installations.", "ரூஃப்டாப், தரையில் அமைக்கும் மற்றும் விவசாய சோலார் பம்ப், கிரிட் நிறுவல்களுக்கான முழுமையான EPC (பொறியியல், கொள்முதல், கட்டுமானம்)."], "/solutions"],
        [["Battery storage and microgrids", "பேட்டரி சேமிப்பு மற்றும் மைக்ரோகிரிட்"], ["Electrochemical storage for peak shaving, load shifting, grid stabilisation and reliable power backup in urban and rural sites.", "உச்ச தேவை குறைப்பு, மின்சுமை மாற்றம், கிரிட் நிலைப்படுத்தல், நகர்ப்புற மற்றும் கிராமப்புறங்களில் நம்பகமான மின் காப்புக்கான பேட்டரி சேமிப்பு."], "/battery-energy-storage"],
        [["Engineering and design", "பொறியியல் மற்றும் வடிவமைப்பு"], ["Electrical modelling, local climate yield simulation and custom structural engineering that follows Indian regulatory and environmental standards.", "மின் மாதிரி வடிவமைப்பு, உள்ளூர் காலநிலை அடிப்படையிலான உற்பத்தி கணிப்பு, இந்திய விதிமுறைகளுக்கு ஏற்ற தனிப்பயன் கட்டமைப்பு பொறியியல்."], "/solar-consultation"],
        [["Equipment and structure supply", "உபகரணங்கள் மற்றும் ஸ்டாண்ட் விநியோகம்"], ["Durable mounting structures, trackers and balance-of-system hardware built for Indian weather extremes.", "இந்திய வானிலை தீவிரங்களைத் தாங்கும் உறுதியான மவுண்டிங் ஸ்டாண்ட், டிராக்கர், BOS உபகரணங்கள்."], "/solar-products"]
      ])),
    sec("", head(["Our story", "எங்கள் கதை"], ["Why we look at a rooftop as a shield", "ஒரு ரூஃப்டாப்பை நாங்கள் ஏன் கவசமாகப் பார்க்கிறோம்"], null) +
      '<p class="muted cp-p">' + t(["We look at every rooftop installation, every industrial clean-energy grid and every battery storage system not just as electrical infrastructure, but as a shield. Every clean watt we harness is a breath of fresh air restored to a child playing outside, a step away from respiratory illness for our elders, and a promise kept to the next generation.", "ஒவ்வொரு ரூஃப்டாப் நிறுவலையும், தொழிற்சாலை தூய ஆற்றல் அமைப்பையும், பேட்டரி சேமிப்பையும் மின் கட்டமைப்பாக மட்டும் அல்ல, ஒரு கவசமாகப் பார்க்கிறோம். நாங்கள் பயன்படுத்தும் ஒவ்வொரு தூய வாட்டும் வெளியே விளையாடும் குழந்தைக்கு கிடைக்கும் ஒரு சுத்தமான மூச்சு, முதியவர்களுக்கு சுவாச நோயிலிருந்து ஒரு படி விலகல், அடுத்த தலைமுறைக்கு நாங்கள் காக்கும் வாக்குறுதி."]) + '</p>' +
      '<p class="muted cp-p">' + t(["They will inherit a world where they can breathe deeply and live fully.", "அவர்கள் ஆழமாக மூச்சுவிட்டு முழுமையாக வாழக்கூடிய உலகை அவர்கள் பெறுவார்கள்."]) + '</p>'),
    sec("alt", head(["The Jesaron promise", "ஜெசரோன் வாக்குறுதி"], ["Engineering, quality and honesty", "பொறியியல், தரம், நேர்மை"], null) +
      cards([
        [["Engineering-led innovation", "பொறியியல் வழிநடத்தும் புதுமை"], ["Specialised structural engineering teams build mounting structures that withstand tough environmental extremes with absolute safety.", "சிறப்பு கட்டமைப்பு பொறியியல் குழுக்கள் கடுமையான சூழ்நிலைகளையும் முழு பாதுகாப்புடன் தாங்கும் ஸ்டாண்ட்களை உருவாக்குகின்றன."]],
        [["Tier-1 quality and reliability", "முதல்தர தரம் மற்றும் நம்பகத்தன்மை"], ["World-class equipment backed by robust warranties that protect your investment for decades.", "பல ஆண்டுகள் உங்கள் முதலீட்டைக் காக்கும் வலுவான உத்தரவாதத்துடன் உலகத் தர உபகரணங்கள்."]],
        [["Uncompromising integrity", "சமரசம் இல்லாத நேர்மை"], ["Total transparency at every step, so you feel secure, valued and empowered.", "ஒவ்வொரு படியிலும் முழு வெளிப்படைத்தன்மை, அதனால் நீங்கள் பாதுகாப்பாகவும் மதிக்கப்பட்டவராகவும் உணர்வீர்கள்."]]
      ]) +
      '<p class="cp-quote cp-quote-sm">' + t(["We do not just engineer renewable energy systems. We engineer a healthier tomorrow.", "நாங்கள் புதுப்பிக்கத்தக்க ஆற்றல் அமைப்புகளை மட்டும் உருவாக்கவில்லை. ஆரோக்கியமான நாளையை உருவாக்குகிறோம்."]) + '</p>'),
    sec("alt", head(["Where we work", "நாங்கள் சேவை செய்யும் இடம்"], ["All over Tamil Nadu", "தமிழ்நாடு முழுவதும்"], ["Our office is in Tirunelveli and we serve homes, businesses, industries and farms across Tamil Nadu. Call us and we will confirm a site visit for your location.", "எங்கள் அலுவலகம் திருநெல்வேலியில் உள்ளது. தமிழ்நாடு முழுவதும் வீடு, வணிகம், தொழிற்சாலை, பண்ணைகளுக்கு சேவை செய்கிறோம். உங்கள் இடத்திற்கு தள ஆய்வு உறுதி செய்ய அழையுங்கள்."]) +
      ticks([["Free site visit and written quotation", "இலவச தள ஆய்வு மற்றும் எழுத்துப்பூர்வ விலைப்பட்டியல்"], ["Net metering and subsidy paperwork support", "நெட் மீட்டரிங் மற்றும் மானிய ஆவண உதவி"], ["Tamil and English support on call and WhatsApp", "அழைப்பு மற்றும் வாட்ஸ்அப்பில் தமிழ் மற்றும் ஆங்கில ஆதரவு"]])),
    cta(["Want to know what solar will mean for your bill?", "சோலார் உங்கள் பில்லில் என்ன மாற்றம் தரும் என்று அறிய வேண்டுமா?"])
  ].join("\n\n");

  C.solutions = [
    sec("", head(["Choose your solution", "உங்கள் தீர்வைத் தேர்வு செய்யுங்கள்"], ["Which solar system fits you?", "உங்களுக்கு எந்த சோலார் சிஸ்டம் பொருந்தும்?"], ["Pick the row that sounds like you. Each page explains the design, the parts and the questions people usually ask.", "உங்களைப் போன்ற வரிசையைத் தேர்வு செய்யுங்கள். ஒவ்வொரு பக்கத்திலும் வடிவமைப்பு, பாகங்கள், பொதுவான கேள்விகள் உள்ளன."]) +
      `<div class="cp-table"><div class="r h"><span>${t(["You are", "நீங்கள்"])}</span><span>${t(["Usual need", "வழக்கமான தேவை"])}</span><span>${t(["Start here", "இங்கே தொடங்குங்கள்"])}</span></div>` +
      [
        [["A homeowner", "வீட்டு உரிமையாளர்"], ["Lower monthly EB bill, subsidy support", "குறைந்த மாத EB பில், மானிய உதவி"], "/residential-solar", ["Residential solar", "வீட்டுக்கான சோலார்"]],
        [["A shop, office or school", "கடை, அலுவலகம் அல்லது பள்ளி"], ["Daytime power cost cut", "பகல்நேர மின் செலவு குறைப்பு"], "/commercial-solar", ["Commercial solar", "வணிக சோலார்"]],
        [["A factory or plant", "தொழிற்சாலை அல்லது ஆலை"], ["Large load, long running hours", "பெரிய மின் தேவை, நீண்ட இயக்க நேரம்"], "/industrial-solar", ["Industrial solar", "தொழிற்சாலை சோலார்"]],
        [["A farmer", "விவசாயி"], ["Daylight pumping for borewells", "ஆழ்துளை கிணறு பகல்நேர பம்பிங்"], "/agricultural-solar", ["Agricultural solar", "விவசாய சோலார்"]],
        [["Not sure yet", "இன்னும் உறுதியாக இல்லை"], ["An honest opinion before you spend", "செலவு செய்யும் முன் நேர்மையான கருத்து"], "/solar-consultation", ["Solar consultation", "சோலார் ஆலோசனை"]],
        [["Planning backup power", "பேக்கப் மின்சாரம் திட்டமிடுபவர்"], ["Power during EB cuts", "மின்தடை நேரத்தில் மின்சாரம்"], "/battery-energy-storage", ["Battery storage", "பேட்டரி சேமிப்பு"]]
      ].map(([a, b, h, n]) => `<a class="r" href="${h}"><span>${t(a)}</span><span>${t(b)}</span><span class="go">${t(n)}</span></a>`).join("") + `</div>`),
    sec("alt", head(["Every project includes", "ஒவ்வொரு திட்டத்திலும் உள்ளவை"], ["The same careful process, whatever the size", "அளவு எதுவானாலும் அதே கவனமான செயல்முறை"], null) +
      steps([
        [["Site visit and study", "தள ஆய்வு"], ["We check your roof or land, your bills and your goals.", "உங்கள் கூரை அல்லது நிலம், பில்கள், இலக்குகளைப் பார்க்கிறோம்."]],
        [["Design and quotation", "வடிவமைப்பு மற்றும் விலைப்பட்டியல்"], ["A system sized for your usage, with every item and price in writing.", "உங்கள் பயன்பாட்டுக்கு ஏற்ற சிஸ்டம், ஒவ்வொரு பொருளும் விலையும் எழுத்தில்."]],
        [["Installation and approvals", "நிறுவல் மற்றும் அனுமதிகள்"], ["Our team installs, and we help with net metering and scheme paperwork.", "எங்கள் குழு நிறுவும். நெட் மீட்டரிங் மற்றும் திட்ட ஆவணங்களில் உதவுவோம்."]],
        [["Support and service", "ஆதரவு மற்றும் சேவை"], ["We stay reachable for questions and service.", "கேள்விகள் மற்றும் சேவைக்கு தொடர்பில் இருப்போம்."]]
      ])),
    cta(["Tell us about your roof and your bill", "உங்கள் கூரை மற்றும் பில் பற்றி சொல்லுங்கள்"])
  ].join("\n\n");

  C["solar-sizes"] = [
    sec("", head(["How we size it", "அளவு எப்படி தீர்மானிக்கிறோம்"], ["Your bill and your roof decide the size", "உங்கள் பில்லும் கூரையும் அளவைத் தீர்மானிக்கும்"], ["The packs above are a guide. The exact size comes after the site visit.", "மேலே உள்ள பேக்குகள் வழிகாட்டி மட்டுமே. சரியான அளவு தள ஆய்வுக்குப் பிறகு தெரியும்."]) +
      steps([
        [["Read your units", "யூனிட்களைப் பாருங்கள்"], ["We take the monthly units from your last twelve EB bills, not just one month.", "ஒரு மாதம் மட்டும் அல்லாமல், கடந்த பன்னிரண்டு மாத EB பில்களின் யூனிட்களை எடுக்கிறோம்."]],
        [["Convert to kW", "kW ஆக மாற்றுதல்"], ["As a rule of thumb, 1 kW makes about 4 units a day in good sun, so units per day divided by 4 gives the kW.", "பொதுவாக 1 kW நல்ல வெயிலில் ஒரு நாளைக்கு சுமார் 4 யூனிட் தரும். நாள் யூனிட்டை 4 ஆல் வகுத்தால் kW கிடைக்கும்."]],
        [["Check the roof", "கூரையைச் சரிபார்த்தல்"], ["Shadow-free area, direction, tilt and strength of the roof decide how many panels fit.", "நிழல் இல்லாத இடம், திசை, சாய்வு, கூரையின் வலிமை ஆகியவை எத்தனை பேனல் பொருந்தும் என்பதை முடிவு செய்யும்."]],
        [["Confirm in writing", "எழுத்தில் உறுதி"], ["The final size and price go into your written quotation.", "இறுதி அளவும் விலையும் உங்கள் எழுத்துப்பூர்வ விலைப்பட்டியலில் இருக்கும்."]]
      ])),
    sec("alt", head(["System types", "சிஸ்டம் வகைகள்"], ["On-grid, hybrid and off-grid, in plain words", "ஆன்-கிரிட், ஹைப்ரிட், ஆஃப்-கிரிட் எளிய வார்த்தைகளில்"], null) +
      cards([
        [["On-grid", "ஆன்-கிரிட்"], ["Connected to the TNEB grid with net metering. No battery, lowest cost, and the most common choice for homes and businesses. It stops when the grid is down, for safety.", "நெட் மீட்டரிங்குடன் TNEB கிரிட்டில் இணைந்தது. பேட்டரி இல்லை, குறைந்த செலவு, வீடு மற்றும் வணிகத்துக்கு அதிகம் தேர்வு செய்யப்படுவது. பாதுகாப்புக்காக மின்தடை நேரத்தில் நிற்கும்."]],
        [["Hybrid", "ஹைப்ரிட்"], ["Grid-connected with a battery, so selected loads keep running during power cuts. Costs more because of the battery.", "பேட்டரியுடன் கிரிட்டில் இணைந்தது. மின்தடை நேரத்தில் தேர்ந்த சாதனங்கள் தொடர்ந்து ஓடும். பேட்டரியால் செலவு அதிகம்."]],
        [["Off-grid", "ஆஃப்-கிரிட்"], ["Not connected to the grid. Used where there is no reliable supply. Needs a larger battery bank.", "கிரிட்டுடன் இணைப்பு இல்லை. நம்பகமான மின்சாரம் இல்லாத இடங்களில் பயன்படும். பெரிய பேட்டரி தேவை."]]
      ]) + note(["Prices depend on brand, size and site. We list every item and price in your written quotation.", "விலை பிராண்ட், அளவு, இடத்தைப் பொறுத்து மாறும். ஒவ்வொரு பொருளும் விலையும் உங்கள் எழுத்துப்பூர்வ விலைப்பட்டியலில் இருக்கும்."])),
    cta(["Get the exact size for your home", "உங்கள் வீட்டுக்கான சரியான அளவை அறியுங்கள்"])
  ].join("\n\n");

  C.savings = [
    sec("", head(["How the saving works", "சேமிப்பு எப்படி வருகிறது"], ["Your roof makes units, and your bill goes down", "உங்கள் கூரை யூனிட் தயாரிக்கும், பில் குறையும்"], null) +
      steps([
        [["Solar runs your day", "பகலில் சோலார் இயங்கும்"], ["Fans, fridge, pumps and AC use your own solar power first.", "மின்விசிறி, ஃப்ரிட்ஜ், பம்ப், AC முதலில் உங்கள் சொந்த சோலார் மின்சாரத்தைப் பயன்படுத்தும்."]],
        [["Extra goes to the grid", "மிச்சம் கிரிட்டுக்கு"], ["Units you do not use flow to TNEB through the net meter and are credited.", "பயன்படுத்தாத யூனிட்கள் நெட் மீட்டர் வழியாக TNEB-க்குச் சென்று வரவு வைக்கப்படும்."]],
        [["Credits cut your bill", "வரவு பில்லைக் குறைக்கும்"], ["At night you draw from the grid, and your credits offset those units.", "இரவில் கிரிட்டிலிருந்து எடுக்கும் யூனிட்களை உங்கள் வரவு ஈடுகட்டும்."]]
      ])),
    sec("alt", head(["What affects your saving", "சேமிப்பைப் பாதிப்பவை"], ["Honest numbers, not promises", "வாக்குறுதிகள் அல்ல, நேர்மையான கணக்கு"], null) +
      ticks([["Your monthly units and the EB slab you are in", "உங்கள் மாத யூனிட்கள் மற்றும் EB ஸ்லாப்"], ["Shadow-free roof area and panel direction", "நிழல் இல்லாத கூரை இடம் மற்றும் பேனல் திசை"], ["How much you use during the day", "பகலில் நீங்கள் பயன்படுத்தும் அளவு"], ["Cleaning and basic upkeep of the panels", "பேனல்களின் சுத்தம் மற்றும் அடிப்படை பராமரிப்பு"], ["Government tariff and scheme rules, which can change", "மாறக்கூடிய அரசு கட்டணம் மற்றும் திட்ட விதிகள்"]]) +
      note(["The calculator gives a quick idea only. Your quotation after the site visit carries the real figures.", "கணிப்பான் விரைவான யோசனை மட்டுமே. தள ஆய்வுக்குப் பிறகான விலைப்பட்டியலில் உண்மையான எண்கள் இருக்கும்."])),
    cta(["Want your own numbers?", "உங்களுக்கான எண்களை அறிய வேண்டுமா?"])
  ].join("\n\n");

  C.subsidy = [
    sec("alt", head(["The process", "செயல்முறை"], ["From application to subsidy in your bank", "விண்ணப்பம் முதல் வங்கியில் மானியம் வரை"], ["Steps follow the national rooftop solar portal. We help with each one.", "படிகள் தேசிய ரூஃப்டாப் சோலார் இணையதளத்தைப் பின்பற்றும். ஒவ்வொன்றிலும் உதவுவோம்."]) +
      steps([
        [["Register on the portal", "இணையதளத்தில் பதிவு"], ["Register with your state, electricity distribution company and consumer number.", "உங்கள் மாநிலம், மின் விநியோக நிறுவனம், நுகர்வோர் எண்ணுடன் பதிவு செய்யுங்கள்."]],
        [["Apply for the rooftop system", "ரூஃப்டாப் சிஸ்டத்துக்கு விண்ணப்பம்"], ["Submit the application and wait for approval from the distribution company.", "விண்ணப்பத்தை சமர்ப்பித்து, மின் விநியோக நிறுவன ஒப்புதலுக்காகக் காத்திருங்கள்."]],
        [["Installation", "நிறுவல்"], ["Our team installs the system after approval.", "ஒப்புதலுக்குப் பிறகு எங்கள் குழு சிஸ்டத்தை நிறுவும்."]],
        [["Net meter and inspection", "நெட் மீட்டர் மற்றும் ஆய்வு"], ["The distribution company fits the net meter and inspects the plant.", "மின் விநியோக நிறுவனம் நெட் மீட்டர் பொருத்தி சிஸ்டத்தை ஆய்வு செய்யும்."]],
        [["Subsidy to your bank", "வங்கியில் மானியம்"], ["After commissioning is confirmed on the portal, the subsidy is credited to your bank account.", "இயக்கம் இணையதளத்தில் உறுதியான பிறகு மானியம் உங்கள் வங்கிக் கணக்கில் வரவு வைக்கப்படும்."]]
      ])),
    sec("", head(["Net metering", "நெட் மீட்டரிங்"], ["What it means for your bill", "உங்கள் பில்லுக்கு இதன் பொருள்"], null) +
      ticks([["A bidirectional meter counts units you send to the grid and units you take.", "இருவழி மீட்டர் நீங்கள் கிரிட்டுக்கு அனுப்பும் மற்றும் எடுக்கும் யூனிட்களை எண்ணும்."], ["Exported units are credited against the units you use later.", "அனுப்பிய யூனிட்கள் பின்னர் நீங்கள் பயன்படுத்தும் யூனிட்களுக்கு எதிராக வரவு வைக்கப்படும்."], ["We follow up with TNEB until your meter is live.", "உங்கள் மீட்டர் இயங்கும் வரை TNEB-யிடம் பின்தொடர்வோம்."]]) +
      note(["Subsidy amounts, eligibility and net metering rules are set by the government and the distribution company, and they can change. We confirm the current position in your quotation.", "மானியத் தொகை, தகுதி, நெட் மீட்டரிங் விதிகள் அரசு மற்றும் மின் விநியோக நிறுவனத்தால் தீர்மானிக்கப்படுகின்றன, மாறக்கூடும். தற்போதைய நிலையை உங்கள் விலைப்பட்டியலில் உறுதி செய்வோம்."])),
    cta(["Let us handle the subsidy paperwork", "மானிய ஆவணங்களை எங்களிடம் விடுங்கள்"])
  ].join("\n\n");

  C.faq = sec("", head(["More answers", "மேலும் பதில்கள்"], ["Cost, roof and upkeep", "செலவு, கூரை, பராமரிப்பு"], null) +
    `<div class="faq cp-faq">` + [
      [["How much does a rooftop solar system cost?", "ரூஃப்டாப் சோலார் சிஸ்டத்துக்கு எவ்வளவு செலவாகும்?"], ["It depends on size, brand and site. After a free site visit we give a written quotation that lists every item and price.", "அளவு, பிராண்ட், இடத்தைப் பொறுத்தது. இலவச தள ஆய்வுக்குப் பிறகு ஒவ்வொரு பொருளும் விலையும் உள்ள எழுத்துப்பூர்வ விலைப்பட்டியல் தருவோம்."]],
      [["How much roof space do I need?", "எவ்வளவு கூரை இடம் தேவை?"], ["As a rough guide, 1 kW needs about 100 sq ft of shadow-free space. We check your roof at the site visit.", "பொதுவாக 1 kW-க்கு நிழல் இல்லாத சுமார் 100 சதுர அடி இடம் தேவை. தள ஆய்வில் உங்கள் கூரையைப் பார்ப்போம்."]],
      [["Will it work on cloudy or rainy days?", "மேகமூட்டம் அல்லது மழை நாட்களில் வேலை செய்யுமா?"], ["Yes, with lower output. Over a year the system is sized to cover your usage on average.", "ஆம், ஆனால் உற்பத்தி குறையும். ஆண்டு சராசரியில் உங்கள் பயன்பாட்டை ஈடுகட்டும் வகையில் அளவு தீர்மானிக்கப்படும்."]],
      [["Does solar work during a power cut?", "மின்தடையில் சோலார் வேலை செய்யுமா?"], ["A normal on-grid system switches off during a grid cut for safety. A hybrid system with a battery can keep selected loads running.", "சாதாரண ஆன்-கிரிட் சிஸ்டம் பாதுகாப்புக்காக மின்தடையில் நின்றுவிடும். பேட்டரி உள்ள ஹைப்ரிட் சிஸ்டம் தேர்ந்த சாதனங்களை இயக்கும்."]],
      [["How do I maintain the panels?", "பேனல்களை எப்படி பராமரிப்பது?"], ["Keep them clean of dust and bird droppings and keep shadows away. We tell you how at handover and stay reachable for service.", "தூசி, பறவை எச்சம் இல்லாமல் சுத்தமாக வைத்து, நிழல் விழாமல் பாருங்கள். ஒப்படைக்கும் போது சொல்லித் தருவோம், சேவைக்கும் தொடர்பில் இருப்போம்."]],
      [["How long do the panels last?", "பேனல்கள் எவ்வளவு காலம் நீடிக்கும்?"], ["Solar panels typically last 25 years or more, with slowly reducing output. Inverters usually need replacing sooner.", "சோலார் பேனல்கள் பொதுவாக 25 ஆண்டுகள் அல்லது அதற்கு மேல் நீடிக்கும், உற்பத்தி மெதுவாகக் குறையும். இன்வெர்ட்டர் விரைவில் மாற்ற வேண்டி வரலாம்."]]
    ].map(([q, a]) => `<details><summary>${t(q)}</summary><p>${t(a)}</p></details>`).join("") + `</div>`);

  C.contact = [
    sec("alt", head(["What happens next", "அடுத்து என்ன நடக்கும்"], ["From your message to a written quotation", "உங்கள் செய்தி முதல் விலைப்பட்டியல் வரை"], null) +
      steps([
        [["You send your details", "உங்கள் விவரங்களை அனுப்புங்கள்"], ["Fill the form, call, or message us on WhatsApp.", "படிவத்தை நிரப்புங்கள், அழையுங்கள் அல்லது வாட்ஸ்அப்பில் தெரிவியுங்கள்."]],
        [["We call to fix a time", "நேரம் முடிவு செய்ய அழைப்போம்"], ["We confirm a convenient time for the site visit.", "தள ஆய்வுக்கு வசதியான நேரத்தை உறுதி செய்வோம்."]],
        [["Free site visit", "இலவச தள ஆய்வு"], ["We check your roof, shadows and bills. No charge and no obligation.", "கூரை, நிழல், பில்களைப் பார்ப்போம். கட்டணம் இல்லை, கட்டாயமும் இல்லை."]],
        [["Written quotation", "எழுத்துப்பூர்வ விலைப்பட்டியல்"], ["You get the size, every item and the price in writing.", "அளவு, ஒவ்வொரு பொருள், விலை எல்லாம் எழுத்தில் கிடைக்கும்."]]
      ])),
    sec("", head(["Keep ready", "தயாராக வைத்திருங்கள்"], ["Things that help us give you a better answer", "சிறந்த பதில் தர உதவுபவை"], null) +
      ticks([["Your last EB bill, or a photo of it", "கடைசி EB பில் அல்லது அதன் புகைப்படம்"], ["A photo or short video of your roof", "கூரையின் புகைப்படம் அல்லது சிறு வீடியோ"], ["Your location or Google Maps pin", "உங்கள் இடம் அல்லது கூகுள் மேப் பின்"], ["The best time to call you", "அழைக்க சிறந்த நேரம்"]]))
  ].join("\n\n");


  const art = (id, eb, h, paras, extra) => sec(id.alt ? "alt" : "", head(eb, h, null) + paras.map(x => '<p class="muted cp-p">' + t(x) + '</p>').join("") + (extra || ""));
  C["rooftop-solar-tamil-nadu"] = [
    sec("", head(["The short version", "சுருக்கமாக"], ["Rooftop solar in Tamil Nadu, in plain words", "தமிழ்நாட்டில் ரூஃப்டாப் சோலார், எளிய வார்த்தைகளில்"], null) +
      '<p class="muted cp-p">' + t(["Tamil Nadu gets strong sunshine for most of the year, which makes a rooftop system a sensible way to cut a rising EB bill. Panels on your roof make power in the day, your home uses it first, and the extra goes to the TNEB grid through a net meter.", "தமிழ்நாட்டில் ஆண்டின் பெரும்பகுதி நல்ல வெயில் இருக்கும். அதனால் உயரும் EB பில்லைக் குறைக்க ரூஃப்டாப் சிஸ்டம் ஒரு நல்ல வழி. கூரையில் உள்ள பேனல்கள் பகலில் மின்சாரம் தயாரிக்கும், வீடு முதலில் அதைப் பயன்படுத்தும், மிச்சம் நெட் மீட்டர் வழியாக TNEB கிரிட்டுக்குச் செல்லும்."]) + '</p>' +
      ticks([["A 1 kW system makes about 4 units a day in good sun", "1 kW சிஸ்டம் நல்ல வெயிலில் நாளுக்கு சுமார் 4 யூனிட் தரும்"], ["It needs about 100 sq ft of shadow-free roof per kW", "ஒரு kW-க்கு நிழல் இல்லாத சுமார் 100 சதுர அடி கூரை தேவை"], ["Panels typically last 25 years or more", "பேனல்கள் பொதுவாக 25 ஆண்டுகள் அல்லது அதற்கு மேல் நீடிக்கும்"]])),
    sec("alt", head(["Cost", "செலவு"], ["What decides the solar system price?", "சோலார் சிஸ்டம் விலையை எது தீர்மானிக்கிறது?"], null) +
      '<p class="muted cp-p">' + t(["There is no single price, because no two roofs are the same. We give you a written quotation after a free site visit, listing every item. These are the things that move the number:", "எல்லா கூரைகளும் ஒன்றல்ல, அதனால் ஒரே விலை இல்லை. இலவச தள ஆய்வுக்குப் பிறகு ஒவ்வொரு பொருளையும் பட்டியலிட்ட எழுத்துப்பூர்வ விலைப்பட்டியல் தருவோம். விலையை மாற்றுபவை:"]) + '</p>' +
      cards([
        [["System size (kW)", "சிஸ்டம் அளவு (kW)"], ["A bigger system costs more but costs less per kW.", "பெரிய சிஸ்டம் மொத்தத்தில் அதிகம், ஆனால் ஒரு kW-க்கு குறைவு."]],
        [["Panels and inverter brand", "பேனல் மற்றும் இன்வெர்ட்டர் பிராண்ட்"], ["Better warranty and efficiency usually means a higher price.", "சிறந்த வாரண்டி, திறன் இருந்தால் விலை சற்று அதிகம்."]],
        [["Roof type and structure", "கூரை வகை மற்றும் ஸ்டாண்ட்"], ["Flat terrace, sheet roof and elevated structures are priced differently.", "மொட்டை மாடி, ஷீட் கூரை, உயர்த்திய ஸ்டாண்ட் ஆகியவற்றுக்கு விலை வேறுபடும்."]],
        [["Wiring distance and approvals", "வயரிங் தூரம் மற்றும் அனுமதிகள்"], ["Cable length and net metering work add to the job.", "கேபிள் நீளம், நெட் மீட்டரிங் வேலை ஆகியவை சேரும்."]]
      ]) + note(["We do not quote prices on this page, because a wrong number helps nobody. Ask for your written quotation.", "இந்தப் பக்கத்தில் விலை சொல்லவில்லை, தவறான எண் யாருக்கும் உதவாது. உங்கள் எழுத்துப்பூர்வ விலைப்பட்டியலைக் கேளுங்கள்."])),
    sec("", head(["Subsidy", "மானியம்"], ["How the PM Surya Ghar subsidy works", "PM சூர்யா கர் மானியம் எப்படி வேலை செய்கிறது"], null) +
      '<p class="muted cp-p">' + t(["Under the central government's PM Surya Ghar: Muft Bijli Yojana, eligible homes that install a rooftop system through a registered vendor can receive a subsidy, paid to the bank account after the system is commissioned. The amount depends on system size and the scheme rules in force at that time.", "மத்திய அரசின் PM சூர்யா கர்: முஃப்த் பிஜிலி யோஜனா திட்டத்தில், பதிவு பெற்ற விற்பனையாளர் மூலம் ரூஃப்டாப் சிஸ்டம் நிறுவும் தகுதியுள்ள வீடுகளுக்கு, சிஸ்டம் இயக்கப்பட்ட பிறகு வங்கிக் கணக்கில் மானியம் வரவு வைக்கப்படும். தொகை சிஸ்டம் அளவு மற்றும் அப்போதைய திட்ட விதிகளைப் பொறுத்தது."]) + '</p>' +
      steps([
        [["Register on the portal", "இணையதளத்தில் பதிவு"], ["With your state, electricity company and consumer number.", "உங்கள் மாநிலம், மின் நிறுவனம், நுகர்வோர் எண்ணுடன்."]],
        [["Apply and get approval", "விண்ணப்பம் மற்றும் ஒப்புதல்"], ["The distribution company approves the application.", "மின் விநியோக நிறுவனம் விண்ணப்பத்தை அங்கீகரிக்கும்."]],
        [["Installation and net meter", "நிறுவல் மற்றும் நெட் மீட்டர்"], ["We install, then the net meter is fitted and the plant inspected.", "நாங்கள் நிறுவுவோம், பிறகு நெட் மீட்டர் பொருத்தி ஆய்வு நடக்கும்."]],
        [["Subsidy in your bank", "வங்கியில் மானியம்"], ["After commissioning is confirmed on the portal.", "இயக்கம் இணையதளத்தில் உறுதியான பிறகு."]]
      ]) + note(["Subsidy amounts and eligibility can change. We confirm the current position in your written quotation.", "மானியத் தொகை, தகுதி மாறக்கூடும். தற்போதைய நிலையை உங்கள் விலைப்பட்டியலில் உறுதி செய்வோம்."])),
    sec("alt", head(["Savings", "சேமிப்பு"], ["How much can you save?", "எவ்வளவு சேமிக்கலாம்?"], null) +
      '<p class="muted cp-p">' + t(["Think in units, not rupees. If your home uses 300 units a month, a system sized near that usage makes close to the same number of units over a year, and those units are taken off your bill. The rupee saving depends on your slab and the tariff, which we cannot promise for years ahead.", "ரூபாயில் அல்ல, யூனிட்டில் யோசியுங்கள். உங்கள் வீடு மாதம் 300 யூனிட் பயன்படுத்தினால், அதற்கு நெருக்கமான அளவு சிஸ்டம் ஆண்டில் அதே அளவு யூனிட் தயாரித்து பில்லிலிருந்து கழிக்கும். ரூபாய் சேமிப்பு உங்கள் ஸ்லாப் மற்றும் கட்டணத்தைப் பொறுத்தது, வரும் ஆண்டுகளுக்கு அதை உறுதி கூற முடியாது."]) + '</p>' +
      ticks([["Daytime use gives the most direct saving", "பகலில் பயன்படுத்துவதே நேரடி சேமிப்பு"], ["Keep panels clean and shadow-free", "பேனல்களை சுத்தமாகவும் நிழல் இல்லாமலும் வைத்திருங்கள்"], ["Check generation on the inverter app", "இன்வெர்ட்டர் ஆப்பில் உற்பத்தியைப் பாருங்கள்"]]) +
      '<p class="cp-p"><a class="btn" href="/savings">' + t(["Try the savings calculator", "சேமிப்பு கணிப்பானை முயற்சிக்கவும்"]) + '</a></p>'),
    sec("", head(["How it works", "எப்படி வேலை செய்கிறது"], ["How does on-grid rooftop solar work?", "ஆன்-கிரிட் ரூஃப்டாப் சோலார் எப்படி வேலை செய்கிறது?"], null) +
      steps([
        [["Panels make DC power", "பேனல்கள் DC மின்சாரம் தயாரிக்கும்"], ["Sunlight on the panels creates direct current.", "பேனல்களில் படும் சூரிய ஒளி DC மின்சாரமாகும்."]],
        [["The inverter makes AC", "இன்வெர்ட்டர் AC ஆக மாற்றும்"], ["Your home runs on alternating current, so the inverter converts it.", "வீடு AC-யில் ஓடுவதால் இன்வெர்ட்டர் மாற்றும்."]],
        [["Your home uses it first", "வீடு முதலில் பயன்படுத்தும்"], ["Fans, lights, fridge and pumps take what they need.", "மின்விசிறி, விளக்கு, ஃப்ரிட்ஜ், பம்ப் தேவையானதை எடுக்கும்."]],
        [["Extra goes to the grid", "மிச்சம் கிரிட்டுக்கு"], ["The net meter counts it and credits you against units you draw later.", "நெட் மீட்டர் எண்ணி, பின்னர் நீங்கள் எடுக்கும் யூனிட்டுக்கு வரவு வைக்கும்."]]
      ])),
    sec("alt", head(["Choosing a system", "சிஸ்டம் தேர்வு"], ["On-grid vs hybrid vs off-grid", "ஆன்-கிரிட் vs ஹைப்ரிட் vs ஆஃப்-கிரிட்"], null) +
      '<div class="cp-table cp-table4"><div class="r h"><span>' + t(["Type", "வகை"]) + '</span><span>' + t(["Battery", "பேட்டரி"]) + '</span><span>' + t(["During a power cut", "மின்தடையில்"]) + '</span><span>' + t(["Best for", "யாருக்கு"]) + '</span></div>' +
      [[["On-grid", "ஆன்-கிரிட்"], ["No", "இல்லை"], ["Stops, for safety", "பாதுகாப்புக்காக நிற்கும்"], ["Most homes and businesses", "பெரும்பாலான வீடுகள், வணிகங்கள்"]], [["Hybrid", "ஹைப்ரிட்"], ["Yes", "ஆம்"], ["Selected loads keep running", "தேர்ந்த சாதனங்கள் ஓடும்"], ["Frequent power cuts", "அடிக்கடி மின்தடை"]], [["Off-grid", "ஆஃப்-கிரிட்"], ["Large bank", "பெரிய பேட்டரி"], ["Runs on its own", "தனியாக இயங்கும்"], ["No reliable grid", "நம்பகமான மின்சாரம் இல்லாத இடம்"]]].map(([a, b2, c2, d]) => '<div class="r"><span>' + t(a) + '</span><span>' + t(b2) + '</span><span>' + t(c2) + '</span><span>' + t(d) + '</span></div>').join("") + '</div>'),
    sec("", head(["Finance", "நிதி"], ["Can you install solar on a loan?", "கடனில் சோலார் நிறுவ முடியுமா?"], null) +
      '<p class="muted cp-p">' + t(["Some banks offer finance for rooftop solar, often together with the subsidy scheme. Terms differ by bank and change over time, so we do not quote rates here. Tell us at the site visit and we will tell you what paperwork a bank usually asks for.", "சில வங்கிகள் ரூஃப்டாப் சோலாருக்கு கடன் வழங்குகின்றன, பெரும்பாலும் மானியத் திட்டத்துடன் சேர்த்து. நிபந்தனைகள் வங்கிக்கு வங்கி மாறும், அதனால் வட்டி விகிதம் இங்கு சொல்லவில்லை. தள ஆய்வில் சொல்லுங்கள், வங்கி பொதுவாகக் கேட்கும் ஆவணங்களைச் சொல்வோம்."]) + '</p>'),
    sec("alt", head(["Getting started", "தொடங்குவது எப்படி"], ["Five steps to your own solar power", "உங்கள் சொந்த சோலார் மின்சாரத்துக்கு ஐந்து படிகள்"], null) +
      steps([
        [["Send your EB bill", "EB பில்லை அனுப்புங்கள்"], ["A photo on WhatsApp is enough to start.", "வாட்ஸ்அப்பில் ஒரு புகைப்படம் போதும்."]],
        [["Free site visit", "இலவச தள ஆய்வு"], ["We check roof, shadow and wiring.", "கூரை, நிழல், வயரிங்கைப் பார்ப்போம்."]],
        [["Written quotation", "எழுத்துப்பூர்வ விலைப்பட்டியல்"], ["Size, items and price in writing.", "அளவு, பொருட்கள், விலை எழுத்தில்."]],
        [["Installation", "நிறுவல்"], ["Our team installs and tests the system.", "எங்கள் குழு நிறுவி சோதிக்கும்."]],
        [["Net meter and subsidy", "நெட் மீட்டர் மற்றும் மானியம்"], ["We follow up until the meter is live and the subsidy is claimed.", "மீட்டர் இயங்கி மானியம் கோரப்படும் வரை பின்தொடர்வோம்."]]
      ])),
    cta(["Talk to a solar expert", "சோலார் நிபுணருடன் பேசுங்கள்"])
  ].join("\n\n");

  return C;
};
