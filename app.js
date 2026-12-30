/**
 * Interactive logic: EN/HI bilingual toggle, scroll progress, reveals,
 * eligibility checker, 5 WB Target Districts filter, Live Street View switcher,
 * privacy-safe Lead Form + CSV export matching MOBILISATION_LEADS.
 */
const WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbzbga3_g4KSXjp-W1ihJuBpzBvVTp-2OxWly9WNcDB8CcPZ_V-5lraoBQib20s6tuQn/exec";
const STORAGE_KEY = "ddugky_wb_leads_v1";

const I18N = {
  en: {
    nav_sub: "Balai Gachh · 5 Districts",
    nav_program: "Program",
    nav_eligibility: "Eligibility",
    nav_locations: "5 Districts",
    nav_streetview: "Street View",
    nav_faq: "FAQ",
    nav_cta: "Apply Free",
    hero_badge: "New Batch Enrolling · 5 WB Target Districts",
    hero_title: 'Build Your Career With Free Residential <span class="accent-text">GSA</span> Training',
    hero_desc: "Scroll down to fly live from NASA satellite orbit straight into our Balai Gachh center building (WB 735135) — free training, hostel, meals, uniform, and placement guidance.",
    hero_cta_primary: "Register Interest Free",
    hero_cta_map: "See Building & Street View",
    hero_cta_secondary: "Check Eligibility",
    vid_badge: "DDU-GKY · North Bengal Film",
    vid_sound_on: "Sound On",
    vid_sound_off: "Mute Audio",
    hl_fee: "Training & Hostel Fee",
    hl_age: "Eligible Age Group (Yrs)",
    hl_districts: "WB Target Districts",
    scroll_hint: "Scroll to zoom from space to center building",
    prog_kicker: "01 · What You Get",
    prog_title: 'Everything Covered Under the <span class="accent-text">GSA</span> Residential Batch',
    prog_desc: "Designed so rural youth can focus completely on skills, discipline, and job readiness without financial burden.",
    f1_t: "100% Free Skill Training",
    f1_d: "Industry-aligned GSA curriculum combining classroom instruction, soft skills, and practical sessions.",
    f2_t: "Free Residential Hostel",
    f2_d: "Safe residential hostel facility with structured daily routines, attendance tracking, and warden support.",
    f3_t: "Daily Meals Included",
    f3_d: "Balanced daily meals throughout the residential training period at zero cost to trainees.",
    f4_t: "Uniform & Study Kit",
    f4_d: "Training materials, learning guides, and uniform support provided upon batch onboarding.",
    f5_t: "Recognized Certification",
    f5_d: "Assessment and certification support subject to completing training and attendance requirements.",
    f6_t: "Placement Guidance",
    f6_d: "Interview preparation, career counselling, and job placement assistance after course completion.",
    elig_kicker: "02 · Quick Self-Check",
    elig_title: 'Check If You Are <span class="info-text">Eligible</span> in 10 Seconds',
    elig_desc: "Answer three quick questions below before submitting your enquiry. Final verification happens offline during counselling.",
    eq1: "1. Is your age between 18 and 35 years?",
    eq2: "2. Are you from Alipurduar, Cooch Behar, Malda, Uttar Dinajpur, or Darjeeling (WB)?",
    eq3: "3. Do you have basic ID & education documents ready for counselling?",
    yes: "Yes",
    no: "No",
    collecting: "Still Collecting",
    elig_prompt: "Select your answers above to see your readiness status.",
    elig_ok: "Great match! You look eligible — submit the free enquiry form below so our counsellor can call within 24 hours.",
    elig_warn: "Please register below anyway — our counsellor will verify your exact eligibility and guide you on missing documents.",
    jour_kicker: "03 · Admission Journey",
    jour_title: 'Four Simple Steps to Join the <span class="accent-text">First Batch</span>',
    jour_desc: "Transparent, paper-light onboarding — zero fees, zero Aadhaar uploaded online.",
    s1_t: "Online Enquiry",
    s1_d: "Submit only your name, mobile number, age, district, and qualification below.",
    s2_t: "Free Counselling Call",
    s2_d: "Our West Bengal mobilisation team calls within 24 hours to explain batch and hostel details.",
    s3_t: "Offline Document Check",
    s3_d: "Bring original ID, ration/family proof, and marksheet directly to the counselling camp.",
    s4_t: "Batch & Hostel Join",
    s4_d: "Complete onboarding at Balai Gachh center, receive your bed & kit, and start learning.",
    loc_kicker: "04 · Student Intake Area",
    loc_title: '5 Target Districts Across <span class="info-text">North Bengal</span>',
    loc_desc: "Per the official DDU-GKY West Bengal Target Area map, rural youth from these 5 districts can apply for our residential batch.",
    loc_all: "All 5 Districts",
    d_alipurduar: "Alipurduar",
    d_coochbehar: "Cooch Behar",
    d_malda: "Malda",
    d_uttardinajpur: "Uttar Dinajpur",
    d_darjeeling: "Darjeeling (incl. Siliguri)",
    d_darjeeling_short: "Darjeeling",
    form_kicker: "05 · Register Free",
    form_title: 'Reserve Your Seat for <span class="accent-text">Counselling</span>',
    form_desc: "No Aadhaar number is collected online. Documents are verified strictly in person during counselling.",
    lbl_name: "Candidate Full Name",
    lbl_phone: "Mobile Number (10 digits)",
    lbl_age: "Age (Years)",
    lbl_gender: "Gender",
    lbl_district: "Target District",
    lbl_block: "Block / Area",
    lbl_qual: "Highest Qualification",
    lbl_interest: "Preferred Area",
    opt_select: "Select",
    opt_select_dist: "Select District First",
    opt_female: "Female",
    opt_male: "Male",
    opt_other: "Other",
    opt_q8: "8th Pass",
    opt_q10: "10th Pass",
    opt_q12: "12th Pass",
    opt_qgrad: "Graduate / Above",
    opt_int_gsa: "GSA Residential Batch",
    opt_int_counsel: "Need Free Counselling First",
    opt_other_gp: "Other Village / GP",
    ph_name: "Enter full name",
    ph_phone: "e.g. 98XXXXXXXX",
    ph_age: "18 to 35",
    btn_submit: "Submit Free Enquiry",
    btn_pdf_receipt: "Save Form as PDF Receipt",
    btn_export_pdf: "Save Leads PDF",
    btn_export: "Export Leads CSV",
    privacy_note: "Privacy Safe: No Aadhaar or bank details are collected on this website. Your enquiry is saved securely to the official DDU-GKY WB database (plus local PDF receipt backup).",
    faq_kicker: "06 · Questions",
    faq_title: 'Frequently Asked <span class="info-text">Questions</span>',
    fq1_q: "Is there any fee for registration, training, or hostel?",
    fq1_a: "No. DDU-GKY training, residential hostel, daily meals, and basic learning support are free for eligible candidates.",
    fq2_q: "Do I need to upload my Aadhaar card on this website?",
    fq2_a: "No. For your safety, never share Aadhaar on public web forms. Documents are verified strictly offline during counselling.",
    fq3_q: "Which districts can apply for this batch?",
    fq3_a: "Rural youth aged 18–35 years from the 5 official West Bengal target districts: Alipurduar, Cooch Behar, Malda, Uttar Dinajpur, and Darjeeling (incl. Siliguri).",
    fq4_q: "Where is the residential training center located?",
    fq4_a: "Balai Gachh (HGP4+98Q), Majhiali GP, Rajganj Block, Jalpaiguri, West Bengal 735135 — scroll to Street View below to see the exact satellite building view and directions.",
    sv_kicker: "07 · Arrival · Street View & Building",
    sv_title: 'You Have Arrived at <span class="accent-text">Balai Gachh Center</span>',
    sv_desc: "Switch between Live Satellite Building Map and Google Street View 360° mode, or open directions directly in Google Maps.",
    sv_tab_sat: "Live Building Satellite",
    sv_tab_pano: "Street View 360°",
    sv_launch: "Open Live Street View",
    sv_pano_note: 'If rural Street View car imagery is blank here, click "Open Live Street View" or switch back to "Live Building Satellite".',
    cs_kicker: "Exact Center Building GPS",
    cs_title: "DDU-GKY Skill Training Center - Balai Gachh",
    cs_area: "HGP4+98Q, Balai Gachh, Majhiali GP, Rajganj, Jalpaiguri, WB 735135",
    cs_open_map: "Directions in Maps",
    sv_photo_hint: "Tip: Share a daylight front-facade photo of your building anytime to showcase it right here beside Street View.",
    note_target: "Target Intake Block",
    foot_title: "DDU-GKY Skill Training Center - Balai Gachh (West Bengal)",
    foot_note: "Free GSA Residential Skill Training · 5 Target Districts Enrolling",
    foot_priv: "Imagery: NASA Blue Marble · Satellite Tiles © Esri · Powered by Three.js",
  },
  hi: {
    nav_sub: "बलाई गाछ · 5 जिले",
    nav_program: "प्रोग्राम",
    nav_eligibility: "पात्रता",
    nav_locations: "5 जिले",
    nav_streetview: "स्ट्रीट व्यू",
    nav_faq: "सवाल",
    nav_cta: "फ्री आवेदन",
    hero_badge: "नया बैच नामांकन शुरू · 5 लक्षित जिले (पश्चिम बंगाल)",
    hero_title: 'फ्री आवासीय <span class="accent-text">GSA</span> ट्रेनिंग के साथ अपना भविष्य बनाएं',
    hero_desc: "नीचे स्क्रॉल करें और NASA सैटेलाइट ग्लोब से सीधे हमारे बलाई गाछ सेंटर बिल्डिंग (WB 735135) तक लाइव ज़ूम देखें — मुफ्त ट्रेनिंग, हॉस्टल, भोजन और प्लेसमेंट सहायता।",
    hero_cta_primary: "निःशुल्क रजिस्टर करें",
    hero_cta_map: "बिल्डिंग व स्ट्रीट व्यू देखें",
    hero_cta_secondary: "पात्रता जांचें",
    vid_badge: "DDU-GKY · उत्तर बंगाल फिल्म",
    vid_sound_on: "ऑडियो चालू करें",
    vid_sound_off: "ऑडियो बंद करें",
    hl_fee: "ट्रेनिंग व हॉस्टल फीस",
    hl_age: "आयु सीमा (वर्ष)",
    hl_districts: "लक्षित जिले (पश्चिम बंगाल)",
    scroll_hint: "स्पेस से बिल्डिंग तक ज़ूम करने के लिए स्क्रॉल करें",
    prog_kicker: "01 · आपको क्या मिलेगा",
    prog_title: '<span class="accent-text">GSA</span> आवासीय बैच में सब कुछ शामिल',
    prog_desc: "ताकि ग्रामीण युवा बिना आर्थिक बोझ के पूरा ध्यान स्किल सीखने और नौकरी की तैयारी पर लगा सकें।",
    f1_t: "100% मुफ्त स्किल ट्रेनिंग",
    f1_d: "क्लासरूम शिक्षा, सॉफ्ट स्किल्स और प्रैक्टिकल ट्रेनिंग के साथ जॉब-रेडी GSA पाठ्यक्रम।",
    f2_t: "फ्री आवासीय हॉस्टल",
    f2_d: "सुरक्षित हॉस्टल सुविधा, अनुशासित दिनचर्या, अटेंडेंस ट्रैकिंग और वार्डन सहायता।",
    f3_t: "रोजाना मुफ्त भोजन",
    f3_d: "पूरी आवासीय ट्रेनिंग के दौरान संतुलित और पौष्टिक भोजन बिल्कुल मुफ्त।",
    f4_t: "यूनिफॉर्म व स्टडी किट",
    f4_d: "बैच जॉइन करने पर आवश्यक अध्ययन सामग्री और यूनिफॉर्म सहायता।",
    f5_t: "प्रमाणपत्र सहायता",
    f5_d: "ट्रेनिंग और आवश्यक अटेंडेंस पूरा करने पर असेसमेंट और सर्टिफिकेट मार्गदर्शन।",
    f6_t: "प्लेसमेंट मार्गदर्शन",
    f6_d: "इंटरव्यू की तैयारी, करियर काउंसलिंग और कोर्स पूरा होने के बाद रोजगार सहायता।",
    elig_kicker: "02 · त्वरित जांच",
    elig_title: '10 सेकंड में अपनी <span class="info-text">पात्रता</span> जांचें',
    elig_desc: "फॉर्म भरने से पहले नीचे तीन आसान सवालों के जवाब दें। अंतिम दस्तावेज़ जांच काउंसलिंग कैंप में होगी।",
    eq1: "1. क्या आपकी उम्र 18 से 35 वर्ष के बीच है?",
    eq2: "2. क्या आप अलीपुरद्वार, कूच बिहार, मालदा, उत्तर दिनाजपुर या दार्जिलिंग (WB) से हैं?",
    eq3: "3. क्या आपके पास बुनियादी पहचान पत्र व शिक्षा दस्तावेज़ तैयार हैं?",
    yes: "हाँ",
    no: "नहीं",
    collecting: "तैयार हो रहे हैं",
    elig_prompt: "अपनी स्थिति देखने के लिए ऊपर के विकल्प चुनें।",
    elig_ok: "बढ़िया! आप योग्य दिखते हैं — नीचे फ्री फॉर्म भरें, हमारी टीम 24 घंटे में संपर्क करेगी।",
    elig_warn: "कृपया फिर भी फॉर्म भरें — हमारे काउंसलर आपकी सही पात्रता और दस्तावेज़ों पर मार्गदर्शन करेंगे।",
    jour_kicker: "03 · प्रवेश प्रक्रिया",
    jour_title: '<span class="accent-text">पहले बैच</span> में जुड़ने के 4 आसान कदम',
    jour_desc: "सरल और सुरक्षित प्रक्रिया — कोई फीस नहीं, और ऑनलाइन कोई आधार नंबर नहीं लिया जाता।",
    s1_t: "ऑनलाइन पूछताछ",
    s1_d: "नीचे सिर्फ नाम, मोबाइल नंबर, उम्र, जिला और योग्यता दर्ज करें।",
    s2_t: "फ्री काउंसलिंग कॉल",
    s2_d: "24 घंटे के अंदर हमारी टीम कॉल करके बैच और हॉस्टल की जानकारी देगी।",
    s3_t: "ऑफलाइन दस्तावेज़ जांच",
    s3_d: "काउंसलिंग कैंप में मूल पहचान पत्र, राशन/परिवार प्रमाण और मार्कशीट दिखाएं।",
    s4_t: "बैच और हॉस्टल जॉइन करें",
    s4_d: "बलाई गाछ केंद्र में प्रवेश पूरा कर अपना बेड व ट्रेनिंग किट लें।",
    loc_kicker: "04 · छात्र प्रवेश क्षेत्र",
    loc_title: '<span class="info-text">उत्तर बंगाल</span> के 5 आधिकारिक लक्षित जिले',
    loc_desc: "आधिकारिक DDU-GKY पश्चिम बंगाल मैप के अनुसार इन 5 जिलों के ग्रामीण युवा आवेदन कर सकते हैं।",
    loc_all: "सभी 5 जिले",
    d_alipurduar: "अलीपुरद्वार",
    d_coochbehar: "कूच बिहार",
    d_malda: "मालदा",
    d_uttardinajpur: "उत्तर दिनाजपुर",
    d_darjeeling: "दार्जिलिंग (सिलीगुड़ी सहित)",
    d_darjeeling_short: "दार्जिलिंग",
    form_kicker: "05 · फ्री रजिस्ट्रेशन",
    form_title: 'काउंसलिंग के लिए अपनी <span class="accent-text">सीट सुरक्षित</span> करें',
    form_desc: "इस वेबसाइट पर कोई आधार नंबर नहीं लिया जाता — सभी दस्तावेज़ केवल काउंसलिंग में सत्यापित होते हैं।",
    lbl_name: "अभ्यर्थी का पूरा नाम",
    lbl_phone: "मोबाइल नंबर (10 अंक)",
    lbl_age: "उम्र (वर्ष)",
    lbl_gender: "लिंग",
    lbl_district: "लक्षित जिला",
    lbl_block: "ब्लॉक / क्षेत्र",
    lbl_qual: "उच्चतम योग्यता",
    lbl_interest: "पसंदीदा विकल्प",
    opt_select: "चुनें",
    opt_select_dist: "पहले जिला चुनें",
    opt_female: "महिला",
    opt_male: "पुरुष",
    opt_other: "अन्य",
    opt_q8: "8वीं पास",
    opt_q10: "10वीं पास",
    opt_q12: "12वीं पास",
    opt_qgrad: "स्नातक / उससे ऊपर",
    opt_int_gsa: "GSA आवासीय बैच",
    opt_int_counsel: "पहले फ्री काउंसलिंग चाहिए",
    opt_other_gp: "अन्य गांव / ग्राम पंचायत",
    ph_name: "पूरा नाम लिखें",
    ph_phone: "जैसे 98XXXXXXXX",
    ph_age: "18 से 35 वर्ष",
    btn_submit: "निःशुल्क आवेदन भेजें",
    btn_pdf_receipt: "फॉर्म PDF रसीद सेव करें",
    btn_export_pdf: "PDF सेव करें",
    btn_export: "CSV एक्सपोर्ट करें",
    privacy_note: "सुरक्षित गोपनीयता: इस वेबसाइट पर आधार या बैंक विवरण नहीं लिया जाता। आपकी जानकारी सुरक्षित रूप से आधिकारिक DDU-GKY WB डेटाबेस में सेव होती है (और PDF रसीद भी डाउनलोड कर सकते हैं)।",
    faq_kicker: "06 · अक्सर पूछे जाने वाले सवाल",
    faq_title: 'सामान्य <span class="info-text">सवाल-जवाब</span>',
    fq1_q: "क्या रजिस्ट्रेशन, ट्रेनिंग या हॉस्टल की कोई फीस है?",
    fq1_a: "नहीं। योग्य अभ्यर्थियों के लिए DDU-GKY ट्रेनिंग, हॉस्टल, भोजन और अध्ययन सहायता पूरी तरह मुफ्त है।",
    fq2_q: "क्या इस वेबसाइट पर आधार कार्ड अपलोड करना होगा?",
    fq2_a: "नहीं। आपकी सुरक्षा के लिए ऑनलाइन फॉर्म पर आधार नहीं मांगा जाता। जांच केवल ऑफलाइन काउंसलिंग में होती है।",
    fq3_q: "इस बैच में कौन से जिलों के छात्र आवेदन कर सकते हैं?",
    fq3_a: "आधिकारिक मैप के 5 जिलों (अलीपुरद्वार, कूच बिहार, मालदा, उत्तर दिनाजपुर, दार्जिलिंग/सिलीगुड़ी) के 18–35 वर्ष के ग्रामीण युवा।",
    fq4_q: "आवासीय ट्रेनिंग सेंटर कहाँ स्थित है?",
    fq4_a: "बलाई गाछ (HGP4+98Q), मझियाली GP, राजगंज ब्लॉक, जलपाईगुड़ी, पश्चिम बंगाल 735135 — नीचे स्ट्रीट व्यू में बिल्डिंग लोकेशन देखें।",
    sv_kicker: "07 · आगमन · स्ट्रीट व्यू और बिल्डिंग",
    sv_title: 'आप पहुँच चुके हैं <span class="accent-text">बलाई गाछ केंद्र</span>',
    sv_desc: "लाइव सैटेलाइट बिल्डिंग मैप और Google Street View 360° मोड के बीच स्विच करें, या सीधे Google Maps में दिशा देखें।",
    sv_tab_sat: "लाइव बिल्डिंग सैटेलाइट",
    sv_tab_pano: "स्ट्रीट व्यू 360°",
    sv_launch: "लाइव स्ट्रीट व्यू खोलें",
    sv_pano_note: 'यदि ग्रामीण क्षेत्र में Street View खाली दिखे, तो "लाइव स्ट्रीट व्यू खोलें" दबाएं या सैटेलाइट बिल्डिंग मैप देखें।',
    cs_kicker: "सटीक सेंटर बिल्डिंग GPS",
    cs_title: "DDU-GKY स्किल ट्रेनिंग सेंटर - बलाई गाछ",
    cs_area: "HGP4+98Q, बलाई गाछ, मझियाली GP, राजगंज, जलपाईगुड़ी, पश्चिम बंगाल 735135",
    cs_open_map: "Maps में दिशा देखें",
    sv_photo_hint: "सुझाव: अपनी बिल्डिंग के सामने की दिन की फोटो भेजें, ताकि उसे सीधे यहाँ Street View के बगल में लगाया जा सके।",
    note_target: "लक्षित प्रवेश ब्लॉक",
    foot_title: "DDU-GKY स्किल ट्रेनिंग सेंटर - बलाई गाछ (पश्चिम बंगाल)",
    foot_note: "फ्री GSA आवासीय स्किल ट्रेनिंग · 5 लक्षित जिले",
    foot_priv: "NASA Blue Marble · Satellite Tiles © Esri · Three.js",
  },
  bn: {
    nav_sub: "বলাই গাছ · ৫টি জেলা",
    nav_program: "প্রোগ্রাম",
    nav_eligibility: "যোগ্যতা",
    nav_locations: "৫টি জেলা",
    nav_streetview: "স্ট্রিট ভিউ",
    nav_faq: "প্রশ্নোত্তর",
    nav_cta: "বিনামূল্যে আবেদন",
    hero_badge: "নতুন ব্যাচে ভর্তি চলছে · পশ্চিমবঙ্গের ৫টি জেলা",
    hero_title: 'বিনামূল্যে আবাসিক <span class="accent-text">GSA</span> প্রশিক্ষণে গড়ে তুলুন আপনার ভবিষ্যৎ',
    hero_desc: "নিচে স্ক্রল করে NASA স্যাটেলাইট গ্লোব থেকে সরাসরি আমাদের বলাই গাছ কেন্দ্র (WB 735135) পর্যন্ত লাইভ জুম দেখুন — বিনামূল্যে প্রশিক্ষণ, হোস্টেল, খাবার ও প্লেসমেন্ট সহায়তা।",
    hero_cta_primary: "বিনামূল্যে রেজিস্টার করুন",
    hero_cta_map: "বিল্ডিং ও স্ট্রিট ভিউ দেখুন",
    hero_cta_secondary: "যোগ্যতা যাচাই করুন",
    vid_badge: "DDU-GKY · উত্তরবঙ্গ ভিডিও",
    vid_sound_on: "সাউন্ড চালু করুন",
    vid_sound_off: "অডিও বন্ধ করুন",
    hl_fee: "প্রশিক্ষণ ও হোস্টেল ফি",
    hl_age: "বয়সসীমা (বছর)",
    hl_districts: "নির্বাচিত জেলা (পশ্চিমবঙ্গ)",
    scroll_hint: "স্পেস থেকে বিল্ডিং পর্যন্ত জুম করতে স্ক্রল করুন",
    prog_kicker: "01 · আপনি কী কী পাবেন",
    prog_title: '<span class="accent-text">GSA</span> আবাসিক ব্যাচে সব সুবিধা বিনামূল্যে',
    prog_desc: "গ্রামীণ যুবক-যুবতীরা যাতে কোনো আর্থিক চাপ ছাড়াই দক্ষতা বৃদ্ধি ও চাকরির প্রস্তুতিতে সম্পূর্ণ মনোযোগ দিতে পারেন।",
    f1_t: "100% বিনামূল্যে দক্ষতা প্রশিক্ষণ",
    f1_d: "ক্লাসরুম শিক্ষা, সফট স্কিল ও প্র্যাকটিক্যাল ট্রেনিং সহ চাকরি-উপযোগী GSA পাঠ্যক্রম।",
    f2_t: "বিনামূল্যে আবাসিক হোস্টেল",
    f2_d: "নিরাপদ হোস্টেল ব্যবস্থা, নিয়মিত রুটিন, হাজিরা ট্র্যাকিং ও ওয়ার্ডেন সহায়তা।",
    f3_t: "প্রতিদিন বিনামূল্যে খাবার",
    f3_d: "সম্পূর্ণ আবাসিক প্রশিক্ষণের সময় পুষ্টিকর ও সুষম খাবার সম্পূর্ণ বিনামূল্যে।",
    f4_t: "ইউনিফর্ম ও স্টাডি কিট",
    f4_d: "ব্যাচে যোগদানের পর প্রয়োজনীয় পড়াশোনার সামগ্রী ও ইউনিফর্ম সহায়তা।",
    f5_t: "স্বীকৃত সার্টিফিকেট সহায়তা",
    f5_d: "প্রশিক্ষণ ও প্রয়োজনীয় উপস্থিতি সম্পন্ন হলে অ্যাসেসমেন্ট ও সার্টিফিকেট নির্দেশনা।",
    f6_t: "প্লেসমেন্ট নির্দেশনা",
    f6_d: "ইন্টারভিউ প্রস্তুতি, ক্যারিয়ার কাউন্সেলিং এবং কোর্স শেষে চাকরির সহায়তা।",
    elig_kicker: "02 · দ্রুত যাচাই",
    elig_title: '১০ সেকেন্ডে আপনার <span class="info-text">যোগ্যতা</span> যাচাই করুন',
    elig_desc: "ফর্ম পূরণের আগে নিচের তিনটি সহজ প্রশ্নের উত্তর দিন। চূড়ান্ত নথি যাচাই কাউন্সেলিং ক্যাম্পে হবে।",
    eq1: "১. আপনার বয়স কি ১৮ থেকে ৩৫ বছরের মধ্যে?",
    eq2: "২. আপনি কি আলিপুরদুয়ার, কোচবিহার, মালদা, উত্তর দিনাজপুর বা দার্জিলিং (WB) থেকে?",
    eq3: "৩. কাউন্সেলিংয়ের জন্য সাধারণ পরিচয়পত্র ও শিক্ষাগত নথি কি প্রস্তুত আছে?",
    yes: "হ্যাঁ",
    no: "না",
    collecting: "সংগ্রহ করছি",
    elig_prompt: "আপনার প্রস্তুতি দেখতে উপরের উত্তরগুলি বেছে নিন।",
    elig_ok: "দারুণ! আপনি যোগ্য বলে মনে হচ্ছে — নিচের ফ্রি ফর্মটি পূরণ করুন, ২৪ ঘণ্টার মধ্যে আমাদের টিম যোগাযোগ করবে।",
    elig_warn: "তবুও নিচে রেজিস্টার করুন — আমাদের কাউন্সেলর আপনার সঠিক যোগ্যতা ও নথিপত্রে সাহায্য করবেন।",
    jour_kicker: "03 · ভর্তির প্রক্রিয়া",
    jour_title: '<span class="accent-text">প্রথম ব্যাচে</span> যুক্ত হওয়ার ৪টি সহজ ধাপ',
    jour_desc: "স্বচ্ছ ও নিরাপদ প্রক্রিয়া — কোনো ফি নেই, অনলাইনে কোনো আধার নম্বর নেওয়া হয় না।",
    s1_t: "অনলাইন অনুসন্ধান",
    s1_d: "নিচে শুধুমাত্র নাম, মোবাইল নম্বর, বয়স, জেলা ও শিক্ষাগত যোগ্যতা দিন।",
    s2_t: "বিনামূল্যে কাউন্সেলিং কল",
    s2_d: "২৪ ঘণ্টার মধ্যে আমাদের টিম কল করে ব্যাচ ও হোস্টেলের বিস্তারিত জানাবে।",
    s3_t: "অফলাইন নথি যাচাই",
    s3_d: "কাউন্সেলিং ক্যাম্পে আসল পরিচয়পত্র, রেশন/পরিবারের প্রমাণ ও মার্কশিট নিয়ে আসুন।",
    s4_t: "ব্যাচ ও হোস্টেলে যোগদান",
    s4_d: "বলাই গাছ কেন্দ্রে ভর্তি সম্পন্ন করে আপনার বেড ও ট্রেনিং কিট নিয়ে শুরু করুন।",
    loc_kicker: "04 · ছাত্রছাত্রী ভর্তির এলাকা",
    loc_title: '<span class="info-text">উত্তরবঙ্গের</span> ৫টি নির্বাচিত জেলা',
    loc_desc: "সরকারি DDU-GKY পশ্চিমবঙ্গ ম্যাপ অনুযায়ী এই ৫টি জেলার গ্রামীণ যুবক-যুবতীরা আবেদন করতে পারবেন।",
    loc_all: "সব ৫টি জেলা",
    d_alipurduar: "আলিপুরদুয়ার",
    d_coochbehar: "কোচবিহার",
    d_malda: "মালদা",
    d_uttardinajpur: "উত্তর দিনাজপুর",
    d_darjeeling: "দার্জিলিং (শিলিগুড়ি সহ)",
    d_darjeeling_short: "দার্জিলিং",
    form_kicker: "05 · বিনামূল্যে রেজিস্ট্রেশন",
    form_title: 'কাউন্সেলিংয়ের জন্য আপনার <span class="accent-text">আসন নিশ্চিত</span> করুন',
    form_desc: "এই ওয়েবসাইটে কোনো আধার নম্বর নেওয়া হয় না — সমস্ত নথি শুধুমাত্র কাউন্সেলিংয়ে যাচাই করা হয়।",
    lbl_name: "প্রার্থীর পূর্ণ নাম",
    lbl_phone: "মোবাইল নম্বর (১০ সংখ্যা)",
    lbl_age: "বয়স (বছর)",
    lbl_gender: "লিঙ্গ",
    lbl_district: "নির্বাচিত জেলা",
    lbl_block: "ব্লক / এলাকা",
    lbl_qual: "সর্বোচ্চ শিক্ষাগত যোগ্যতা",
    lbl_interest: "পছন্দের ক্ষেত্র",
    opt_select: "বেছে নিন",
    opt_select_dist: "আগে জেলা বেছে নিন",
    opt_female: "মহিলা",
    opt_male: "পুরুষ",
    opt_other: "অন্যান্য",
    opt_q8: "৮ম শ্রেণি পাস",
    opt_q10: "মাধ্যমিক (১০ম) পাস",
    opt_q12: "উচ্চমাধ্যমিক (১২শ) পাস",
    opt_qgrad: "স্নাতক / তার উপরে",
    opt_int_gsa: "GSA আবাসিক ব্যাচ",
    opt_int_counsel: "আগে ফ্রি কাউন্সেলিং চাই",
    opt_other_gp: "অন্য গ্রাম / গ্রাম পঞ্চায়েত",
    ph_name: "পূর্ণ নাম লিখুন",
    ph_phone: "যেমন 98XXXXXXXX",
    ph_age: "১৮ থেকে ৩৫ বছর",
    btn_submit: "বিনামূল্যে আবেদন পাঠান",
    btn_pdf_receipt: "ফর্ম PDF রসিদ সেভ করুন",
    btn_export_pdf: "PDF সেভ করুন",
    btn_export: "CSV এক্সপোর্ট করুন",
    privacy_note: "গোপনীয়তা সুরক্ষিত: এই ওয়েবসাইটে আধার বা ব্যাংকের তথ্য নেওয়া হয় না। আপনার তথ্য নিরাপদে সরকারি DDU-GKY WB ডাটাবেসে সেভ হয় (এবং PDF রসিদও ডাউনলোড করা যায়)।",
    faq_kicker: "06 · সাধারণ প্রশ্ন",
    faq_title: 'প্রায়শই জিজ্ঞাসিত <span class="info-text">প্রশ্নাবলি</span>',
    fq1_q: "রেজিস্ট্রেশন, প্রশিক্ষণ বা হোস্টেলের জন্য কি কোনো ফি লাগে?",
    fq1_a: "না। যোগ্য প্রার্থীদের জন্য DDU-GKY প্রশিক্ষণ, আবাসিক হোস্টেল, প্রতিদিনের খাবার এবং পড়াশোনার সহায়তা সম্পূর্ণ বিনামূল্যে।",
    fq2_q: "এই ওয়েবসাইটে কি আধার কার্ড আপলোড করতে হবে?",
    fq2_a: "না। আপনার নিরাপত্তার জন্য অনলাইন ফর্মে আধার নেওয়া হয় না। যাচাই শুধুমাত্র অফলাইন কাউন্সেলিংয়ে হয়।",
    fq3_q: "কোন কোন জেলার ছাত্রছাত্রীরা আবেদন করতে পারবেন?",
    fq3_a: "পশ্চিমবঙ্গের ৫টি নির্বাচিত জেলার (আলিপুরদুয়ার, কোচবিহার, মালদা, উত্তর দিনাজপুর ও দার্জিলিং/শিলিগুড়ি) ১৮–৩৫ বছর বয়সী গ্রামীণ যুবক-যুবতীরা।",
    fq4_q: "আবাসিক প্রশিক্ষণ কেন্দ্রটি কোথায় অবস্থিত?",
    fq4_a: "বলাই গাছ (HGP4+98Q), মাঝিয়ালি GP, রাজগঞ্জ ব্লক, জলপাইগুড়ি, পশ্চিমবঙ্গ 735135 — নিচের স্ট্রিট ভিউতে বিল্ডিং লোকেশন দেখুন।",
    sv_kicker: "07 · আগমন · স্ট্রিট ভিউ ও বিল্ডিং",
    sv_title: 'আপনি পৌঁছে গেছেন <span class="accent-text">বলাই গাছ কেন্দ্রে</span>',
    sv_desc: "লাইভ স্যাটেলাইট বিল্ডিং ম্যাপ ও Google Street View 360° মোডের মধ্যে পরিবর্তন করুন, অথবা সরাসরি Google Maps-এ পথনির্দেশ দেখুন।",
    sv_tab_sat: "লাইভ বিল্ডিং স্যাটেলাইট",
    sv_tab_pano: "স্ট্রিট ভিউ 360°",
    sv_launch: "সরাসরি স্ট্রিট ভিউ খুলুন",
    sv_pano_note: 'গ্রামীণ এলাকায় Street View ফাঁকা দেখালে "সরাসরি স্ট্রিট ভিউ খুলুন" ক্লিক করুন অথবা স্যাটেলাইট বিল্ডিং ম্যাপ দেখুন।',
    cs_kicker: "সঠিক কেন্দ্র বিল্ডিং GPS",
    cs_title: "DDU-GKY স্কিল ট্রেনিং সেন্টার - বলাই গাছ",
    cs_area: "HGP4+98Q, বলাই গাছ, মাঝিয়ালি GP, রাজগঞ্জ, জলপাইগুড়ি, পশ্চিমবঙ্গ 735135",
    cs_open_map: "Maps-এ পথনির্দেশ",
    sv_photo_hint: "টিপস: আপনার বিল্ডিংয়ের সামনের দিনের আলোয় তোলা ছবি পাঠালে সেটি সরাসরি এখানে স্ট্রিট ভিউয়ের পাশে যুক্ত করা হবে।",
    note_target: "নির্বাচিত ভর্তির ব্লক",
    foot_title: "DDU-GKY স্কিল ট্রেনিং সেন্টার - বলাই গাছ (পশ্চিমবঙ্গ)",
    foot_note: "বিনামূল্যে GSA আবাসিক দক্ষতা প্রশিক্ষণ · ৫টি জেলা",
    foot_priv: "NASA Blue Marble · Satellite Tiles © Esri · Three.js",
  },
};

