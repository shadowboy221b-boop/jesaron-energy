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
  "Ready to power your home with the sun?": "சூரிய ஒளியில் உங்கள் வீட்டை இயக்க தயாரா?",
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
  "About": "எங்களைப் பற்றி",
  "About us": "எங்களைப் பற்றி",
  "Rooftop solar, explained simply": "ரூஃப்டாப் சோலார், எளிமையாக விளக்கம்",
  "Jesaron Energy helps homeowners switch to rooftop solar. We start with your EB bill and your roof, not with a sales pitch.": "ஜெசரோன் எனர்ஜி வீட்டு உரிமையாளர்கள் ரூஃப்டாப் சோலாருக்கு மாற உதவுகிறது. விற்பனைப் பேச்சில் அல்ல, உங்கள் EB பில்லிலும் மேற்கூரையிலும் தொடங்குகிறோம்.",
  "Every home gets a site visit, a system sized for its real usage, and a written quotation that lists every item. After installation we stay in touch for service and questions.": "ஒவ்வொரு வீட்டிற்கும் தள ஆய்வு, உண்மையான பயன்பாட்டிற்கு ஏற்ற அளவு, ஒவ்வொரு பொருளும் பட்டியலிடப்பட்ட எழுத்துப்பூர்வ விலைப்பட்டியல் கிடைக்கும். நிறுவலுக்குப் பிறகும் சேவைக்கும் கேள்விகளுக்கும் தொடர்பில் இருப்போம்.",
  "Free site visit and written quotation": "இலவச தள ஆய்வு மற்றும் எழுத்துப்பூர்வ விலைப்பட்டியல்",
  "Net metering and subsidy paperwork support": "நெட் மீட்டரிங் மற்றும் மானிய ஆவண உதவி",
  "Installation by our own team": "எங்கள் சொந்த குழுவே நிறுவும்",
  "Service and support after installation": "நிறுவலுக்குப் பிறகு சேவையும் ஆதரவும்",
  "Talk to us": "எங்களிடம் பேசுங்கள்",
  "What goes on your roof": "உங்கள் மேற்கூரையில் என்ன அமையும்",
  "Five parts, one working system": "ஐந்து பாகங்கள், ஒரே இயங்கும் சிஸ்டம்",
  "Knowing what you are buying makes it easy to compare quotations.": "என்ன வாங்குகிறீர்கள் என்று தெரிந்தால் விலைப்பட்டியல்களை ஒப்பிடுவது எளிது.",
  "Solar panels": "சோலார் பேனல்கள்",
  "Turn sunlight into electricity. We pick the panel type and wattage to suit your roof space and budget.": "சூரிய ஒளியை மின்சாரமாக மாற்றும். உங்கள் மேற்கூரை இடம் மற்றும் பட்ஜெட்டிற்கு ஏற்ற பேனல் வகை, வாட்டேஜ் தேர்வு செய்கிறோம்.",
  "Inverter": "இன்வெர்ட்டர்",
  "Converts the panel power into the power your home uses. It is the brain of the system and shows what you generate.": "பேனல் மின்சாரத்தை உங்கள் வீடு பயன்படுத்தும் மின்சாரமாக மாற்றும். இது சிஸ்டத்தின் மூளை; எவ்வளவு உற்பத்தி என்றும் காட்டும்.",
  "Mounting structure": "பொருத்தும் ஸ்டாண்ட்",
  "Rust-resistant frames hold the panels at the right tilt and stay firm in strong wind.": "துருப்பிடிக்காத ஃப்ரேம்கள் பேனல்களை சரியான சாய்வில் பிடித்து, பலத்த காற்றிலும் உறுதியாக நிற்கும்.",
  "Net meter": "நெட் மீட்டர்",
  "Counts the units you use and the units you send back, so you pay only for the difference.": "நீங்கள் பயன்படுத்தும் யூனிட்களையும் திருப்பி அனுப்பும் யூனிட்களையும் கணக்கிடும்; வித்தியாசத்திற்கு மட்டும் கட்டினால் போதும்.",
  "Wiring and protection": "வயரிங் மற்றும் பாதுகாப்பு",
  "Proper cables, earthing, MCBs and surge protection keep the system safe for your family.": "சரியான கேபிள், எர்த்திங், MCB மற்றும் சர்ஜ் பாதுகாப்பு உங்கள் குடும்பத்திற்கு சிஸ்டத்தை பாதுகாப்பாக வைக்கும்.",
  "Why go solar": "ஏன் சோலார்",
  "What your family gains": "உங்கள் குடும்பத்திற்கு கிடைக்கும் பலன்கள்",
  "Lower EB bills": "குறைந்த EB பில்",
  "Power you make on your roof is power you do not buy from the grid.": "உங்கள் மேற்கூரையில் தயாரிக்கும் மின்சாரத்தை கிரிட்டில் வாங்க வேண்டியதில்லை.",
  "Clean energy": "தூய்மையான ஆற்றல்",
  "Make electricity from the sun, with no fuel and no smoke.": "எரிபொருளும் புகையும் இல்லாமல் சூரியனிலிருந்து மின்சாரம் தயாரியுங்கள்.",
  "Long life, low upkeep": "நீண்ட ஆயுள், குறைந்த பராமரிப்பு",
  "Panels have no moving parts and typically last 25+ years.": "பேனல்களில் நகரும் பாகங்கள் இல்லை; பொதுவாக 25+ ஆண்டுகள் நீடிக்கும்.",
  "Steadier costs": "நிலையான செலவு",
  "Your own generation means less worry about future tariff changes.": "சொந்த உற்பத்தி இருப்பதால் எதிர்கால மின் கட்டண மாற்றங்களைப் பற்றி கவலை குறையும்.",
  "What is net metering?": "நெட் மீட்டரிங் என்றால் என்ன?",
  "Your meter counts the units you take from the grid and the units you send back. You pay only for the difference.": "கிரிட்டிலிருந்து எடுக்கும் யூனிட்களையும் திருப்பி அனுப்பும் யூனிட்களையும் உங்கள் மீட்டர் கணக்கிடும். வித்தியாசத்திற்கு மட்டும் கட்டுவீர்கள்.",
  "Do I need batteries?": "பேட்டரி தேவையா?",
  "Not for an on-grid system. Batteries are only needed for backup during power cuts, or for off-grid homes.": "ஆன்-கிரிட் சிஸ்டத்திற்கு தேவையில்லை. மின்வெட்டில் பேக்அப்புக்கோ ஆஃப்-கிரிட் வீடுகளுக்கோ மட்டும் பேட்டரி தேவை.",
  "Who handles the paperwork?": "ஆவண வேலைகளை யார் பார்ப்பார்கள்?",
  "We guide you through the EB net metering application and the subsidy portal, and tell you which documents to keep ready.": "EB நெட் மீட்டரிங் விண்ணப்பம் மற்றும் மானிய போர்ட்டலில் வழிகாட்டி, எந்த ஆவணங்களை தயாராக வைக்க வேண்டும் என்றும் சொல்வோம்.",
  "What about warranty?": "வாரண்டி பற்றி?",
  "Warranty depends on the panel and inverter brand. We list the exact terms in your quotation.": "வாரண்டி பேனல் மற்றும் இன்வெர்ட்டர் பிராண்டைப் பொறுத்தது. சரியான நிபந்தனைகளை உங்கள் விலைப்பட்டியலில் தருவோம்.",
  "Can flats and apartments use solar?": "ஃபிளாட், அபார்ட்மெண்டுகளில் சோலார் பயன்படுத்தலாமா?",
  "If you have access to your own roof or terrace, ask us. Rules differ from building to building.": "உங்களுக்கென்று மேற்கூரை அல்லது மாடி இருந்தால் கேளுங்கள். கட்டிடத்திற்கு கட்டிடம் விதிகள் மாறும்.",
  "Rooftop solar for homes. Honest sizing, clear quotation, support after installation.": "வீடுகளுக்கான ரூஃப்டாப் சோலார். நேர்மையான அளவீடு, தெளிவான விலைப்பட்டியல், நிறுவலுக்குப் பிறகும் ஆதரவு.",
  "Quick links": "விரைவு இணைப்புகள்",
  "Chat on WhatsApp": "வாட்ஸ்அப்பில் பேசுங்கள்",
  "Contact": "தொடர்புக்கு",
  "Solar for everyone": "அனைவருக்கும் சோலார்",
  "Solar for homes, businesses, industries and farms": "வீடுகள், வணிகங்கள், தொழிற்சாலைகள், பண்ணைகளுக்கான சோலார்",
  "Pick the segment that matches you. Each page explains what we do, who it suits and the common questions.": "உங்களுக்கு பொருந்தும் பிரிவைத் தேர்வு செய்யுங்கள். ஒவ்வொரு பக்கமும் நாங்கள் என்ன செய்கிறோம், யாருக்கு பொருந்தும், பொதுவான கேள்விகளை விளக்கும்.",
  "Residential Solar": "வீட்டு சோலார்",
  "Rooftop systems for houses and villas, with net metering and subsidy help.": "வீடுகள் மற்றும் வில்லாக்களுக்கு ரூஃப்டாப் சிஸ்டம்; நெட் மீட்டரிங் மற்றும் மானிய உதவியுடன்.",
  "Learn more": "மேலும் அறிக",
  "Commercial Solar": "வணிக சோலார்",
  "Shops, offices, schools and hospitals saving on daytime power.": "கடைகள், அலுவலகங்கள், பள்ளிகள், மருத்துவமனைகள் பகல் மின்சாரத்தில் சேமிக்கலாம்.",
  "Industrial Solar": "தொழிற்சாலை சோலார்",
  "Large rooftop and ground-mount systems for factories and warehouses.": "தொழிற்சாலை மற்றும் கிடங்குகளுக்கு பெரிய மேற்கூரை மற்றும் தரை சிஸ்டம்கள்.",
  "Agricultural Solar": "விவசாய சோலார்",
  "Solar pumps and farm power for borewells and fields.": "ஆழ்துளை கிணறு மற்றும் வயல்களுக்கு சோலார் பம்ப் மற்றும் பண்ணை மின்சாரம்.",
  "Expert services": "நிபுணர் சேவைகள்",
  "Plan it right, store it well": "சரியாக திட்டமிடுங்கள், நன்றாக சேமியுங்கள்",
  "Solar Consultation": "சோலார் ஆலோசனை",
  "An honest answer on whether solar suits you, before you spend.": "செலவு செய்யும் முன், சோலார் உங்களுக்கு பொருந்துமா என்ற நேர்மையான பதில்.",
  "Energy Consultation": "மின் ஆற்றல் ஆலோசனை",
  "Read your bills and find ways to use less power.": "பில்களைப் படித்து, குறைந்த மின்சாரம் பயன்படுத்தும் வழிகளைக் கண்டறிதல்.",
  "Solar System Design": "சோலார் சிஸ்டம் வடிவமைப்பு",
  "Layout, sizing, structure and protection planned on paper first.": "அமைப்பு, அளவு, ஸ்டாண்ட், பாதுகாப்பு ஆகியவை முதலில் காகிதத்தில் திட்டமிடப்படும்.",
  "Battery Energy Storage Systems": "பேட்டரி ஆற்றல் சேமிப்பு சிஸ்டம்",
  "Backup for power cuts and storage for hybrid and off-grid systems.": "மின்வெட்டுக்கு பேக்அப்; ஹைப்ரிட் மற்றும் ஆஃப்-கிரிட் சிஸ்டம்களுக்கு சேமிப்பு.",
  "Solar products": "சோலார் பொருட்கள்",
  "Parts we supply and install": "நாங்கள் வழங்கி நிறுவும் பாகங்கள்",
  "A solar system is only as good as its parts. Every item, brand and warranty is written in your quotation.": "சோலார் சிஸ்டம் அதன் பாகங்களின் தரத்தைப் பொறுத்தது. ஒவ்வொரு பொருள், பிராண்ட், வாரண்டியும் உங்கள் விலைப்பட்டியலில் எழுதப்படும்.",
  "Solar Modules": "சோலார் மாட்யூல்கள்",
  "Solar Inverters": "சோலார் இன்வெர்ட்டர்கள்",
  "Mounting Structures": "பொருத்தும் ஸ்டாண்ட்கள்",
  "Batteries & Storage": "பேட்டரிகள் & சேமிப்பு",
  "Solar Accessories": "சோலார் துணைப்பொருட்கள்",
  "See all products": "அனைத்து பொருட்களையும் பார்க்க",
  "Clean power, every day": "தினமும் தூய்மையான மின்சாரம்",
  "Solar Products": "சோலார் பொருட்கள்",
  "Home": "முகப்பு",
  "Rooftop solar for your home": "உங்கள் வீட்டிற்கான ரூஃப்டாப் சோலார்",
  "Cut your monthly EB bill with a rooftop solar system sized for your family's real usage. We handle the site visit, design, installation, net metering and subsidy paperwork.": "உங்கள் குடும்பத்தின் உண்மையான பயன்பாட்டிற்கு ஏற்ற ரூஃப்டாப் சோலார் மூலம் மாத EB பில்லைக் குறையுங்கள். தள ஆய்வு, வடிவமைப்பு, நிறுவல், நெட் மீட்டரிங், மானிய ஆவணங்கள் அனைத்தையும் நாங்கள் பார்த்துக்கொள்கிறோம்.",
  "What we do": "நாங்கள் என்ன செய்கிறோம்",
  "On-grid systems": "ஆன்-கிரிட் சிஸ்டம்கள்",
  "Solar runs your home in the daytime and extra units go to the grid through net metering. The lowest-cost way to save.": "பகலில் சோலார் உங்கள் வீட்டை இயக்கும்; மீதமுள்ள யூனிட்கள் நெட் மீட்டரிங் மூலம் கிரிட்டுக்குச் செல்லும். சேமிக்க குறைந்த செலவான வழி.",
  "Hybrid systems with battery": "பேட்டரியுடன் ஹைப்ரிட் சிஸ்டம்கள்",
  "Keep fans, lights and essentials running during power cuts while still saving on your bill.": "மின்வெட்டிலும் மின்விசிறி, விளக்கு போன்ற அத்தியாவசியங்கள் இயங்கும்; பில்லிலும் சேமிக்கலாம்.",
  "Elevated terrace structures": "உயர்த்தப்பட்ட மாடி ஸ்டாண்ட்கள்",
  "Raised structures keep your terrace usable for drying clothes and family use, while the panels sit above.": "பேனல்கள் மேலே இருக்க, துணி காய வைக்கவும் குடும்பத் தேவைக்கும் மாடி பயன்படும்படி உயர்த்திய ஸ்டாண்ட்.",
  "Subsidy and net metering help": "மானியம் மற்றும் நெட் மீட்டரிங் உதவி",
  "We guide you through the EB net metering application and the PM Surya Ghar subsidy portal.": "EB நெட் மீட்டரிங் விண்ணப்பம் மற்றும் பிஎம் சூர்யா கர் மானிய போர்ட்டலில் வழிகாட்டுவோம்.",
  "Who it suits": "யாருக்கு பொருந்தும்",
  "Independent houses with a concrete or sheet roof": "காங்கிரீட் அல்லது தகடு மேற்கூரை உள்ள தனி வீடுகள்",
  "Families who want to reduce a high monthly bill": "அதிக மாத பில்லைக் குறைக்க விரும்பும் குடும்பங்கள்",
  "Homes with frequent power cuts (hybrid)": "அடிக்கடி மின்வெட்டு உள்ள வீடுகள் (ஹைப்ரிட்)",
  "Villas and farmhouses with open terraces": "திறந்த மாடி உள்ள வில்லாக்கள் மற்றும் பண்ணை வீடுகள்",
  "How we work": "நாங்கள் எப்படி செயல்படுகிறோம்",
  "From first call to working system": "முதல் அழைப்பிலிருந்து இயங்கும் சிஸ்டம் வரை",
  "Site visit and study": "தள ஆய்வு மற்றும் மதிப்பீடு",
  "We check your roof or land, your bills and your goals.": "உங்கள் மேற்கூரை அல்லது நிலம், பில்கள், இலக்குகளைப் பார்ப்போம்.",
  "Design and quotation": "வடிவமைப்பு மற்றும் விலைப்பட்டியல்",
  "A system sized for your usage, with every item and price in writing.": "உங்கள் பயன்பாட்டிற்கு ஏற்ற சிஸ்டம்; ஒவ்வொரு பொருளும் விலையும் எழுத்தில்.",
  "Installation and approvals": "நிறுவல் மற்றும் அனுமதிகள்",
  "Our team installs, and we help with net metering or scheme paperwork.": "எங்கள் குழு நிறுவும்; நெட் மீட்டரிங் அல்லது திட்ட ஆவணங்களில் உதவுவோம்.",
  "Support and service": "ஆதரவு மற்றும் சேவை",
  "We stay reachable for questions and service.": "கேள்விகள் மற்றும் சேவைக்கு எப்போதும் தொடர்பில்.",
  "Common questions": "பொதுவான கேள்விகள்",
  "What size solar system does my house need?": "என் வீட்டிற்கு எந்த அளவு சோலார் சிஸ்டம் தேவை?",
  "As a rough guide, 1 kW makes about 120 units a month. Check the monthly units on your EB bill and divide by 120. We confirm the final size after the site visit.": "தோராயமாக 1 kW மாதம் சுமார் 120 யூனிட் தயாரிக்கும். EB பில்லில் மாத யூனிட்டை 120-ஆல் வகுத்துப் பாருங்கள். இறுதி அளவை தள ஆய்வுக்குப் பிறகு உறுதி செய்வோம்.",
  "Is there a subsidy for home solar?": "வீட்டு சோலாருக்கு மானியம் உண்டா?",
  "Eligible homes can apply under the central government's PM Surya Ghar scheme. Amounts and rules change, so we confirm the current details in your quotation.": "தகுதியுள்ள வீடுகள் மத்திய அரசின் பிஎம் சூர்யா கர் திட்டத்தில் விண்ணப்பிக்கலாம். தொகையும் விதிகளும் மாறும்; தற்போதைய விவரங்களை விலைப்பட்டியலில் உறுதி செய்வோம்.",
  "Our other services": "எங்கள் மற்ற சேவைகள்",
  "Tell us about your project": "உங்கள் திட்டத்தைப் பற்றி சொல்லுங்கள்",
  "Commercial solar that lowers your running cost": "இயக்கச் செலவைக் குறைக்கும் வணிக சோலார்",
  "Businesses use most of their power in the daytime, exactly when solar produces. We study your load and roof, design the system and install it with minimal disruption.": "வணிகங்கள் பெரும்பாலான மின்சாரத்தை பகலில் பயன்படுத்துகின்றன; சோலார் உற்பத்தி செய்வதும் அப்போதுதான். உங்கள் மின் தேவையையும் மேற்கூரையையும் ஆய்வு செய்து, குறைந்த இடையூறுடன் நிறுவுகிறோம்.",
  "Load and bill study": "மின் தேவை மற்றும் பில் ஆய்வு",
  "We read your recent EB bills and connected load so the system is sized properly.": "சமீபத்திய EB பில்கள் மற்றும் இணைக்கப்பட்ட தேவையைப் படித்து, சிஸ்டத்தை சரியாக அளவிடுகிறோம்.",
  "Rooftop and shed systems": "மேற்கூரை மற்றும் ஷெட் சிஸ்டம்கள்",
  "Systems for concrete roofs, metal sheds and open terraces, with structures suited to each.": "காங்கிரீட் மேற்கூரை, உலோக ஷெட், திறந்த மாடிக்கு ஏற்ற ஸ்டாண்டுகளுடன் சிஸ்டம்கள்.",
  "Generation monitoring": "உற்பத்தி கண்காணிப்பு",
  "Track daily generation so you can see the savings and spot problems early.": "தினசரி உற்பத்தியைக் கண்காணித்து சேமிப்பைப் பார்க்கவும், பிரச்சனைகளை முன்னதாகவே கண்டறியவும்.",
  "Net metering and approvals": "நெட் மீட்டரிங் மற்றும் அனுமதிகள்",
  "We prepare the documents for the EB application and follow it up with you.": "EB விண்ணப்பத்திற்கான ஆவணங்களைத் தயாரித்து, உங்களுடன் சேர்ந்து பின்தொடர்வோம்.",
  "Shops, showrooms and offices": "கடைகள், ஷோரூம்கள் மற்றும் அலுவலகங்கள்",
  "Schools, colleges and hospitals": "பள்ளிகள், கல்லூரிகள் மற்றும் மருத்துவமனைகள்",
  "Hotels, restaurants and function halls": "ஹோட்டல்கள், உணவகங்கள் மற்றும் திருமண மண்டபங்கள்",
  "Apartment common areas and clubs": "அபார்ட்மெண்ட் பொது இடங்கள் மற்றும் கிளப்புகள்",
  "Does solar suit my business?": "என் தொழிலுக்கு சோலார் பொருந்துமா?",
  "If you use power in the daytime and have a shadow-free roof or open space, usually yes. We confirm with a free site visit and a bill study.": "பகலில் மின்சாரம் பயன்படுத்தி, நிழலில்லா மேற்கூரை அல்லது திறந்த இடம் இருந்தால் பெரும்பாலும் பொருந்தும். இலவச தள ஆய்வு மற்றும் பில் ஆய்வுடன் உறுதி செய்வோம்.",
  "How much roof space is needed?": "எவ்வளவு மேற்கூரை இடம் தேவை?",
  "Roughly 100 sq ft of shadow-free space per kW, so a 20 kW system needs about 2,000 sq ft.": "ஒரு kW-க்கு சுமார் 100 சதுர அடி நிழலில்லா இடம் தேவை; 20 kW சிஸ்டத்திற்கு சுமார் 2,000 சதுர அடி.",
  "Industrial solar for factories and warehouses": "தொழிற்சாலை மற்றும் கிடங்குகளுக்கான சோலார்",
  "Large roofs and steady daytime loads make industry a strong fit for solar. We design for your connected load, working schedule and safety needs.": "பெரிய மேற்கூரைகளும் நிலையான பகல் நேர மின் தேவையும் தொழிற்சாலைக்கு சோலாரை பொருத்தமாக்குகின்றன. உங்கள் இணைப்பு தேவை, வேலை நேரம், பாதுகாப்பு தேவைகளுக்கு ஏற்ப வடிவமைக்கிறோம்.",
  "Large rooftop systems": "பெரிய மேற்கூரை சிஸ்டம்கள்",
  "Systems on factory sheds, warehouses and cold-storage roofs, with structures built for the roof type.": "தொழிற்சாலை ஷெட், கிடங்கு, குளிர்பதன கிடங்கு மேற்கூரைகளுக்கு ஏற்ற ஸ்டாண்டுகளுடன் சிஸ்டம்கள்.",
  "Ground-mount systems": "தரையில் நிறுவும் சிஸ்டம்கள்",
  "Where roofs are limited, open land can host a ground-mounted array.": "மேற்கூரை குறைவாக இருந்தால், திறந்த நிலத்தில் தரை ஸ்டாண்டில் பேனல்களை அமைக்கலாம்.",
  "Engineering and safety": "பொறியியல் மற்றும் பாதுகாப்பு",
  "String design, cable sizing, earthing and protection are planned and documented before work starts.": "வேலை தொடங்கும் முன் ஸ்ட்ரிங் வடிவமைப்பு, கேபிள் அளவு, எர்த்திங், பாதுகாப்பு ஆகியவை திட்டமிட்டு ஆவணப்படுத்தப்படும்.",
  "Planned installation": "திட்டமிட்ட நிறுவல்",
  "We schedule the work to avoid stopping your production.": "உங்கள் உற்பத்தி நிற்காதபடி வேலையை திட்டமிடுகிறோம்.",
  "Manufacturing units and mills": "உற்பத்தி நிறுவனங்கள் மற்றும் ஆலைகள்",
  "Warehouses and cold storage": "கிடங்குகள் மற்றும் குளிர்பதன கிடங்குகள்",
  "Engineering and food processing plants": "பொறியியல் மற்றும் உணவு பதப்படுத்தும் ஆலைகள்",
  "Companies with high daytime power use": "பகலில் அதிக மின்சாரம் பயன்படுத்தும் நிறுவனங்கள்",
  "Can solar run my entire factory?": "சோலார் என் தொழிற்சாலை முழுவதையும் இயக்குமா?",
  "Solar usually offsets a large part of daytime use. Night loads and backup still need the grid or other sources, so we size to your load pattern.": "சோலார் பொதுவாக பகல் பயன்பாட்டின் பெரும்பகுதியை ஈடுசெய்யும். இரவு தேவைக்கும் பேக்அப்புக்கும் கிரிட் அல்லது வேறு மூலம் தேவை; உங்கள் தேவை முறைக்கு ஏற்ப அளவிடுகிறோம்.",
  "How long does an industrial installation take?": "தொழிற்சாலை நிறுவ எவ்வளவு நேரம் ஆகும்?",
  "It depends on size and approvals. We give a timeline in the quotation after studying your site.": "அளவு மற்றும் அனுமதிகளைப் பொறுத்தது. உங்கள் இடத்தை ஆய்வு செய்தபின் விலைப்பட்டியலில் கால அட்டவணை தருவோம்.",
  "Solar power for farms and borewells": "பண்ணைகள் மற்றும் ஆழ்துளை கிணறுகளுக்கான சோலார்",
  "Pumping water is a big power cost for farmers. Solar pumps and farm power systems run on daylight, when you need the water most.": "நீர் இறைப்பது விவசாயிகளுக்கு பெரிய மின் செலவு. சோலார் பம்ப் மற்றும் பண்ணை மின் சிஸ்டம்கள் பகல் வெளிச்சத்தில் இயங்கும்; தண்ணீர் அதிகம் தேவைப்படும் நேரமும் அதுவே.",
  "Solar water pumping": "சோலார் நீர் இறைப்பு",
  "Pump sets driven by solar panels for borewells, wells and farm ponds, sized to your water need.": "ஆழ்துளை கிணறு, கிணறு, பண்ணைக் குட்டைக்கு சோலார் பேனல்களால் இயங்கும் பம்ப், உங்கள் நீர் தேவைக்கு ஏற்ற அளவில்.",
  "Farm power": "பண்ணை மின்சாரம்",
  "Power for lighting, fencing, cold rooms and small processing units.": "விளக்கு, வேலி, குளிர் அறை, சிறு பதப்படுத்தும் அலகுகளுக்கு மின்சாரம்.",
  "Diesel replacement": "டீசலுக்கு மாற்று",
  "Replace diesel pump sets and reduce fuel cost and noise.": "டீசல் பம்ப் செட்களை மாற்றி எரிபொருள் செலவையும் சத்தத்தையும் குறையுங்கள்.",
  "Scheme guidance": "திட்ட வழிகாட்டுதல்",
  "Government schemes such as PM-KUSUM may support farmers. We guide you on eligibility and paperwork.": "பிஎம்-குசும் போன்ற அரசு திட்டங்கள் விவசாயிகளுக்கு உதவலாம். தகுதி மற்றும் ஆவணங்களில் வழிகாட்டுவோம்.",
  "Farmers with borewells or open wells": "ஆழ்துளை அல்லது திறந்த கிணறு உள்ள விவசாயிகள்",
  "Orchards, plantations and nurseries": "தோட்டங்கள், தோப்புகள் மற்றும் நாற்றங்கால்கள்",
  "Poultry and dairy farms": "கோழி மற்றும் பால் பண்ணைகள்",
  "Small agro-processing units": "சிறு வேளாண் பதப்படுத்தும் அலகுகள்",
  "Can a solar pump work without an EB connection?": "EB இணைப்பு இல்லாமல் சோலார் பம்ப் வேலை செய்யுமா?",
  "Yes. A solar pump runs directly on solar power, so it works where grid supply is poor or unavailable.": "ஆம். சோலார் பம்ப் நேரடியாக சோலார் மின்சாரத்தில் இயங்கும்; கிரிட் மின்சாரம் மோசமாக அல்லது இல்லாத இடங்களிலும் வேலை செய்யும்.",
  "Is there a subsidy for solar pumps?": "சோலார் பம்புகளுக்கு மானியம் உண்டா?",
  "Schemes like PM-KUSUM exist, but availability and rules vary by state and time. We check what applies to you.": "பிஎம்-குசும் போன்ற திட்டங்கள் உள்ளன; ஆனால் கிடைப்பதும் விதிகளும் மாநிலம் மற்றும் காலத்திற்கு ஏற்ப மாறும். உங்களுக்கு எது பொருந்தும் என்று பார்ப்போம்.",
  "Solar consultation and system design": "சோலார் ஆலோசனை மற்றும் சிஸ்டம் வடிவமைப்பு",
  "Before you buy, know what size you need, what it costs and what you will save. We study your usage and design the system on paper first.": "வாங்குவதற்கு முன் உங்களுக்கு என்ன அளவு தேவை, செலவு எவ்வளவு, எவ்வளவு சேமிப்பு என்று தெரிந்துகொள்ளுங்கள். உங்கள் பயன்பாட்டை ஆய்வு செய்து, முதலில் காகிதத்தில் சிஸ்டத்தை வடிவமைக்கிறோம்.",
  "Solar consultation": "சோலார் ஆலோசனை",
  "Is solar right for you? We check your roof, shade, budget and goals and give an honest answer.": "சோலார் உங்களுக்கு சரியா? மேற்கூரை, நிழல், பட்ஜெட், இலக்குகளைப் பார்த்து நேர்மையான பதில் தருவோம்.",
  "Energy consultation": "மின் ஆற்றல் ஆலோசனை",
  "We read your bills and usage pattern and suggest ways to cut consumption along with solar.": "பில்களையும் பயன்பாட்டு முறையையும் படித்து, சோலாருடன் மின் பயன்பாட்டைக் குறைக்கும் வழிகளைச் சொல்வோம்.",
  "Solar system design": "சோலார் சிஸ்டம் வடிவமைப்பு",
  "Panel layout, string and inverter sizing, structure design, cable and earthing plan, and a single-line diagram.": "பேனல் அமைப்பு, ஸ்ட்ரிங் மற்றும் இன்வெர்ட்டர் அளவு, ஸ்டாண்ட் வடிவமைப்பு, கேபிள் மற்றும் எர்த்திங் திட்டம், சிங்கிள்-லைன் வரைபடம்.",
  "A clear estimate of generation and bill reduction in your written quotation.": "உற்பத்தி மற்றும் பில் குறைப்பின் தெளிவான மதிப்பீடு உங்கள் எழுத்துப்பூர்வ விலைப்பட்டியலில்.",
  "Who it helps": "யாருக்கு உதவும்",
  "Owners comparing several quotations": "பல விலைப்பட்டியல்களை ஒப்பிடும் உரிமையாளர்கள்",
  "Businesses planning a large rooftop": "பெரிய மேற்கூரை திட்டமிடும் வணிகங்கள்",
  "Builders and architects planning new buildings": "புதிய கட்டிடம் திட்டமிடும் கட்டுநர்கள் மற்றும் கட்டிடக் கலைஞர்கள்",
  "Anyone unsure whether solar will work for them": "சோலார் தனக்கு பொருந்துமா என்று தெரியாதவர்கள்",
  "Is the consultation free?": "ஆலோசனை இலவசமா?",
  "The first site visit and quotation are free. Detailed design for large projects is discussed with you upfront.": "முதல் தள ஆய்வும் விலைப்பட்டியலும் இலவசம். பெரிய திட்டங்களுக்கான விரிவான வடிவமைப்பு பற்றி முன்கூட்டியே பேசுவோம்.",
  "What do I need to share?": "நான் என்ன பகிர வேண்டும்?",
  "Your last 12 EB bills if you have them, photos or a plan of the roof, and your contact details.": "உங்களிடம் இருந்தால் கடந்த 12 EB பில்கள், மேற்கூரையின் புகைப்படங்கள் அல்லது வரைபடம், உங்கள் தொடர்பு விவரங்கள்.",
  "Battery energy storage for backup and independence": "பேக்அப் மற்றும் சுயசார்புக்கான பேட்டரி ஆற்றல் சேமிப்பு",
  "A battery stores your solar power for the evening and for power cuts. We size the battery to the loads you want to keep running.": "பேட்டரி உங்கள் சோலார் மின்சாரத்தை மாலைக்கும் மின்வெட்டுக்கும் சேமிக்கும். நீங்கள் இயங்க வைக்க விரும்பும் சாதனங்களுக்கு ஏற்ப பேட்டரியை அளவிடுகிறோம்.",
  "Home backup": "வீட்டு பேக்அப்",
  "Run fans, lights, Wi-Fi, fridge and chosen loads during power cuts.": "மின்வெட்டில் மின்விசிறி, விளக்கு, வை-ஃபை, ஃபிரிட்ஜ் மற்றும் தேர்வு செய்த சாதனங்களை இயக்கலாம்.",
  "Hybrid solar and battery": "சோலார் மற்றும் பேட்டரி ஹைப்ரிட்",
  "Solar charges the battery in the day and supports the home at night.": "பகலில் சோலார் பேட்டரியை சார்ஜ் செய்யும்; இரவில் வீட்டிற்கு உதவும்.",
  "Business backup": "வணிக பேக்அப்",
  "Keep billing systems, lights, cold storage or key machines running.": "பில்லிங் சிஸ்டம், விளக்கு, குளிர்பதனம் அல்லது முக்கிய இயந்திரங்கள் நிற்காமல் இயங்கும்.",
  "Off-grid storage": "ஆஃப்-கிரிட் சேமிப்பு",
  "Batteries sized for farms and remote sites without reliable grid power.": "நம்பகமான கிரிட் மின்சாரம் இல்லாத பண்ணைகள் மற்றும் தொலைதூர இடங்களுக்கு ஏற்ற பேட்டரிகள்.",
  "Areas with frequent power cuts": "அடிக்கடி மின்வெட்டு உள்ள பகுதிகள்",
  "Families who work or study from home": "வீட்டிலிருந்து வேலை அல்லது படிப்பவர்கள்",
  "Shops and clinics that cannot stop": "நிற்க முடியாத கடைகள் மற்றும் கிளினிக்குகள்",
  "Off-grid and remote sites": "ஆஃப்-கிரிட் மற்றும் தொலைதூர இடங்கள்",
  "How long will a battery run my home?": "பேட்டரி என் வீட்டை எவ்வளவு நேரம் இயக்கும்?",
  "It depends on the battery size and what you connect. We size it to the backup hours you want.": "பேட்டரியின் அளவையும் இணைக்கும் சாதனங்களையும் பொறுத்தது. நீங்கள் விரும்பும் பேக்அப் நேரத்திற்கு ஏற்ப அளவிடுகிறோம்.",
  "Which battery type is used?": "எந்த வகை பேட்டரி பயன்படுத்தப்படுகிறது?",
  "Lithium batteries are common today, and lead-acid is also available. We recommend by your budget and use, and list the make in your quotation.": "இன்று லித்தியம் பேட்டரிகள் பொதுவானவை; லெட்-ஆசிட் பேட்டரிகளும் கிடைக்கும். பட்ஜெட் மற்றும் பயன்பாட்டிற்கு ஏற்ப பரிந்துரைத்து, பிராண்டை விலைப்பட்டியலில் தருவோம்.",
  "Solar products we supply and install": "நாங்கள் வழங்கி நிறுவும் சோலார் பொருட்கள்",
  "A solar system is only as good as its parts. We supply the full set and tell you what each item is and why we chose it.": "சோலார் சிஸ்டம் அதன் பாகங்களின் தரத்தைப் பொறுத்தது. முழு தொகுப்பையும் வழங்கி, ஒவ்வொன்றும் என்ன, ஏன் தேர்வு செய்தோம் என்று சொல்வோம்.",
  "Mono-crystalline panels in the wattage that fits your roof. Bifacial and high-efficiency options where they make sense.": "உங்கள் மேற்கூரைக்கு ஏற்ற வாட்டேஜில் மோனோ-கிரிஸ்டலைன் பேனல்கள். பொருத்தமான இடங்களில் பைஃபேசியல் மற்றும் உயர்-திறன் தேர்வுகள்.",
  "On-grid, hybrid and off-grid inverters with monitoring so you can see your generation.": "உற்பத்தியைப் பார்க்க கண்காணிப்புடன் ஆன்-கிரிட், ஹைப்ரிட், ஆஃப்-கிரிட் இன்வெர்ட்டர்கள்.",
  "Hot-dip galvanised and powder-coated structures, from flat-roof frames to raised terrace structures.": "ஹாட்-டிப் கால்வனைஸ்டு மற்றும் பவுடர் கோட் ஸ்டாண்ட்கள்; தட்டை மேற்கூரை ஃப்ரேம் முதல் உயர்த்திய மாடி ஸ்டாண்ட் வரை.",
  "Lithium and lead-acid batteries for backup and hybrid systems.": "பேக்அப் மற்றும் ஹைப்ரிட் சிஸ்டம்களுக்கு லித்தியம் மற்றும் லெட்-ஆசிட் பேட்டரிகள்.",
  "Cables, connectors, DC and AC protection, earthing kits and monitoring devices.": "கேபிள், கனெக்டர், DC மற்றும் AC பாதுகாப்பு, எர்த்திங் கிட், கண்காணிப்பு கருவிகள்.",
  "Why the parts matter": "பாகங்கள் ஏன் முக்கியம்",
  "Right size for your load": "உங்கள் தேவைக்கு ஏற்ற அளவு",
  "Safe protection and earthing": "பாதுகாப்பான பாதுகாப்பு மற்றும் எர்த்திங்",
  "A clear list of every item in your quotation": "விலைப்பட்டியலில் ஒவ்வொரு பொருளின் தெளிவான பட்டியல்",
  "Brand and warranty terms written down": "பிராண்ட் மற்றும் வாரண்டி நிபந்தனைகள் எழுத்தில்",
  "Which brands do you use?": "எந்த பிராண்டுகளைப் பயன்படுத்துகிறீர்கள்?",
  "We list the exact brand, model and warranty of every item in your quotation. Ask us for options at different budgets.": "ஒவ்வொரு பொருளின் பிராண்ட், மாடல், வாரண்டியை உங்கள் விலைப்பட்டியலில் தருவோம். வெவ்வேறு பட்ஜெட்டுக்கான தேர்வுகளைக் கேளுங்கள்.",
  "What is a raised terrace structure?": "உயர்த்திய மாடி ஸ்டாண்ட் என்றால் என்ன?",
  "A tall structure that holds panels above your terrace. It keeps the floor usable and also gives shade.": "மாடிக்கு மேலே பேனல்களைத் தாங்கும் உயரமான ஸ்டாண்ட். தரைப்பகுதியை பயன்படுத்தவும், நிழல் கிடைக்கவும் உதவும்.",
  "Solutions": "தீர்வுகள்",
  "Products": "பொருட்கள்",
  "Services": "சேவைகள்",
  "System Design": "சிஸ்டம் வடிவமைப்பு",
  "Battery Storage": "பேட்டரி சேமிப்பு",
  "Jesaron Energy designs, supplies and installs solar for homes, businesses, industries and farms. We visit your site, size the system for your real usage, and give you a clear written quotation.": "ஜெசரோன் எனர்ஜி வீடுகள், வணிகங்கள், தொழிற்சாலைகள், பண்ணைகளுக்கான சோலாரை வடிவமைத்து, வழங்கி, நிறுவுகிறது. உங்கள் இடத்திற்கு வந்து, உண்மையான பயன்பாட்டிற்கு ஏற்ற அளவை முடிவு செய்து, தெளிவான எழுத்துப்பூர்வ விலைப்பட்டியல் தருகிறோம்.",
  "Jesaron Energy designs and installs solar for homes, businesses, industries and farms. We start with your bill and your site, not with a sales pitch.": "ஜெசரோன் எனர்ஜி வீடுகள், வணிகங்கள், தொழிற்சாலைகள், பண்ணைகளுக்கு சோலாரை வடிவமைத்து நிறுவுகிறது. விற்பனைப் பேச்சில் அல்ல, உங்கள் பில்லிலும் இடத்திலும் தொடங்குகிறோம்.",
  "Every project gets a site visit, a system sized for its real usage, and a written quotation that lists every item. After installation we stay in touch for service and questions.": "ஒவ்வொரு திட்டத்திற்கும் தள ஆய்வு, உண்மையான பயன்பாட்டிற்கு ஏற்ற அளவு, ஒவ்வொரு பொருளும் பட்டியலிடப்பட்ட எழுத்துப்பூர்வ விலைப்பட்டியல் கிடைக்கும். நிறுவலுக்குப் பிறகும் சேவைக்கும் கேள்விகளுக்கும் தொடர்பில் இருப்போம்.",
  "Elevated terrace structure during installation": "நிறுவலின் போது உயர்த்திய மாடி ஸ்டாண்ட்",
  "Address": "முகவரி",
  "Call us": "அழைக்க",
  "4/783-H, Suresh Complex, VOC Nagar, Suthamalli Vilakku, Tirunelveli - 627604": "4/783-H, சுரேஷ் காம்ப்ளக்ஸ், வி.ஓ.சி நகர், சுத்தமல்லி விலக்கு, திருநெல்வேலி - 627604",
  "Tirunelveli, Tamil Nadu": "திருநெல்வேலி, தமிழ்நாடு",
  "Our promise": "எங்கள் உறுதி",
  "Your Power.": "உங்கள் மின்சாரம்.",
  "Our Promise.": "எங்கள் உறுதி.",
  "Honest sizing. Clear quotation. Support after installation.": "நேர்மையான அளவீடு. தெளிவான விலைப்பட்டியல். நிறுவலுக்குப் பிறகும் ஆதரவு.",
  "Theme colour": "தீம் நிறம்",
  "Roof, shade and budget check": "மேற்கூரை, நிழல், பட்ஜெட் ஆய்வு",
  "A clear yes or no on solar": "சோலார் பொருந்துமா என்ற தெளிவான பதில்",
  "A written savings estimate": "எழுத்துப்பூர்வ சேமிப்பு மதிப்பீடு",
  "Read 12 months of bills": "12 மாத பில்களைப் படித்தல்",
  "Find where power is wasted": "மின்சாரம் வீணாகும் இடங்களைக் கண்டறிதல்",
  "Cut use before you size solar": "சோலார் அளவிடும் முன் பயன்பாட்டைக் குறைத்தல்",
  "Panel layout and string design": "பேனல் அமைப்பு மற்றும் ஸ்ட்ரிங் வடிவமைப்பு",
  "Structure, cable and earthing plan": "ஸ்டாண்ட், கேபிள், எர்த்திங் திட்டம்",
  "Single-line diagram for approvals": "அனுமதிக்கான சிங்கிள்-லைன் வரைபடம்",
  "Backup sized to your loads": "உங்கள் சாதனங்களுக்கு ஏற்ற பேக்அப்",
  "Lithium or lead-acid options": "லித்தியம் அல்லது லெட்-ஆசிட் தேர்வுகள்",
  "Hybrid and off-grid ready": "ஹைப்ரிட் மற்றும் ஆஃப்-கிரிட்டுக்கு தயார்",
  "Before solar": "சோலாருக்கு முன்",
  "After solar": "சோலாருக்கு பின்",
  "Cannot find your answer? Ask us on WhatsApp or book a free site visit.": "பதில் கிடைக்கவில்லையா? வாட்ஸ்அப்பில் கேளுங்கள் அல்லது இலவச தள ஆய்வை பதிவு செய்யுங்கள்.",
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
    document.title = tamil ? (document.documentElement.dataset.titleTa || TA_TITLE) : EN_TITLE;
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