const DIST_META = {
  alipurduar: { key: "d_alipurduar", formVal: "Alipurduar" },
  coochbehar: { key: "d_coochbehar", formVal: "Cooch Behar" },
  malda: { key: "d_malda", formVal: "Malda" },
  uttardinajpur: { key: "d_uttardinajpur", formVal: "Uttar Dinajpur" },
  darjeeling: { key: "d_darjeeling_short", formVal: "Darjeeling" },
};

const BLOCKS = [
  // Alipurduar
  { name: "Alipurduar I", district: "alipurduar" },
  { name: "Alipurduar II", district: "alipurduar" },
  { name: "Falakata", district: "alipurduar" },
  { name: "Kalchini", district: "alipurduar" },
  { name: "Kumargram", district: "alipurduar" },
  { name: "Madarihat", district: "alipurduar" },
  // Cooch Behar
  { name: "Cooch Behar I", district: "coochbehar" },
  { name: "Dinhata I & II", district: "coochbehar" },
  { name: "Mathabhanga", district: "coochbehar" },
  { name: "Mekhliganj", district: "coochbehar" },
  { name: "Tufanganj", district: "coochbehar" },
  { name: "Haldibari", district: "coochbehar" },
  // Malda
  { name: "English Bazar", district: "malda" },
  { name: "Old Malda", district: "malda" },
  { name: "Gazole", district: "malda" },
  { name: "Chanchal", district: "malda" },
  { name: "Kaliachak", district: "malda" },
  { name: "Harishchandrapur", district: "malda" },
  // Uttar Dinajpur
  { name: "Raiganj", district: "uttardinajpur" },
  { name: "Islampur", district: "uttardinajpur" },
  { name: "Kaliaganj", district: "uttardinajpur" },
  { name: "Chopra", district: "uttardinajpur" },
  { name: "Goalpokhar", district: "uttardinajpur" },
  { name: "Karandighi", district: "uttardinajpur" },
  // Darjeeling (incl. Siliguri Sub-Division)
  { name: "Siliguri / Matigara", district: "darjeeling" },
  { name: "Naxalbari", district: "darjeeling" },
  { name: "Phansidewa", district: "darjeeling" },
  { name: "Kharibari", district: "darjeeling" },
  { name: "Kurseong", district: "darjeeling" },
  { name: "Mirik", district: "darjeeling" },
];

const FLAG_LABELS = {
  en: {
    ELIGIBLE: "Eligible",
    UNDER_18_REVIEW: "Under 18 — Review",
    OVER_35_REVIEW: "Over 35 — Review",
    DUP_PHONE_REVIEW: "Duplicate Mobile — Review",
  },
  hi: {
    ELIGIBLE: "योग्य",
    UNDER_18_REVIEW: "18 से कम — समीक्षा",
    OVER_35_REVIEW: "35 से अधिक — समीक्षा",
    DUP_PHONE_REVIEW: "डुप्लीकेट नंबर — समीक्षा",
  },
  bn: {
    ELIGIBLE: "যোগ্য",
    UNDER_18_REVIEW: "১৮ বছরের কম — পর্যালোচনা",
    OVER_35_REVIEW: "৩৫ বছরের বেশি — পর্যালোচনা",
    DUP_PHONE_REVIEW: "ডুপ্লিকেট নম্বর — পর্যালোচনা",
  },
};

const LANG_KEY = "ddugky_wb_lang_v1";
const BANGLA_DIGITS = "০১২৩৪৫৬৭৮৯";
function banglaToAsciiDigits(text) {
  return String(text || "").replace(/[০-৯]/g, (d) => String(BANGLA_DIGITS.indexOf(d)));
}
function nfc(text) {
  return typeof text === "string" && text.normalize ? text.normalize("NFC") : String(text || "");
}

let currentLang = "en";
let currentDistFilter = "all";

function formValToDistKey(val) {
  const clean = (val || "").toLowerCase().replace(/\s+/g, "");
  return DIST_META[clean] ? clean : "";
}

function populateBlockSelect() {
  const districtSelect = document.getElementById("f-district");
  const blockSelect = document.getElementById("f-block");
  if (!districtSelect || !blockSelect) return;
  const prev = blockSelect.value;
  const dk = formValToDistKey(districtSelect.value);
  const dict = I18N[currentLang];
  if (!dk) {
    blockSelect.innerHTML = `<option value="">${dict.opt_select_dist}</option>`;
    return;
  }
  const filtered = BLOCKS.filter((b) => b.district === dk);
  blockSelect.innerHTML = `<option value="">${dict.opt_select}</option>` +
    filtered.map((b) => `<option value="${b.name}">${b.name}</option>`).join("") +
    `<option value="Other Village / GP">${dict.opt_other_gp}</option>`;
  if (prev) blockSelect.value = prev;
}

function applyLang(lang) {
  if (!I18N[lang]) lang = "en";
  currentLang = lang;
  try { localStorage.setItem(LANG_KEY, lang); } catch {}
  document.documentElement.setAttribute("data-lang", lang);
  document.documentElement.lang = lang;
  const dict = I18N[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) el.innerHTML = nfc(dict[key]);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key] !== undefined) el.setAttribute("placeholder", nfc(dict[key]));
  });
  document.querySelectorAll(".lang-pill").forEach((p) => {
    const active = p.getAttribute("data-opt") === lang;
    p.classList.toggle("active", active);
    p.setAttribute("aria-pressed", String(active));
  });
  renderLocations(currentDistFilter);
  populateBlockSelect();
  updateCheckerResult();
  updateLeadCount();
  updateVideoSoundUI();
  updateVideoCaption(true);
}

// Hero Animated Video Banner
const VIDEO_SHOT_CAPTIONS = {
  en: [
    "North Bengal Residential Campus",
    "100% Free Skill Classroom",
    "Hands-On Practical Training",
    "Safe Hostel & Daily Meals",
    "Recognized Certification",
    "Career & Placement Support",
  ],
  hi: [
    "उत्तर बंगाल आवासीय कैंपस",
    "100% मुफ्त स्किल ट्रेनिंग",
    "प्रैक्टिकल जॉब प्रशिक्षण",
    "सुरक्षित हॉस्टल व मुफ्त भोजन",
    "मान्यता प्राप्त सर्टिफिकेट",
    "करियर व प्लेसमेंट सहायता",
  ],
  bn: [
    "উত্তরবঙ্গ আবাসিক ক্যাম্পাস",
    "100% বিনামূল্যে দক্ষতা প্রশিক্ষণ",
    "প্র্যাকটিক্যাল চাকরির প্রশিক্ষণ",
    "নিরাপদ হোস্টেল ও বিনামূল্যে খাবার",
    "স্বীকৃত সার্টিফিকেট সহায়তা",
    "ক্যারিয়ার ও প্লেসমেন্ট সহায়তা",
  ],
};
const heroVideo = document.getElementById("hero-video");
const vidCaption = document.getElementById("video-caption");
const vidPlayBtn = document.getElementById("vid-play-btn");
const vidPlayIcon = document.getElementById("vid-play-icon");
const vidSoundBtn = document.getElementById("vid-sound-btn");
const vidSoundIcon = document.getElementById("vid-sound-icon");
const vidSoundText = document.getElementById("vid-sound-text");
const vidProgressBar = document.getElementById("video-progress-bar");
let lastShotIdx = -1;

const SVG_PLAY = `<svg class="icon-svg sm" viewBox="0 0 24 24" fill="currentColor" style="margin-left:1px"><polygon points="6 4 20 12 6 20 6 4"/></svg>`;
const SVG_PAUSE = `<svg class="icon-svg sm" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>`;
const SVG_MUTED = `<svg class="icon-svg sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>`;
const SVG_SOUND = `<svg class="icon-svg sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`;

function updateVideoSoundUI() {
  if (!heroVideo || !vidSoundBtn) return;
  const muted = heroVideo.muted;
  const dict = I18N[currentLang];
  vidSoundIcon.innerHTML = muted ? SVG_MUTED : SVG_SOUND;
  vidSoundText.textContent = muted ? dict.vid_sound_on : dict.vid_sound_off;
  vidSoundBtn.classList.toggle("unmuted", !muted);
}

function updateVideoCaption(force = false) {
  if (!heroVideo || !vidCaption) return;
  const dur = heroVideo.duration || 14.75;
  const cur = heroVideo.currentTime || 0;
  if (vidProgressBar) {
    vidProgressBar.style.width = `${Math.min(100, (cur / dur) * 100)}%`;
  }
  const idx = Math.min(5, Math.floor(cur / 2.4));
  if (idx !== lastShotIdx || force) {
    lastShotIdx = idx;
    const text = VIDEO_SHOT_CAPTIONS[currentLang][idx] || "";
    vidCaption.classList.add("swap");
    setTimeout(() => {
      vidCaption.textContent = text;
      vidCaption.classList.remove("swap");
    }, 180);
  }
}

if (heroVideo) {
  heroVideo.addEventListener("timeupdate", () => updateVideoCaption(false));
  vidPlayBtn?.addEventListener("click", () => {
    if (heroVideo.paused) {
      heroVideo.play().catch(() => {});
      vidPlayIcon.innerHTML = SVG_PAUSE;
    } else {
      heroVideo.pause();
      vidPlayIcon.innerHTML = SVG_PLAY;
    }
  });
  vidSoundBtn?.addEventListener("click", () => {
    heroVideo.muted = !heroVideo.muted;
    if (!heroVideo.muted && heroVideo.paused) heroVideo.play().catch(() => {});
    updateVideoSoundUI();
  });
  updateVideoSoundUI();
  updateVideoCaption(true);
}

// Live Building Satellite <-> Street View 360° switcher
const svIframe = document.getElementById("sv-iframe");
const svPanoNote = document.getElementById("sv-pano-note");
const svTabSat = document.getElementById("sv-tab-sat");
const svTabPano = document.getElementById("sv-tab-pano");

function setStreetViewMode(mode) {
  const cc = window.DDUGKY_CENTER;
  if (!svIframe || !cc) return;
  svTabSat?.classList.toggle("active", mode === "sat");
  svTabPano?.classList.toggle("active", mode === "pano");
  if (mode === "pano") {
    svIframe.src = cc.embedStreetViewUrl;
    svPanoNote?.classList.remove("hidden");
  } else {
    svIframe.src = cc.embedSatelliteUrl;
    svPanoNote?.classList.add("hidden");
  }
}
svTabSat?.addEventListener("click", () => setStreetViewMode("sat"));
svTabPano?.addEventListener("click", () => setStreetViewMode("pano"));

if (window.DDUGKY_CENTER) {
  const cc = window.DDUGKY_CENTER;
  const coordEl = document.getElementById("center-coords");
  const mapsEl = document.getElementById("open-maps-btn");
  const svLaunchEl = document.getElementById("sv-launch-btn");
  if (coordEl) coordEl.textContent = `${cc.lat.toFixed(4)}° N, ${cc.lon.toFixed(4)}° E`;
  if (mapsEl) mapsEl.href = cc.mapsUrl;
  if (svLaunchEl) svLaunchEl.href = cc.streetViewUrl;
}

document.querySelectorAll(".lang-pill").forEach((btn) => {
  btn.addEventListener("click", () => applyLang(btn.getAttribute("data-opt")));
});

// Restore saved language preference safely
try {
  const saved = localStorage.getItem(LANG_KEY);
  if (saved && I18N[saved] && saved !== "en") applyLang(saved);
} catch {}

// Mobile Hamburger Menu Drawer
const menuToggle = document.getElementById("menu-toggle");
const mobileMenu = document.getElementById("mobile-menu");
function setMenuOpen(open) {
  if (!menuToggle || !mobileMenu) return;
  menuToggle.classList.toggle("open", open);
  mobileMenu.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  mobileMenu.setAttribute("aria-hidden", String(!open));
}
menuToggle?.addEventListener("click", (e) => {
  e.stopPropagation();
  setMenuOpen(!mobileMenu.classList.contains("open"));
});
mobileMenu?.querySelectorAll("a").forEach((a) => {
  a.addEventListener("click", () => setMenuOpen(false));
});
document.addEventListener("click", (e) => {
  if (mobileMenu?.classList.contains("open") && !mobileMenu.contains(e.target) && !menuToggle?.contains(e.target)) {
    setMenuOpen(false);
  }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setMenuOpen(false);
});
window.addEventListener("resize", () => {
  if (window.innerWidth > 980) setMenuOpen(false);
});

// Scroll progress bar
const progressBar = document.getElementById("scroll-progress");
window.addEventListener("scroll", () => {
  const maxS = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  progressBar.style.width = `${Math.min(100, (window.scrollY / maxS) * 100)}%`;
}, { passive: true });

// Intersection observer reveals (low threshold + immediate check so no card stays hidden on jump-scrolls)
const obs = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add("in-view");
      obs.unobserve(e.target);
    }
  });
}, { threshold: 0.04, rootMargin: "0px 0px -20px 0px" });
document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));

// Extra safety pass on scroll so jumped sections above viewport always reveal crisply
window.addEventListener("scroll", () => {
  document.querySelectorAll(".reveal:not(.in-view)").forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 1.05 && r.bottom > -200) {
      el.classList.add("in-view");
      obs.unobserve(el);
    }
  });
}, { passive: true });

// Eligibility checker
const answers = { age: null, rural: null, docs: null };
const checkerResult = document.getElementById("checker-result");

function updateCheckerResult() {
  const dict = I18N[currentLang];
  if (!answers.age || !answers.rural || !answers.docs) {
    checkerResult.className = "checker-result muted";
    checkerResult.textContent = dict.elig_prompt;
    return;
  }
  if (answers.age === "yes" && answers.rural === "yes" && answers.docs === "yes") {
    checkerResult.className = "checker-result ok";
    checkerResult.textContent = dict.elig_ok;
  } else {
    checkerResult.className = "checker-result warn";
    checkerResult.textContent = dict.elig_warn;
  }
}

document.querySelectorAll(".toggle-group").forEach((grp) => {
  const key = grp.getAttribute("data-key");
  grp.querySelectorAll(".chip-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.getAttribute("data-val");
      answers[key] = val;
      grp.querySelectorAll(".chip-btn").forEach((b) => b.classList.remove("active", "yes", "no"));
      btn.classList.add("active", val);
      updateCheckerResult();
    });
  });
});

// 5 Target Districts filter grid
const locGrid = document.getElementById("locations-grid");
function renderLocations(dist = "all") {
  currentDistFilter = dist;
  const dict = I18N[currentLang];
  const items = dist === "all" ? BLOCKS : BLOCKS.filter((b) => b.district === dist);
  locGrid.innerHTML = items.map((b) => `
    <div class="loc-card">
      <span class="loc-tag ${b.district}">${dict[DIST_META[b.district].key]}</span>
      <strong>${b.name}</strong>
      <span>${dict.note_target}</span>
    </div>
  `).join("");
}
renderLocations("all");
document.querySelectorAll(".filter-pill[data-dist]").forEach((pill) => {
  pill.addEventListener("click", () => {
    document.querySelectorAll(".filter-pill[data-dist]").forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    renderLocations(pill.getAttribute("data-dist"));
  });
});

// Dynamic Block dropdown
const districtSelect = document.getElementById("f-district");
const blockSelect = document.getElementById("f-block");
districtSelect.addEventListener("change", () => populateBlockSelect());

// Local lead queue & CSV export
function getLeads() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); }
  catch { return []; }
}
function saveLeads(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  updateLeadCount();
}
function updateLeadCount() {
  const count = getLeads().length;
  const label = currentLang === "bn"
    ? `ব্রাউজারে সেভ করা: ${count}`
    : currentLang === "hi"
      ? `ब्राउज़र में सेव: ${count}`
      : `Saved locally: ${count}`;
  document.getElementById("lead-count").textContent = nfc(label);
}
updateLeadCount();

const leadForm = document.getElementById("lead-form");
const feedback = document.getElementById("form-feedback");

function showFeedback(kind, msg) {
  feedback.className = `feedback ${kind}`;
  feedback.textContent = msg;
}

function clearInvalidFields() {
  leadForm.querySelectorAll("[aria-invalid]").forEach((el) => {
    el.removeAttribute("aria-invalid");
    el.removeAttribute("aria-describedby");
  });
}

function markInvalid(el, msg) {
  clearInvalidFields();
  if (el) {
    el.setAttribute("aria-invalid", "true");
    el.setAttribute("aria-describedby", "form-feedback");
    el.focus();
  }
  return showFeedback("err", msg);
}

leadForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  clearInvalidFields();
  const data = Object.fromEntries(new FormData(leadForm).entries());
  const name = nfc((data.candidate_name || "").trim());
  const phone = banglaToAsciiDigits(data.phone || "").replace(/\D/g, "");
  const age = Number(banglaToAsciiDigits(data.age || ""));

  const errMsg = {
    name: { en: "Please enter candidate full name.", hi: "कृपया पूरा नाम लिखें।", bn: "অনুগ্রহ করে প্রার্থীর পূর্ণ নাম লিখুন।" },
    phone: { en: "Please enter a valid 10-digit Indian mobile number.", hi: "कृपया सही 10 अंकों का मोबाइल नंबर लिखें।", bn: "অনুগ্রহ করে সঠিক ১০ সংখ্যার মোবাইল নম্বর লিখুন।" },
    age: { en: "Please enter a valid age.", hi: "कृपया सही उम्र (14–60) दर्ज करें।", bn: "অনুগ্রহ করে সঠিক বয়স (১৪–৬০) লিখুন।" },
    gender: { en: "Please select gender.", hi: "कृपया लिंग चुनें।", bn: "অনুগ্রহ করে লিঙ্গ নির্বাচন করুন।" },
    district: { en: "Please select target district.", hi: "कृपया जिला चुनें।", bn: "অনুগ্রহ করে নির্বাচিত জেলা বেছে নিন।" },
    block: { en: "Please select block / area.", hi: "कृपया ब्लॉक चुनें।", bn: "অনুগ্রহ করে ব্লক / এলাকা বেছে নিন।" },
    qual: { en: "Please select qualification.", hi: "कृपया योग्यता चुनें।", bn: "অনুগ্রহ করে শিক্ষাগত যোগ্যতা বেছে নিন।" },
  };
  if (name.length < 2) return markInvalid(document.getElementById("f-name"), nfc(errMsg.name[currentLang]));
  if (!/^[6-9]\d{9}$/.test(phone)) return markInvalid(document.getElementById("f-phone"), nfc(errMsg.phone[currentLang]));
  if (!age || age < 14 || age > 60) return markInvalid(document.getElementById("f-age"), nfc(errMsg.age[currentLang]));
  if (!data.gender) return markInvalid(document.getElementById("f-gender"), nfc(errMsg.gender[currentLang]));
  if (!data.district) return markInvalid(document.getElementById("f-district"), nfc(errMsg.district[currentLang]));
  if (!data.block) return markInvalid(document.getElementById("f-block"), nfc(errMsg.block[currentLang]));
  if (!data.qualification) return markInvalid(document.getElementById("f-qual"), nfc(errMsg.qual[currentLang]));

  const leads = getLeads();
  const isDupPhone = leads.some((l) => l.phone === phone);
  const eligFlag = age < 18 ? "UNDER_18_REVIEW" : age > 35 ? "OVER_35_REVIEW" : isDupPhone ? "DUP_PHONE_REVIEW" : "ELIGIBLE";

  const record = {
    lead_id: `WB-${Date.now().toString(36).toUpperCase()}`,
    submitted_at: new Date().toISOString().slice(0, 19).replace("T", " "),
    candidate_name: name,
    phone,
    age,
    gender: data.gender,
    district: data.district,
    block: data.block,
    qualification: data.qualification,
    interest: data.interest || "GSA - Yes",
    eligibility_flag: eligFlag,
    lang_used: currentLang,
    source: "3D Web Portal",
    website_hp: data.website_hp || "",
  };

  let sentOnline = false;
  let finalFlag = eligFlag;
  const submitBtn = document.getElementById("submit-btn");

  if (WEBHOOK_URL) {
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.setAttribute("aria-busy", "true");
    }
    try {
      const resp = await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(record),
      });
      if (resp.ok) {
        const resJson = await resp.json().catch(() => null);
        if (resJson && resJson.ok) {
          sentOnline = true;
          if (resJson.eligibility_flag) finalFlag = resJson.eligibility_flag;
          if (resJson.lead_id && resJson.lead_id !== "IGNORED") record.lead_id = resJson.lead_id;
        }
      }
    } catch (err) {
      console.warn("Online backend unreachable; saved locally as backup:", err);
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.removeAttribute("aria-busy");
      }
    }
  }

  delete record.website_hp;
  record.eligibility_flag = finalFlag;
  lastSubmittedRecord = record;
  leads.push(record);
  saveLeads(leads);

  const pdfBtn = document.getElementById("download-pdf-btn");
  pdfBtn?.classList.add("ready");

  leadForm.reset();
  blockSelect.innerHTML = `<option value="">${I18N[currentLang].opt_select_dist}</option>`;

  if (finalFlag === "ELIGIBLE") {
    const syncNote = sentOnline
      ? (currentLang === "bn" ? " (অনলাইন ডাটাবেসে সেভ হয়েছে)" : currentLang === "hi" ? " (ऑनलाइन डेटाबेस में सेव)" : " (Synced online)")
      : "";
    const okMsg = currentLang === "bn"
      ? `ধন্যবাদ ${name}! আপনার বিনামূল্যে অনুসন্ধান জমা হয়েছে (ID: ${record.lead_id})${syncNote}। ২৪ ঘণ্টার মধ্যে আমাদের টিম যোগাযোগ করবে।`
      : currentLang === "hi"
        ? `धन्यवाद ${name}! आपकी फ्री पूछताछ दर्ज हो गई (ID: ${record.lead_id})${syncNote}। हमारी टीम 24 घंटे में संपर्क करेगी।`
        : `Thank you ${name}! Your free enquiry is saved (ID: ${record.lead_id})${syncNote}. Our team will follow up within 24 hours.`;
    showFeedback("ok", nfc(okMsg));
  } else {
    const flagLabel = FLAG_LABELS[currentLang][finalFlag] || finalFlag;
    const warnMsg = currentLang === "bn"
      ? `তথ্য জমা হয়েছে (ID: ${record.lead_id} · অবস্থা: ${flagLabel})। কাউন্সেলিংয়ের সময় যোগ্যতা নিশ্চিত করা হবে।`
      : currentLang === "hi"
        ? `जानकारी दर्ज हुई (ID: ${record.lead_id} · स्थिति: ${flagLabel})। काउंसलिंग के समय पात्रता की पुष्टि की जाएगी।`
        : `Enquiry saved (ID: ${record.lead_id} · Status: ${flagLabel}). Our counsellor will verify eligibility during follow-up.`;
    showFeedback("warn", nfc(warnMsg));
  }
});

document.getElementById("export-csv-btn").addEventListener("click", () => {
  const leads = getLeads();
  if (!leads.length) {
    const emptyMsg = currentLang === "bn"
      ? "এক্সপোর্ট করার মতো কোনো সেভ করা তথ্য নেই।"
      : currentLang === "hi"
        ? "अभी कोई सेव की गई लीड नहीं है।"
        : "No enquiries saved yet to export.";
    return showFeedback("warn", nfc(emptyMsg));
  }
  const cols = ["lead_id", "submitted_at", "candidate_name", "phone", "age", "gender", "district", "block", "qualification", "interest", "eligibility_flag", "source"];
  const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const csv = [cols.join(","), ...leads.map((r) => cols.map((c) => esc(r[c])).join(","))].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `WB_GSA_Leads_${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(a.href);
});

// =========================================================
// SAVE AS PDF / PRINT — Native Vector A4 (Perfect EN / HI / BN Shaping!)
// =========================================================
let lastSubmittedRecord = null;
const printSheet = document.getElementById("print-sheet");

function escHtml(v) {
  return String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getDraftOrLastRecord() {
  const data = Object.fromEntries(new FormData(leadForm).entries());
  const draftName = nfc((data.candidate_name || "").trim());
  const draftPhone = banglaToAsciiDigits(data.phone || "").replace(/\D/g, "");
  // If user is currently filling the form, print the draft; else fall back to last submitted record
  if (draftName.length >= 2 || draftPhone.length >= 4) {
    const ageNum = Number(banglaToAsciiDigits(data.age || "")) || "";
    const flag = !ageNum ? "PENDING_REVIEW" : ageNum < 18 ? "UNDER_18_REVIEW" : ageNum > 35 ? "OVER_35_REVIEW" : "ELIGIBLE";
    return {
      lead_id: "DRAFT",
      submitted_at: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
      candidate_name: draftName || "-",
      phone: draftPhone || "-",
      age: ageNum || "-",
      gender: data.gender || "-",
      district: data.district || "-",
      block: data.block || "-",
      qualification: data.qualification || "-",
      interest: data.interest || "GSA - Yes",
      eligibility_flag: flag,
    };
  }
  return lastSubmittedRecord || getLeads().slice(-1)[0] || null;
}

function printReceipt(rec) {
  if (!printSheet || !rec) return;
  const dict = I18N[currentLang];
  const titles = {
    en: { heading: "Free Counselling Enquiry Slip", feeNote: "Fee Status: 100% FREE (₹0 Training, Hostel & Meals for eligible candidates)", privacy: "Privacy Notice: No Aadhaar or bank details are stored online. Please carry original ID & education documents strictly in person during offline counselling.", draft: "DRAFT PREVIEW", saved: "Print / Save PDF ready" },
    hi: { heading: "निःशुल्क काउंसलिंग पंजीकरण पर्ची", feeNote: "फीस स्थिति: 100% मुफ्त (योग्य अभ्यर्थियों के लिए ₹0 ट्रेनिंग, हॉस्टल और भोजन)", privacy: "गोपनीयता सूचना: ऑनलाइन कोई आधार या बैंक विवरण सेव नहीं किया जाता। कृपया मूल दस्तावेज़ सीधे ऑफलाइन काउंसलिंग में लाएं।", draft: "ड्राफ्ट पूर्वावलोकन", saved: "प्रिंट / PDF सेव करें" },
    bn: { heading: "বিনামূল্যে কাউন্সেলিং অনুসন্ধান স্লিপ", feeNote: "ফি অবস্থা: 100% বিনামূল্যে (যোগ্য প্রার্থীদের জন্য ₹0 প্রশিক্ষণ, হোস্টেল ও খাবার)", privacy: "গোপনীয়তা বিজ্ঞপ্তি: অনলাইনে কোনো আধার বা ব্যাংকের তথ্য রাখা হয় না। অনুগ্রহ করে আসল নথি সরাসরি অফলাইন কাউন্সেলিংয়ে আনুন।", draft: "খসড়া প্রিভিউ", saved: "প্রিন্ট / PDF সেভ করুন" },
  }[currentLang];
  const flagTxt = rec.eligibility_flag === "DRAFT" || rec.eligibility_flag === "PENDING_REVIEW"
    ? titles.draft
    : (FLAG_LABELS[currentLang][rec.eligibility_flag] || rec.eligibility_flag);
  const badgeCls = rec.eligibility_flag === "ELIGIBLE" ? "ps-badge" : "ps-badge warn";

  printSheet.innerHTML = `
    <div class="ps-card">
      <div class="ps-header">
        <div>
          <h1 class="ps-brand">${escHtml(dict.cs_title)}</h1>
          <p class="ps-sub">${escHtml(dict.cs_area)}</p>
        </div>
        <div class="ps-meta">
          <div><strong>ID:</strong> ${escHtml(rec.lead_id)}</div>
          <div>${escHtml(rec.submitted_at)}</div>
          <span class="${badgeCls}">${escHtml(flagTxt)}</span>
        </div>
      </div>
      <h2 class="ps-title">${escHtml(titles.heading)}</h2>
      <table class="ps-grid">
        <tr><th>${escHtml(dict.lbl_name)}</th><td>${escHtml(rec.candidate_name)}</td></tr>
        <tr><th>${escHtml(dict.lbl_phone)}</th><td>${escHtml(rec.phone)}</td></tr>
        <tr><th>${escHtml(dict.lbl_age)}</th><td>${escHtml(rec.age)}</td></tr>
        <tr><th>${escHtml(dict.lbl_gender)}</th><td>${escHtml(rec.gender)}</td></tr>
        <tr><th>${escHtml(dict.lbl_district)}</th><td>${escHtml(rec.district)}</td></tr>
        <tr><th>${escHtml(dict.lbl_block)}</th><td>${escHtml(rec.block)}</td></tr>
        <tr><th>${escHtml(dict.lbl_qual)}</th><td>${escHtml(rec.qualification)}</td></tr>
        <tr><th>${escHtml(dict.lbl_interest)}</th><td>${escHtml(rec.interest)}</td></tr>
      </table>
      <div class="ps-note">
        <strong>${escHtml(titles.feeNote)}</strong><br/>
        ${escHtml(titles.privacy)}
      </div>
      <div class="ps-foot">
        <span>26.5859° N, 88.5062° E · HGP4+98Q</span>
        <span>DDU-GKY West Bengal · ${escHtml(titles.saved)}</span>
      </div>
    </div>`;

  const prevTitle = document.title;
  document.title = `DDUGKY_Enquiry_${String(rec.lead_id).replace(/[^A-Za-z0-9_-]/g, "")}`;
  window.print();
  setTimeout(() => { document.title = prevTitle; }, 400);
}

function printAllLeads() {
  if (!printSheet) return;
  const leads = getLeads();
  if (!leads.length) {
    const emptyMsg = currentLang === "bn"
      ? "PDF সেভ করার মতো কোনো সেভ করা তথ্য নেই।"
      : currentLang === "hi"
        ? "PDF सेव करने के लिए अभी कोई लीड सेव नहीं है।"
        : "No enquiries saved yet to export as PDF.";
    return showFeedback("warn", nfc(emptyMsg));
  }
  const dict = I18N[currentLang];
  const nowStr = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
  const rowsHtml = leads.map((r, i) => `
    <tr>
      <td>${i + 1}</td>
      <td>${escHtml(r.lead_id)}</td>
      <td>${escHtml(r.candidate_name)}</td>
      <td>${escHtml(r.phone)}</td>
      <td>${escHtml(r.age)} / ${escHtml(r.gender)}</td>
      <td>${escHtml(r.district)}</td>
      <td>${escHtml(r.block)}</td>
      <td>${escHtml(r.qualification)}</td>
      <td>${escHtml(r.eligibility_flag)}</td>
    </tr>`).join("");

  printSheet.innerHTML = `
    <div class="ps-card">
      <div class="ps-header">
        <div>
          <h1 class="ps-brand">${escHtml(dict.cs_title)}</h1>
          <p class="ps-sub">${escHtml(dict.cs_area)}</p>
        </div>
        <div class="ps-meta">
          <div><strong>Total Leads:</strong> ${leads.length}</div>
          <div>${escHtml(nowStr)}</div>
        </div>
      </div>
      <h2 class="ps-title">MOBILISATION_LEADS — Saved Summary Report</h2>
      <table class="ps-table">
        <thead>
          <tr><th>#</th><th>Lead ID</th><th>Name</th><th>Mobile</th><th>Age/Gender</th><th>District</th><th>Block</th><th>Qual</th><th>Status</th></tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
      <div class="ps-note">Zero Aadhaar or bank details stored. Verify original documents strictly offline during counselling.</div>
    </div>`;

  const prevTitle = document.title;
  document.title = `WB_GSA_Leads_${new Date().toISOString().slice(0, 10)}`;
  window.print();
  setTimeout(() => { document.title = prevTitle; }, 400);
}

document.getElementById("download-pdf-btn")?.addEventListener("click", () => {
  const rec = getDraftOrLastRecord();
  if (!rec) {
    const msg = currentLang === "bn"
      ? "আগে ফর্ম পূরণ করুন বা জমা দিন, তারপর PDF সেভ করুন।"
      : currentLang === "hi"
        ? "पहले फॉर्म भरें या सबमिट करें, फिर PDF सेव करें।"
        : "Please fill or submit the enquiry form first to save a PDF receipt.";
    return showFeedback("warn", nfc(msg));
  }
  printReceipt(rec);
});

document.getElementById("export-pdf-btn")?.addEventListener("click", printAllLeads);
