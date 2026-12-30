(() => {
  "use strict";

  const STORAGE_KEY = "hmuravani_local_requests_v2";
  const NOTICES_STORAGE_KEY = "hmuravani_local_notes_v2";
  const POLL_STORAGE_KEY = "hmuravani_local_poll_v2";
  const THEME_STORAGE_KEY = "hmuravani_theme_v1";

  // Sarpanch Contact Desk configuration:
  // Add the 10-digit Indian mobile/WhatsApp number here (digits only, e.g. "9876543210").
  // Leave empty ("") until the verified number is provided.
  const SARPANCH_NAME = "U. JANARDHAN";
  const SARPANCH_PHONE = "";

  // Bilingual UI dictionary (English & Telugu)
  const TRANSLATIONS = {
    en: {
      "utility.tagline": "H. Muravani · Pedda Kadubur Mandal · Kurnool District, AP · PIN 518323",
      "nav.home": "Home",
      "nav.about": "About",
      "nav.schemes": "Schemes",
      "nav.electricity": "Electricity Updates",
      "nav.notices": "News",
      "nav.contacts": "Contacts",
      "nav.services": "Services",
      "nav.contact": "Contact Us",
      "hero.eyebrow": "Pedda Kadubur Mandal · Kurnool District · Andhra Pradesh",
      "hero.title": "Smart H Muravani Village Information Portal",
      "hero.lead": "Verified public information for H. Muravani (official Census/LGD record: Hissara Murvari / H Murvari) — featuring Census 2011 demographics, Gram Panchayat codes, schools, official government schemes, helplines, and direct links to government portals.",
      "hero.ctaPrimary": "Explore Village Profile",
      "hero.ctaSecondary": "Government Schemes",
      "hero.stat1Label": "Official PIN Code",
      "hero.stat2Label": "LGD Village Code",
      "hero.stat3Label": "Gram Panchayat Code",
      "hero.zoomHint": "Tap to enlarge",
      "hero.photoSub": "Village entrance lane & hillside backdrop",
      "ticker.label": "Verified Notice",
      "ticker.text": "All statistics on this portal reflect official Census 2011 records (latest published census) and verified public directory listings. No sample or invented figures are displayed.",
      "ticker.link": "Kurnool District Portal ↗",
      "about.kicker": "About Our Village",
      "about.title": "H. Muravani — Verified Profile & Census Data",
      "about.desc": "Key geographic, administrative, demographic, educational, and infrastructure details from verified public sources.",
      "about.intro": "H. Muravani (also listed in official Census and Local Government Directory records as Hissara Murvari / H Murvari) is a revenue village and Gram Panchayat in Pedda Kadubur Mandal, Kurnool District, Andhra Pradesh. It remains in Kurnool District following the April 2022 district reorganization and is part of the Mantralayam Assembly Constituency (No. 145) and Kurnool Parliamentary Constituency.",
      "admin.mandal": "Mandal / Block",
      "admin.district": "District & State",
      "admin.assembly": "Assembly Constituency",
      "admin.parliament": "Lok Sabha Constituency",
      "admin.area": "Geographical Area",
      "admin.distance": "Key Distances",
      "admin.distanceVal": "~7 km to Pedda Kadubur / Yemmiganur · ~77 km to Kurnool",
      "admin.railway": "Nearest Railway Station",
      "admin.pincode": "Branch Post Office",
      "src.lgd": "View Official Source: Local Government Directory (LGD) ↗",
      "src.kurnool": "View Official Source: Kurnool District Portal ↗",
      "src.udise": "View Official Source: UDISE+ ↗",
      "unavail.label": "Information currently unavailable",
      "infra.heading": "Gram Panchayat, Education, Healthcare & Infrastructure",
      "gp.title": "Gram Panchayat Leadership",
      "leader.badge": "Present Sarpanch",
      "leader.sub": "H. Muravani Gram Panchayat",
      "leader.noteTitle": "Source & Verification Note",
      "desk.title": "Contact Desk — Call / WhatsApp",
      "desk.noPhone": "Number not added yet",
      "desk.ready": "Direct Call & WhatsApp Ready",
      "desk.placeholder": "Write a message for Sarpanch U. JANARDHAN (e.g., streetlight, water, or road issue)...",
      "desk.call": "Call",
      "desk.whatsapp": "WhatsApp",
      "gp.unavail": "Sarpanch name provided by portal owner. Panchayat Secretary name and official phone are not verified from live government records here:",
      "edu.title": "Education Facilities",
      "edu.note": "Current teacher counts and enrollment figures: Information currently unavailable.",
      "health.title": "Healthcare Facilities",
      "health.desc": "Served under the Pedda Kadubur block public health network, with emergency ambulance support via 108 and AP Health Helpline 104.",
      "health.unavail": "Verified local PHC / sub-centre phone numbers, doctor roster, and exact timings are not publicly confirmed here.",
      "roads.title": "Roads, Water, Power & Post",
      "roads.unavail": "Live drinking water schedule, streetlight status, and road repair updates: Information currently unavailable.",
      "schemes.kicker": "Public Welfare",
      "schemes.title": "Government Schemes",
      "schemes.desc": "Direct links to official Government of India rural welfare portals for eligibility, status checks, and applications.",
      "sch1.desc": "Central sector scheme providing direct income support to eligible landholding farmer families. Check beneficiary status and e-KYC on the official portal.",
      "sch2.desc": "Pradhan Mantri Awaas Yojana – Gramin supports eligible rural households without pucca houses. Verify beneficiary lists and progress officially.",
      "sch3.desc": "Mahatma Gandhi National Rural Employment Guarantee Act guarantees wage employment for eligible rural households. Check job cards and work records.",
      "sch4.desc": "National mission to provide safe and adequate drinking water through functional household tap connections in rural India.",
      "sch5.desc": "National health protection scheme implemented by the National Health Authority (NHA). Check eligibility and empanelled hospitals online.",
      "sch6.desc": "Department of Drinking Water & Sanitation initiative focused on rural sanitation, cleanliness, and solid/liquid waste management.",
      "sch.link": "Visit Official Portal ↗",
      "schemes.note": "Beneficiary counts and local scheme sanction lists for H. Muravani are not reproduced here. Use the official portals above for live, verified records.",
      "elec.kicker": "APSPDCL · Kurnool District",
      "elec.title": "Electricity Bill Announcements",
      "elec.subtitle": "Stay updated with monthly electricity bills, payment reminders and power supply information.",
      "elec.ctaTitle": "Pay Your APSPDCL Electricity Bill Online",
      "elec.ctaDesc": "Use your 13-digit Service Number on the official APSPDCL portal (Southern Power Distribution Company of Andhra Pradesh Ltd) to view your bill and pay securely. Always verify due dates and amounts directly on your official bill.",
      "elec.payBtn": "Pay Electricity Bill",
      "elec.helpline": "Power Helpline: 1912",
      "elec.filterAll": "All",
      "elec.catReminder": "Monthly Bill Reminder",
      "elec.catLastDate": "Last Date for Bill Payment",
      "elec.catShutdown": "Power Shutdown Notice",
      "elec.catMaintenance": "Electricity Maintenance Updates",
      "elec.catEmergency": "Emergency Electricity Updates",
      "elec.note": "Announcements are managed in electricity-data.js. Due dates and bill amounts are shown only when officially confirmed — check apspdcl.in for your live bill.",
      "notices.kicker": "Public Notice Board",
      "notices.title": "Village News & Announcements",
      "notices.searchPlaceholder": "Search your local notes...",
      "news.officialBadge": "Official Feed Status",
      "news.unavailTitle": "Information currently unavailable",
      "news.unavailDesc": "No live official Gram Panchayat news feed is connected to this static portal. Sample and demo announcements have been removed so only verified information is shown. Check official government portals for current notifications, Gram Sabha notices, tenders, and election updates:",
      "noticeForm.heading": "Post a Local Browser Note / Update",
      "noticeForm.note": "Saved only on this device (not published officially)",
      "noticeForm.title": "Headline / Title *",
      "noticeForm.titlePlaceholder": "Enter headline...",
      "noticeForm.category": "Category *",
      "noticeForm.content": "Details *",
      "noticeForm.contentPlaceholder": "Type a local reminder or note to save in this browser...",
      "noticeForm.submit": "Save Local Note",
      "filter.all": "All",
      "filter.panchayat": "Panchayat",
      "filter.health": "Health",
      "filter.agriculture": "Agriculture",
      "filter.utilities": "Utilities",
      "contacts.kicker": "Verified Helplines",
      "contacts.title": "Important Contacts",
      "contacts.searchPlaceholder": "Search role or helpline...",
      "contacts.note": "Only verified national, Andhra Pradesh state, and Kurnool District helpline numbers are shown. Village-specific phone numbers that could not be verified officially are marked \"Information currently unavailable\".",
      "services.kicker": "Official Digital Services",
      "services.title": "Village Services",
      "services.desc": "Access official Andhra Pradesh and Government of India citizen service portals directly.",
      "svc1.title": "AP Seva / Grama-Ward Sachivalayam",
      "svc1.desc": "Official Andhra Pradesh portal for citizen certificates and village/ward secretariat digital services.",
      "svc2.title": "AP Public Grievance (Meekosam)",
      "svc2.desc": "Submit and track official government grievances in Andhra Pradesh online, or call toll-free helpline 1100.",
      "svc3.title": "APSPDCL Electricity Services",
      "svc3.desc": "Official electricity services, bill payments, and outage complaints for Kurnool District. Helpline: 1912.",
      "svc4.title": "eGramSwaraj Panchayat Portal",
      "svc4.desc": "Official Ministry of Panchayati Raj portal for Gram Panchayat profiles, development plans, and financial reports (GP Code: 204605).",
      "svc5.title": "India Post (PIN 518323)",
      "svc5.desc": "Official postal tracking, savings schemes, and branch locator for H. Muravani Branch Office (Kurnool Postal Division).",
      "svc6.title": "UDISE+ School Directory",
      "svc6.desc": "Official Ministry of Education school directory. Search ZPHS H. Muravani using UDISE code 28212201008.",
      "contact.kicker": "Get In Touch",
      "contact.title": "Contact Us",
      "contact.desc": "Official postal & district addresses for H. Muravani, plus a local browser note logger (for official grievances, always use AP Meekosam / PGRS or call 1100).",
      "addr.villageBadge": "Village Postal Address",
      "addr.districtBadge": "District Administration",
      "form.heading": "Log a Local Issue Note",
      "form.disclaimer": "This form stores notes locally in your browser only. For official complaints to the Government of Andhra Pradesh, submit on",
      "form.disclaimerOr": "or call 1100.",
      "form.name": "Full Name *",
      "form.phone": "Mobile Number *",
      "form.ward": "Area / Landmark *",
      "form.category": "Category *",
      "form.description": "Issue Details *",
      "form.submit": "Save Local Request",
      "tracker.heading": "Saved Local Requests",
      "tracker.clear": "Clear all",
      "tracker.searchPlaceholder": "Search saved ID or keyword...",
      "poll.badge": "Local Feedback Poll",
      "poll.question": "Which village upgrade matters most to you?",
      "poll.change": "Change my vote",
      "footer.desc": "An unofficial community information portal compiling verified public data and official government links for H. Muravani, Kurnool District, Andhra Pradesh.",
      "footer.quickLinks": "Quick Links",
      "footer.sources": "Official Portals",
      "footer.share": "Share this portal",
      "footer.disclaimer": "Verified public sources linked throughout · Not an official government website.",
      "modal.close": "Close"
    },
    te: {
      "utility.tagline": "హెచ్. మురవని · పెద్దకడుబూరు మండలం · కర్నూలు జిల్లా, ఏపీ · పిన్ 518323",
      "nav.home": "హోమ్",
      "nav.about": "గ్రామం గురించి",
      "nav.schemes": "పథకాలు",
      "nav.electricity": "విద్యుత్ అప్‌డేట్‌లు",
      "nav.notices": "వార్తలు",
      "nav.contacts": "నంబర్లు",
      "nav.services": "సేవలు",
      "nav.contact": "సంప్రదించండి",
      "hero.eyebrow": "పెద్దకడుబూరు మండలం · కర్నూలు జిల్లా · ఆంధ్రప్రదేశ్",
      "hero.title": "స్మార్ట్ హెచ్. మురవని గ్రామ సమాచార పోర్టల్",
      "hero.lead": "హెచ్. మురవని (సెన్సస్/LGD పేరు: Hissara Murvari / H Murvari) గురించి ధృవీకరించిన ప్రభుత్వ సమాచారం — 2011 జనాభా లెక్కలు, గ్రామ పంచాయతీ కోడ్‌లు, పాఠశాలలు, ప్రభుత్వ పథకాలు, హెల్ప్‌లైన్ నంబర్లు మరియు అధికారిక పోర్టల్ లింకులు.",
      "hero.ctaPrimary": "గ్రామ వివరాలు చూడండి",
      "hero.ctaSecondary": "ప్రభుత్వ పథకాలు",
      "hero.stat1Label": "అధికారిక పిన్ కోడ్",
      "hero.stat2Label": "LGD గ్రామ కోడ్",
      "hero.stat3Label": "గ్రామ పంచాయతీ కోడ్",
      "hero.zoomHint": "పెద్దదిగా చూడండి",
      "hero.photoSub": "గ్రామ ప్రధాన రహదారి మరియు కొండల దృశ్యం",
      "ticker.label": "ధృవీకరించిన గమనిక",
      "ticker.text": "ఈ పోర్టల్‌లోని గణాంకాలు అధికారిక 2011 జనాభా లెక్కలు మరియు ధృవీకరించిన ప్రభుత్వ రికార్డుల ఆధారంగా మాత్రమే ఇవ్వబడ్డాయి. డెమో లేదా ఊహాజనిత సంఖ్యలు లేవు.",
      "ticker.link": "కర్నూలు జిల్లా పోర్టల్ ↗",
      "about.kicker": "మా గ్రామం గురించి",
      "about.title": "హెచ్. మురవని — ధృవీకరించిన వివరాలు & 2011 జనాభా",
      "about.desc": "ధృవీకరించిన ప్రభుత్వ మూలాల నుండి భౌగోళిక, పరిపాలన, జనాభా, విద్యా మరియు మౌలిక సదుపాయాల వివరాలు.",
      "about.intro": "హెచ్. మురవని (అధికారిక సెన్సస్ మరియు LGD రికార్డులలో Hissara Murvari / H Murvari) ఆంధ్రప్రదేశ్, కర్నూలు జిల్లా, పెద్దకడుబూరు మండలంలోని రెవెన్యూ గ్రామం మరియు గ్రామ పంచాయతీ. ఏప్రిల్ 2022 జిల్లాల పునర్వ్యవస్థీకరణ తర్వాత ఇది కర్నూలు జిల్లాలో కొనసాగుతోంది. మంత్రాలయం అసెంబ్లీ నియోజకవర్గం (సం. 145) మరియు కర్నూలు లోక్‌సభ నియోజకవర్గ పరిధిలో ఉంది.",
      "admin.mandal": "మండలం / బ్లాక్",
      "admin.district": "జిల్లా & రాష్ట్రం",
      "admin.assembly": "అసెంబ్లీ నియోజకవర్గం",
      "admin.parliament": "లోక్‌సభ నియోజకవర్గం",
      "admin.area": "భౌగోళిక విస్తీర్ణం",
      "admin.distance": "ప్రధాన దూరాలు",
      "admin.distanceVal": "పెద్దకడుబూరు / ఎమ్మిగనూరు ~7 కి.మీ · కర్నూలు ~77 కి.మీ",
      "admin.railway": "సమీప రైల్వే స్టేషన్",
      "admin.pincode": "శాఖ తపాలా కార్యాలయం",
      "src.lgd": "అధికారిక మూలం: LGD డైరెక్టరీ ↗",
      "src.kurnool": "అధికారిక మూలం: కర్నూలు జిల్లా పోర్టల్ ↗",
      "src.udise": "అధికారిక మూలం: UDISE+ ↗",
      "unavail.label": "సమాచారం ప్రస్తుతం అందుబాటులో లేదు",
      "infra.heading": "గ్రామ పంచాయతీ, విద్య, ఆరోగ్యం & మౌలిక సదుపాయాలు",
      "gp.title": "గ్రామ పంచాయతీ నాయకత్వం",
      "leader.badge": "ప్రస్తుత సర్పంచ్",
      "leader.sub": "హెచ్. మురవని గ్రామ పంచాయతీ",
      "leader.noteTitle": "ధృవీకరణ గమనిక",
      "desk.title": "సంప్రదింపు డెస్క్ — కాల్ / వాట్సాప్",
      "desk.noPhone": "నంబర్ ఇంకా జోడించలేదు",
      "desk.ready": "కాల్ & వాట్సాప్ సిద్ధంగా ఉంది",
      "desk.placeholder": "సర్పంచ్ U. JANARDHAN కు సందేశం రాయండి (ఉదా: వీధి దీపాలు, నీరు లేదా రహదారి సమస్య)...",
      "desk.call": "కాల్",
      "desk.whatsapp": "వాట్సాప్",
      "gp.unavail": "సర్పంచ్ పేరు పోర్టల్ నిర్వాహకులు అందించారు. పంచాయతీ కార్యదర్శి పేరు మరియు అధికారిక నంబర్ ఇక్కడ ధృవీకరించబడలేదు:",
      "edu.title": "విద్యా సదుపాయాలు",
      "edu.note": "ప్రస్తుత ఉపాధ్యాయుల సంఖ్య మరియు విద్యార్థుల నమోదు: సమాచారం ప్రస్తుతం అందుబాటులో లేదు.",
      "health.title": "ఆరోగ్య సదుపాయాలు",
      "health.desc": "పెద్దకడుబూరు బ్లాక్ ప్రజారోగ్య వ్యవస్థ పరిధిలో ఉంది. అత్యవసర అంబులెన్స్ కోసం 108, ఆరోగ్య సలహా కోసం 104కు కాల్ చేయండి.",
      "health.unavail": "స్థానిక PHC / సబ్-సెంటర్ ఫోన్ నంబర్లు, డాక్టర్ వివరాలు మరియు సమయాలు ఇక్కడ అధికారికంగా ధృవీకరించబడలేదు.",
      "roads.title": "రోడ్లు, తాగునీరు, విద్యుత్ & పోస్ట్",
      "roads.unavail": "ప్రస్తుత తాగునీటి వేళలు, వీధి దీపాల స్థితి మరియు రహదారి మరమ్మతులు: సమాచారం ప్రస్తుతం అందుబాటులో లేదు.",
      "schemes.kicker": "ప్రజా సంక్షేమం",
      "schemes.title": "ప్రభుత్వ పథకాలు",
      "schemes.desc": "అర్హత, స్థితి పరిశీలన మరియు దరఖాస్తుల కోసం అధికారిక భారత ప్రభుత్వ పథకాల వెబ్‌సైట్లకు నేరుగా లింకులు.",
      "sch1.desc": "అర్హులైన రైతు కుటుంబాలకు ఆర్థిక సహాయం అందించే కేంద్ర ప్రభుత్వ పథకం.",
      "sch2.desc": "పక్కా ఇళ్లు లేని గ్రామీణ కుటుంబాలకు సహాయం అందించే ప్రధాన మంత్రి ఆవాస్ యోజన – గ్రామీణ.",
      "sch3.desc": "గ్రామీణ కుటుంబాలకు ఉపాధి హామీ కల్పించే మహాత్మా గాంధీ జాతీయ గ్రామీణ ఉపాధి హామీ పథకం.",
      "sch4.desc": "గ్రామీణ గృహాలకు సురక్షితమైన తాగునీటి కుళాయి కనెక్షన్ల కోసం జాతీయ మిషన్.",
      "sch5.desc": "జాతీయ ఆరోగ్య ప్రాధికార సంస్థ (NHA) అమలు చేస్తున్న ఆరోగ్య భద్రతా పథకం.",
      "sch6.desc": "గ్రామీణ పారిశుధ్యం మరియు వ్యర్థాల నిర్వహణ కోసం స్వచ్ఛ భారత్ మిషన్ (గ్రామీణ).",
      "sch.link": "అధికారిక వెబ్‌సైట్ ↗",
      "schemes.note": "హెచ్. మురవని లబ్ధిదారుల సంఖ్య మరియు స్థానిక మంజూరు జాబితాలు ఇక్కడ ఇవ్వబడలేదు. అధికారిక పోర్టళ్లలో తనిఖీ చేయండి.",
      "elec.kicker": "APSPDCL · కర్నూలు జిల్లా",
      "elec.title": "విద్యుత్ బిల్లు ప్రకటనలు",
      "elec.subtitle": "నెలవారీ విద్యుత్ బిల్లులు, చెల్లింపు రిమైండర్లు మరియు విద్యుత్ సరఫరా సమాచారాన్ని తెలుసుకోండి.",
      "elec.ctaTitle": "మీ APSPDCL విద్యుత్ బిల్లును ఆన్‌లైన్‌లో చెల్లించండి",
      "elec.ctaDesc": "మీ 13-అంకెల సర్వీస్ నంబర్‌తో అధికారిక APSPDCL పోర్టల్‌లో మీ బిల్లును చూసి సురక్షితంగా చెల్లించండి. అధికారిక చివరి తేదీ మరియు మొత్తాన్ని మీ బిల్లులో ఎల్లప్పుడూ ధృవీకరించండి.",
      "elec.payBtn": "విద్యుత్ బిల్లు చెల్లించండి",
      "elec.helpline": "విద్యుత్ హెల్ప్‌లైన్: 1912",
      "elec.filterAll": "అన్నీ",
      "elec.catReminder": "నెలవారీ బిల్లు రిమైండర్",
      "elec.catLastDate": "చెల్లింపు చివరి తేదీ",
      "elec.catShutdown": "విద్యుత్ అంతరాయ ప్రకటన",
      "elec.catMaintenance": "విద్యుత్ నిర్వహణ అప్‌డేట్‌లు",
      "elec.catEmergency": "అత్యవసర విద్యుత్ అప్‌డేట్‌లు",
      "elec.note": "ప్రకటనలను electricity-data.js ద్వారా నిర్వహించవచ్చు. అధికారికంగా నిర్ధారించినప్పుడే చివరి తేదీలు మరియు మొత్తాలు చూపబడతాయి.",
      "notices.kicker": "ప్రకటనల బోర్డు",
      "notices.title": "గ్రామ వార్తలు & ప్రకటనలు",
      "notices.searchPlaceholder": "మీ స్థానిక గమనికలలో వెతకండి...",
      "news.officialBadge": "అధికారిక వార్తల స్థితి",
      "news.unavailTitle": "సమాచారం ప్రస్తుతం అందుబాటులో లేదు",
      "news.unavailDesc": "ఈ స్టాటిక్ పోర్టల్‌కు అధికారిక గ్రామ పంచాయతీ వార్తల ఫీడ్ అనుసంధానించబడలేదు. డెమో ప్రకటనలు తొలగించబడ్డాయి. తాజా అధికారిక ప్రకటనలు, గ్రామ సభ మరియు ఎన్నికల వివరాలకు దిగువ పోర్టళ్లను చూడండి:",
      "noticeForm.heading": "స్థానిక బ్రౌజర్ గమనిక సేవ్ చేయండి",
      "noticeForm.note": "ఈ డివైజ్‌లో మాత్రమే సేవ్ అవుతుంది (అధికారిక ప్రచురణ కాదు)",
      "noticeForm.title": "శీర్షిక *",
      "noticeForm.titlePlaceholder": "శీర్షిక నమోదు చేయండి...",
      "noticeForm.category": "విభాగం *",
      "noticeForm.content": "వివరాలు *",
      "noticeForm.contentPlaceholder": "ఈ బ్రౌజర్‌లో సేవ్ చేయడానికి మీ గమనికను ఇక్కడ రాయండి...",
      "noticeForm.submit": "గమనిక సేవ్ చేయండి",
      "filter.all": "అన్నీ",
      "filter.panchayat": "పంచాయతీ",
      "filter.health": "ఆరోగ్యం",
      "filter.agriculture": "వ్యవసాయం",
      "filter.utilities": "సౌకర్యాలు",
      "contacts.kicker": "ధృవీకరించిన హెల్ప్‌లైన్‌లు",
      "contacts.title": "ముఖ్యమైన నంబర్లు",
      "contacts.searchPlaceholder": "సేవ లేదా నంబర్ వెతకండి...",
      "contacts.note": "ధృవీకరించిన జాతీయ, ఆంధ్రప్రదేశ్ రాష్ట్ర మరియు కర్నూలు జిల్లా నంబర్లు మాత్రమే చూపబడ్డాయి. అధికారికంగా ధృవీకరించలేని గ్రామ నంబర్లు \"సమాచారం ప్రస్తుతం అందుబాటులో లేదు\"గా గుర్తించబడ్డాయి.",
      "services.kicker": "అధికారిక డిజిటల్ సేవలు",
      "services.title": "గ్రామ సేవలు",
      "services.desc": "ఆంధ్రప్రదేశ్ మరియు భారత ప్రభుత్వ పౌర సేవల పోర్టళ్లను నేరుగా యాక్సెస్ చేయండి.",
      "svc1.title": "AP సేవ / గ్రామ-వార్డు సచివాలయం",
      "svc1.desc": "ధృవీకరణ పత్రాలు మరియు గ్రామ సచివాలయ డిజిటల్ సేవల అధికారిక ఆంధ్రప్రదేశ్ పోర్టల్.",
      "svc2.title": "AP ప్రజా ఫిర్యాదులు (మీకోసం)",
      "svc2.desc": "ఆంధ్రప్రదేశ్ ప్రభుత్వ ఫిర్యాదుల నమోదు మరియు ట్రాకింగ్ పోర్టల్ (హెల్ప్‌లైన్: 1100).",
      "svc3.title": "APSPDCL విద్యుత్ సేవలు",
      "svc3.desc": "కర్నూలు జిల్లా విద్యుత్ బిల్లులు మరియు ఫిర్యాదుల అధికారిక పోర్టల్ (హెల్ప్‌లైన్: 1912).",
      "svc4.title": "ఇ-గ్రామ స్వరాజ్ పంచాయతీ పోర్టల్",
      "svc4.desc": "గ్రామ పంచాయతీ వివరాలు, అభివృద్ధి ప్రణాళికలు మరియు రిపోర్టులు (GP కోడ్: 204605).",
      "svc5.title": "ఇండియా పోస్ట్ (పిన్ 518323)",
      "svc5.desc": "హెచ్. మురవని బ్రాంచ్ ఆఫీస్ తపాలా ట్రాకింగ్ మరియు సేవలు (కర్నూలు డివిజన్).",
      "svc6.title": "UDISE+ పాఠశాల డైరెక్టరీ",
      "svc6.desc": "భారత విద్యా మంత్రిత్వ శాఖ పాఠశాల డైరెక్టరీ (ZPHS H. Muravani కోడ్: 28212201008).",
      "contact.kicker": "సంప్రదించండి",
      "contact.title": "మమ్మల్ని సంప్రదించండి",
      "contact.desc": "హెచ్. మురవని మరియు కర్నూలు జిల్లా కలెక్టరేట్ అధికారిక చిరునామాలు (అధికారిక ఫిర్యాదులకు AP మీకోసం లేదా 1100 ఉపయోగించండి).",
      "addr.villageBadge": "గ్రామ తపాలా చిరునామా",
      "addr.districtBadge": "జిల్లా పరిపాలన",
      "form.heading": "స్థానిక సమస్య గమనిక నమోదు",
      "form.disclaimer": "ఈ ఫారమ్ మీ బ్రౌజర్‌లో మాత్రమే సేవ్ అవుతుంది. అధికారిక ఫిర్యాదుల కోసం ఉపయోగించండి:",
      "form.disclaimerOr": "లేదా 1100కి కాల్ చేయండి.",
      "form.name": "పూర్తి పేరు *",
      "form.phone": "మొబైల్ నంబర్ *",
      "form.ward": "ప్రాంతం / గుర్తు *",
      "form.category": "విభాగం *",
      "form.description": "సమస్య వివరాలు *",
      "form.submit": "స్థానిక గమనిక సేవ్ చేయండి",
      "tracker.heading": "సేవ్ చేసిన గమనికలు",
      "tracker.clear": "అన్నీ తొలగించండి",
      "tracker.searchPlaceholder": "ఐడి లేదా పదంతో వెతకండి...",
      "poll.badge": "స్థానిక అభిప్రాయ పోల్",
      "poll.question": "మీకు ఏ గ్రామ అభివృద్ధి ముఖ్యం?",
      "poll.change": "నా ఓటు మార్చండి",
      "footer.desc": "ఆంధ్రప్రదేశ్, కర్నూలు జిల్లా, హెచ్. మురవని కోసం ధృవీకరించిన ప్రభుత్వ సమాచారం మరియు అధికారిక లింకులతో రూపొందించిన అనధికారిక గ్రామ సమాచార పోర్టల్.",
      "footer.quickLinks": "త్వరిత లింకులు",
      "footer.sources": "అధికారిక పోర్టళ్లు",
      "footer.share": "ఈ పోర్టల్‌ను షేర్ చేయండి",
      "footer.disclaimer": "ధృవీకరించిన ప్రభుత్వ మూలాలు జతచేయబడ్డాయి · ఇది అధికారిక ప్రభుత్వ వెబ్‌సైట్ కాదు.",
      "modal.close": "మూసివేయి"
    }
  };

  // Verified Official Emergency, State & Kurnool District Contacts
  const CONTACTS = [
    {
      tag: "Emergency",
      role: "Unified Emergency Helpline (ERSS)",
      sub: "Police, Fire & Ambulance (24×7, Pan-India)",
      phone: "112",
      sourceUrl: "https://112.gov.in",
      sourceLabel: "112.gov.in",
      emergency: true,
      unavailable: false
    },
    {
      tag: "Emergency",
      role: "Police Helpline",
      sub: "Emergency police assistance",
      phone: "100",
      sourceUrl: "https://112.gov.in",
      sourceLabel: "ERSS 112",
      emergency: true,
      unavailable: false
    },
    {
      tag: "Emergency",
      role: "Fire & Rescue",
      sub: "Immediate fire emergency support",
      phone: "101",
      sourceUrl: "https://112.gov.in",
      sourceLabel: "ERSS 112",
      emergency: true,
      unavailable: false
    },
    {
      tag: "Emergency",
      role: "Ambulance Service",
      sub: "Medical emergency response (24×7)",
      phone: "108",
      sourceUrl: "https://kurnool.ap.gov.in",
      sourceLabel: "Kurnool District",
      emergency: true,
      unavailable: false
    },
    {
      tag: "Health",
      role: "AP Health Helpline",
      sub: "Medical advice, health schemes & grievances",
      phone: "104",
      sourceUrl: "https://kurnool.ap.gov.in",
      sourceLabel: "AP Health Support",
      emergency: false,
      unavailable: false
    },
    {
      tag: "Safety",
      role: "Women's Helpline",
      sub: "24×7 women's safety & support",
      phone: "1091",
      sourceUrl: "https://kurnool.ap.gov.in",
      sourceLabel: "District Helplines",
      emergency: false,
      unavailable: false
    },
    {
      tag: "Safety",
      role: "Child Helpline",
      sub: "Emergency support for children",
      phone: "1098",
      sourceUrl: "https://kurnool.ap.gov.in",
      sourceLabel: "District Helplines",
      emergency: false,
      unavailable: false
    },
    {
      tag: "Utilities",
      role: "APSPDCL Electricity Helpline",
      sub: "Power outages & electricity complaints (Kurnool)",
      phone: "1912",
      sourceUrl: "https://www.apspdcl.in/",
      sourceLabel: "apspdcl.in",
      emergency: false,
      unavailable: false
    },
    {
      tag: "Grievance",
      role: "AP State Call Centre (Meekosam)",
      sub: "Public Grievance Redressal System (PGRS)",
      phone: "1100",
      sourceUrl: "https://meekosam.ap.gov.in/",
      sourceLabel: "meekosam.ap.gov.in",
      emergency: false,
      unavailable: false
    },
    {
      tag: "District",
      role: "Kurnool District Collectorate",
      sub: "Collectorate Control Room / Helpline",
      phone: "08518-277305",
      sourceUrl: "https://kurnool.ap.gov.in",
      sourceLabel: "kurnool.ap.gov.in",
      emergency: false,
      unavailable: false
    },
    {
      tag: "Leadership",
      role: `Sarpanch — ${SARPANCH_NAME}`,
      sub: "Present Sarpanch · H. Muravani Gram Panchayat",
      phone: SARPANCH_PHONE,
      sourceUrl: "https://egramswaraj.gov.in",
      sourceLabel: "eGramSwaraj Portal",
      emergency: false,
      unavailable: !SARPANCH_PHONE,
      isSarpanchDesk: true
    },
    {
      tag: "Village",
      role: "H. Muravani PHC / Anganwadi",
      sub: "Local health sub-centre phone (call 104 / 108 for help)",
      phone: "",
      sourceUrl: "https://kurnool.ap.gov.in",
      sourceLabel: "Kurnool District Portal",
      emergency: false,
      unavailable: true
    }
  ];

  // Local browser feedback poll options (starts at 0 — no invented votes)
  const POLL_OPTIONS = [
    { id: "streetlights", label: "Streetlight Maintenance", teLabel: "వీధి దీపాల నిర్వహణ" },
    { id: "road", label: "MDR 117 & Village Roads", teLabel: "MDR 117 & గ్రామ రహదారులు" },
    { id: "water", label: "Drinking Water Supply", teLabel: "తాగునీటి సరఫరా" },
    { id: "drainage", label: "Drainage & Sanitation", teLabel: "డ్రైనేజీ & పారిశుధ్యం" },
    { id: "health_edu", label: "Schools & Healthcare Access", teLabel: "పాఠశాలలు & ఆరోగ్య సదుపాయాలు" }
  ];

  let currentLang = "en";
  let activeFilter = "all";
  let activeElecFilter = "all";
  let activeTicketStatus = "all";
  let lastFocusedEl = null;
  let toastTimer = null;

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function escapeHTML(str) {
    return String(str).replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[ch]));
  }

  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2600);
  }

  // Theme
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }

  function initTheme() {
    let saved = "light";
    try {
      saved = localStorage.getItem(THEME_STORAGE_KEY) || "light";
    } catch {
      saved = "light";
    }
    applyTheme(saved);
  }

  // Live Clock
  function updateClock() {
    const el = $("#liveClock");
    if (!el) return;
    el.textContent = new Date().toLocaleString("en-IN", {
      weekday: "short",
      hour: "numeric",
      minute: "2-digit",
      hour12: true
    });
  }

  // Animated count-up for verified Census 2011 figures
  function initCounters() {
    const counters = $$("[data-count]");
    if (!counters.length) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const animateCounter = (el) => {
      const target = Number(el.dataset.count);
      if (!Number.isFinite(target)) return;
      const duration = 900;
      const start = performance.now();
      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(target * eased).toLocaleString("en-US");
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );
    counters.forEach((el) => obs.observe(el));
  }

  // Scroll Reveal
  function initScrollReveal() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const targets = $$(".service-card, .infra-card, .stat-card, .address-card");
    targets.forEach((el) => el.classList.add("reveal"));
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    targets.forEach((el) => obs.observe(el));
  }

  // Local Requests storage (starts EMPTY — zero fake tickets)
  function loadTickets() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveTickets(tickets) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets));
    } catch {
      // Ignore storage errors
    }
  }

  // Local Browser Notes storage (starts EMPTY — zero fake announcements)
  function loadCustomNotices() {
    try {
      const raw = localStorage.getItem(NOTICES_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveCustomNotices(list) {
    try {
      localStorage.setItem(NOTICES_STORAGE_KEY, JSON.stringify(list));
    } catch {
      // Ignore storage errors
    }
  }

  function getOrderedNotes() {
    const custom = loadCustomNotices();
    return [...custom.filter((n) => n.pinned), ...custom.filter((n) => !n.pinned)];
  }

  // Local Feedback Poll (starts at 0 — zero fake votes)
  function loadPollState() {
    try {
      const raw = localStorage.getItem(POLL_STORAGE_KEY);
      if (!raw) return { votedId: null };
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : { votedId: null };
    } catch {
      return { votedId: null };
    }
  }

  function savePollState(state) {
    try {
      localStorage.setItem(POLL_STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage errors
    }
  }

  function renderPoll() {
    const container = $("#pollOptions");
    const totalEl = $("#pollTotalVotes");
    const changeBtn = $("#pollChangeBtn");
    if (!container) return;

    const { votedId } = loadPollState();
    const totalVotes = votedId ? 1 : 0;

    if (totalEl) totalEl.textContent = `${totalVotes} ${currentLang === "te" ? "ఓటు" : totalVotes === 1 ? "vote" : "votes"}`;
    if (changeBtn) changeBtn.hidden = !votedId;

    container.innerHTML = POLL_OPTIONS.map((o) => {
      const isSelected = o.id === votedId;
      const pct = isSelected ? 100 : 0;
      const label = currentLang === "te" ? o.teLabel : o.label;
      return `
      <button type="button" class="poll-option ${isSelected ? "selected" : ""}" data-poll-id="${escapeHTML(o.id)}">
        <span class="poll-bar" style="width: ${pct}%;"></span>
        <span class="poll-option-inner">
          <span>${isSelected ? "✓ " : ""}${escapeHTML(label)}</span>
          ${votedId ? `<span class="poll-percent">${pct}%</span>` : ""}
        </span>
      </button>`;
    }).join("");
  }

  // Render Electricity Bill Announcements (from electricity-data.js)
  const ELEC_CATEGORY_META = {
    "bill-reminder": { label: "Monthly Bill Reminder", teLabel: "నెలవారీ బిల్లు రిమైండర్" },
    "last-date": { label: "Last Date for Bill Payment", teLabel: "చెల్లింపు చివరి తేదీ" },
    "shutdown": { label: "Power Shutdown Notice", teLabel: "విద్యుత్ అంతరాయ ప్రకటన" },
    "maintenance": { label: "Electricity Maintenance Updates", teLabel: "విద్యుత్ నిర్వహణ అప్‌డేట్‌లు" },
    "emergency": { label: "Emergency Electricity Updates", teLabel: "అత్యవసర విద్యుత్ అప్‌డేట్‌లు" }
  };

  function getElecIcon(category) {
    if (category === "shutdown" || category === "emergency") {
      return `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`;
    }
    if (category === "maintenance") {
      return `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg>`;
    }
    if (category === "last-date") {
      return `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>`;
    }
    return `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>`;
  }

  function renderElectricity() {
    const container = $("#electricityList");
    if (!container) return;

    const items = Array.isArray(window.ELECTRICITY_ANNOUNCEMENTS)
      ? window.ELECTRICITY_ANNOUNCEMENTS
      : [];
    const defaultPayUrl = window.OFFICIAL_ELECTRICITY_PAYMENT_URL || "https://www.apspdcl.in/";

    const filtered = items.filter(
      (item) => activeElecFilter === "all" || item.category === activeElecFilter
    );

    if (!filtered.length) {
      const msg =
        currentLang === "te"
          ? "ఈ విభాగంలో ప్రస్తుతం అధికారిక విద్యుత్ ప్రకటనలు లేవు. తాజా వివరాల కోసం apspdcl.in లేదా హెల్ప్‌లైన్ 1912 చూడండి."
          : "No active announcements in this category right now. Check apspdcl.in or call 1912 for live power supply updates.";
      container.innerHTML = `<div class="empty-state">${msg} <a href="${escapeHTML(defaultPayUrl)}" target="_blank" rel="noopener noreferrer" class="inline-link">apspdcl.in ↗</a></div>`;
      return;
    }

    container.innerHTML = filtered
      .map((item) => {
        const meta = ELEC_CATEGORY_META[item.category] || ELEC_CATEGORY_META["bill-reminder"];
        const catLabel = currentLang === "te" ? meta.teLabel : meta.label;
        const payUrl = item.paymentUrl || defaultPayUrl;
        const dueDisplay = item.dueDate
          ? escapeHTML(item.dueDate)
          : currentLang === "te"
            ? "మీ అధికారిక బిల్లులో తనిఖీ చేయండి"
            : "Check your official bill";
        const monthDisplay = item.month ? escapeHTML(item.month) : "";
        const publishedDisplay = item.publishedDate
          ? `${currentLang === "te" ? "ప్రచురించిన తేదీ" : "Published"}: ${escapeHTML(item.publishedDate)}`
          : currentLang === "te"
            ? "అధికారిక చెల్లింపు: apspdcl.in"
            : "Official portal: apspdcl.in";
        const payBtnText =
          currentLang === "te" ? "విద్యుత్ బిల్లు చెల్లించండి ↗" : "Pay Electricity Bill ↗";

        return `
        <article class="elec-card ${item.urgent ? "urgent" : ""}">
          <div class="elec-card-top">
            <div class="elec-badge-group">
              <span class="elec-cat-badge ${escapeHTML(item.category)}">
                ${getElecIcon(item.category)}
                ${escapeHTML(catLabel)}
              </span>
              ${item.urgent ? `<span class="elec-urgent-badge">${currentLang === "te" ? "అత్యవసరం" : "Urgent"}</span>` : ""}
            </div>
            ${monthDisplay ? `<span class="elec-month">${monthDisplay}</span>` : ""}
          </div>
          <h3>${escapeHTML(item.title)}</h3>
          <p class="elec-desc">${escapeHTML(item.description)}</p>
          <div class="elec-meta-grid">
            <div>
              <span class="elec-meta-label">${currentLang === "te" ? "చెల్లింపు చివరి తేదీ" : "Payment Due Date"}</span>
              <strong>${dueDisplay}</strong>
            </div>
            <div>
              <span class="elec-meta-label">${currentLang === "te" ? "విద్యుత్ సంస్థ" : "Provider & Helpline"}</span>
              <strong>APSPDCL · 1912</strong>
            </div>
          </div>
          ${item.instructions ? `<p class="elec-instructions">${escapeHTML(item.instructions)}</p>` : ""}
          <div class="elec-card-footer">
            <span class="elec-published">${publishedDisplay}</span>
            <a href="${escapeHTML(payUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
              ${payBtnText}
            </a>
          </div>
        </article>`;
      })
      .join("");
  }

  // Render Local Notes
  function renderNotices() {
    const query = ($("#noticeSearch")?.value || "").trim().toLowerCase();
    const container = $("#noticeList");
    const allNotes = getOrderedNotes();

    if (!allNotes.length) {
      container.innerHTML = `<div class="empty-state">No local notes saved on this device yet. Use the form above to save a personal reminder.</div>`;
      return;
    }

    const filtered = allNotes.filter((n) => {
      const matchesCategory = activeFilter === "all" || n.category === activeFilter;
      const matchesQuery =
        !query ||
        n.title.toLowerCase().includes(query) ||
        n.summary.toLowerCase().includes(query) ||
        (n.details && n.details.toLowerCase().includes(query)) ||
        n.category.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });

    if (!filtered.length) {
      container.innerHTML = `<div class="empty-state">No saved notes match your search. <button type="button" id="resetNoticeFilters" class="card-link btn-link">Reset filters</button></div>`;
      return;
    }

    container.innerHTML = filtered
      .map(
        (n) => `
      <article class="notice-card">
        <div class="notice-meta">
          <div class="notice-badges">
            <span class="badge ${escapeHTML(n.category)}">${escapeHTML(n.category)}</span>
            ${n.pinned ? `<span class="badge pinned">Pinned</span>` : ""}
            <span class="badge custom">Local Note</span>
          </div>
          <span class="meta-date">${escapeHTML(n.date)}</span>
        </div>
        <h3>${escapeHTML(n.title)}</h3>
        <p>${escapeHTML(n.summary)}</p>
        <div class="notice-actions-row">
          <button type="button" class="card-link btn-link notice-open-btn" data-notice-id="${escapeHTML(n.id)}">
            Read note →
          </button>
          <span class="notice-card-btns">
            <button type="button" class="text-pin-btn notice-pin-btn" data-notice-id="${escapeHTML(n.id)}">${n.pinned ? "Unpin" : "Pin"}</button>
            <button type="button" class="text-danger-btn notice-delete-btn" data-notice-id="${escapeHTML(n.id)}">Delete</button>
          </span>
        </div>
      </article>`
      )
      .join("");
  }

  // Render Ticket Status Filter Pills
  function renderTicketStatusBar() {
    const bar = $("#ticketStatusBar");
    if (!bar) return;
    const all = loadTickets();
    const counts = {
      all: all.length,
      "Saved Locally": all.filter((t) => t.status === "Saved Locally").length
    };
    bar.innerHTML = `
      <button type="button" class="status-pill ${activeTicketStatus === "all" ? "active" : ""}" data-status-filter="all">All (${counts.all})</button>
      <button type="button" class="status-pill ${activeTicketStatus === "Saved Locally" ? "active" : ""}" data-status-filter="Saved Locally">Saved Locally (${counts["Saved Locally"]})</button>
    `;
  }

  // Render Local Requests
  function renderTickets() {
    renderTicketStatusBar();
    const query = ($("#ticketSearch")?.value || "").trim().toLowerCase();
    const container = $("#ticketList");
    const all = loadTickets();

    if (!all.length) {
      container.innerHTML = `<div class="empty-state">No local requests saved yet. For official complaints, submit on <a href="https://meekosam.ap.gov.in/" target="_blank" rel="noopener noreferrer" class="inline-link">meekosam.ap.gov.in ↗</a> or call <strong>1100</strong>.</div>`;
      return;
    }

    const tickets = all.filter((t) => {
      const matchesStatus = activeTicketStatus === "all" || t.status === activeTicketStatus;
      const matchesQuery =
        !query ||
        t.id.toLowerCase().includes(query) ||
        t.category.toLowerCase().includes(query) ||
        t.ward.toLowerCase().includes(query) ||
        t.description.toLowerCase().includes(query);
      return matchesStatus && matchesQuery;
    });

    if (!tickets.length) {
      container.innerHTML = `<div class="empty-state">No matching local requests found.</div>`;
      return;
    }

    container.innerHTML = tickets
      .map(
        (t) => `
      <div class="ticket-item">
        <div class="ticket-top">
          <span class="ticket-id">${escapeHTML(t.id)}</span>
          <span class="ticket-status submitted">${escapeHTML(t.status)}</span>
        </div>
        <p class="ticket-title">${escapeHTML(t.category)}</p>
        <p class="ticket-desc">${escapeHTML(t.description)}</p>
        <div class="ticket-foot">
          <span>${escapeHTML(t.ward)}</span>
          <span>${escapeHTML(t.date)}</span>
        </div>
      </div>`
      )
      .join("");
  }

  // Render Verified Contacts
  function renderContacts() {
    const query = ($("#contactSearch")?.value || "").trim().toLowerCase();
    const container = $("#contactGrid");
    const filtered = CONTACTS.filter((c) => {
      if (!query) return true;
      return (
        c.role.toLowerCase().includes(query) ||
        c.sub.toLowerCase().includes(query) ||
        c.tag.toLowerCase().includes(query) ||
        c.phone.toLowerCase().includes(query)
      );
    });

    if (!filtered.length) {
      container.innerHTML = `<div class="empty-state">No verified contacts match your search.</div>`;
      return;
    }

    container.innerHTML = filtered
      .map((c) => {
        if (c.isSarpanchDesk && !c.phone) {
          return `
          <article class="contact-card">
            <span class="contact-tag">${escapeHTML(c.tag)}</span>
            <h3>${escapeHTML(c.role)}</h3>
            <p class="contact-sub">${escapeHTML(c.sub)}</p>
            <p class="contact-unavail-text">${currentLang === "te" ? "ఫోన్ / వాట్సాప్ నంబర్ ఇంకా జోడించలేదు" : "Phone / WhatsApp number not added yet"}</p>
            <a href="#sarpanchDesk" class="source-link">${currentLang === "te" ? "కాంటాక్ట్ డెస్క్ తెరవండి →" : "Open Contact Desk (WhatsApp) →"}</a>
          </article>`;
        }

        if (c.unavailable) {
          return `
          <article class="contact-card unavailable">
            <span class="contact-tag">${escapeHTML(c.tag)}</span>
            <h3>${escapeHTML(c.role)}</h3>
            <p class="contact-sub">${escapeHTML(c.sub)}</p>
            <p class="contact-unavail-text">${currentLang === "te" ? "సమాచారం ప్రస్తుతం అందుబాటులో లేదు" : "Information currently unavailable"}</p>
            <a href="${escapeHTML(c.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="source-link">
              View Official Source: ${escapeHTML(c.sourceLabel)} ↗
            </a>
          </article>`;
        }

        const dialTarget = c.phone.replace(/[^0-9]/g, "");
        return `
        <article class="contact-card ${c.emergency ? "emergency" : ""}">
          <span class="contact-tag">${escapeHTML(c.tag)}</span>
          <h3>${escapeHTML(c.role)}</h3>
          <p class="contact-sub">${escapeHTML(c.sub)}</p>
          <div class="contact-phone-row">
            <a class="contact-phone" href="tel:${escapeHTML(dialTarget)}">${escapeHTML(c.phone)}</a>
            <button type="button" class="copy-btn" data-copy="${escapeHTML(c.phone)}">Copy</button>
          </div>
          <a href="${escapeHTML(c.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="source-link">
            Source: ${escapeHTML(c.sourceLabel)} ↗
          </a>
        </article>`;
      })
      .join("");
  }

  // Modals
  function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    lastFocusedEl = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    const closeBtn = modal.querySelector(".modal-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  // Language Switcher
  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang === "te" ? "te" : "en";
    const dict = TRANSLATIONS[lang];

    $$("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });

    $$("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key]) el.setAttribute("placeholder", dict[key]);
    });

    $("#langToggle").textContent = lang === "en" ? "తెలుగు" : "English";
    const statusEl = $("#sarpanchPhoneStatus");
    if (statusEl) {
      const hasPhone = SARPANCH_PHONE.replace(/[^0-9]/g, "").length >= 10;
      statusEl.textContent = dict[hasPhone ? "desk.ready" : "desk.noPhone"];
    }
    renderPoll();
    renderElectricity();
    renderContacts();
  }

  // Events
  function initEvents() {
    const yearEl = $("#currentYear");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    // Language toggle
    $("#langToggle").addEventListener("click", () => {
      const next = currentLang === "en" ? "te" : "en";
      applyLanguage(next);
      showToast(next === "te" ? "తెలుగు భాషలోకి మార్చబడింది" : "Switched to English");
    });

    // Dark / Light theme toggle
    $("#themeToggle").addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      showToast(next === "dark" ? "Dark mode enabled" : "Light mode enabled");
    });

    // Scroll progress bar & back-to-top
    const scrollProgress = $("#scrollProgress");
    const backToTop = $("#backToTop");
    window.addEventListener(
      "scroll",
      () => {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min((window.scrollY / docHeight) * 100, 100) : 0;
        if (scrollProgress) scrollProgress.style.width = `${pct}%`;
        if (backToTop) backToTop.classList.toggle("visible", window.scrollY > 420);
      },
      { passive: true }
    );

    if (backToTop) {
      backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    // Mobile nav menu
    const navToggle = $("#navToggle");
    const navMenu = $("#navMenu");
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    $$("#navMenu a").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });

    // Active nav link on scroll
    const sections = $$("main section[id]");
    const navLinks = $$(".site-nav .nav-link");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((s) => observer.observe(s));

    // Hero lightbox
    $("#heroPhotoBtn").addEventListener("click", () => openModal("lightboxModal"));

    // Electricity announcement filter tabs
    $$(".elec-filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeElecFilter = btn.dataset.elecFilter;
        $$(".elec-filter-btn").forEach((b) => {
          const active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-selected", String(active));
        });
        renderElectricity();
      });
    });

    // Local note filter tabs & search
    $$(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.dataset.filter;
        $$(".filter-btn").forEach((b) => {
          const active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-selected", String(active));
        });
        renderNotices();
      });
    });

    $("#noticeSearch").addEventListener("input", renderNotices);

    // Save local browser note
    const noticeForm = $("#noticeForm");
    const noticeFeedback = $("#noticeFeedback");
    noticeForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const title = $("#nTitle").value.trim();
      const category = $("#nCategory").value;
      const content = $("#nContent").value.trim();

      noticeFeedback.hidden = false;
      if (!title || !content) {
        noticeFeedback.className = "composer-feedback error";
        noticeFeedback.textContent = "Please enter both a headline and details.";
        return;
      }

      const today = new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
      });

      const summary = content.length > 150 ? `${content.slice(0, 147).trim()}...` : content;
      const customList = loadCustomNotices();
      customList.unshift({
        id: `local-${Date.now()}`,
        category,
        date: today,
        title,
        summary,
        details: content,
        pinned: false
      });
      saveCustomNotices(customList);

      if (activeFilter !== "all" && activeFilter !== category) {
        const allBtn = $('.filter-btn[data-filter="all"]');
        if (allBtn) allBtn.click();
      } else {
        renderNotices();
      }

      noticeForm.reset();
      noticeFeedback.className = "composer-feedback success";
      noticeFeedback.textContent = "Saved locally in this browser.";
      showToast("Local note saved");
    });

    // Note actions: open modal, pin/unpin, delete, reset filters
    $("#noticeList").addEventListener("click", (e) => {
      if (e.target.closest("#resetNoticeFilters")) {
        $("#noticeSearch").value = "";
        const allBtn = $('.filter-btn[data-filter="all"]');
        if (allBtn) allBtn.click();
        return;
      }

      const pinBtn = e.target.closest(".notice-pin-btn");
      if (pinBtn) {
        const id = pinBtn.dataset.noticeId;
        saveCustomNotices(
          loadCustomNotices().map((n) => (String(n.id) === id ? { ...n, pinned: !n.pinned } : n))
        );
        renderNotices();
        showToast("Pin status updated");
        return;
      }

      const delBtn = e.target.closest(".notice-delete-btn");
      if (delBtn) {
        const id = delBtn.dataset.noticeId;
        saveCustomNotices(loadCustomNotices().filter((n) => String(n.id) !== id));
        renderNotices();
        showToast("Local note deleted");
        return;
      }

      const btn = e.target.closest(".notice-open-btn");
      if (!btn) return;
      const notice = getOrderedNotes().find((n) => String(n.id) === btn.dataset.noticeId);
      if (!notice) return;
      const tag = $("#noticeModalTag");
      tag.textContent = notice.category;
      tag.className = `badge ${notice.category}`;
      $("#noticeModalDate").textContent = notice.date;
      $("#noticeModalTitle").textContent = notice.title;
      $("#noticeModalBody").textContent = notice.details;
      openModal("noticeModal");
    });

    // Close modals
    document.addEventListener("click", (e) => {
      const closeTarget = e.target.closest("[data-close]");
      if (closeTarget) closeModal(closeTarget.dataset.close);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeModal("noticeModal");
        closeModal("lightboxModal");
      }
    });

    // Sarpanch Contact Desk: Direct Call & WhatsApp
    const cleanPhone = SARPANCH_PHONE.replace(/[^0-9]/g, "");
    const phoneStatusEl = $("#sarpanchPhoneStatus");
    const callBtn = $("#sarpanchCallBtn");
    const waBtn = $("#sarpanchWhatsappBtn");

    function updateDeskStatus() {
      if (!phoneStatusEl) return;
      if (cleanPhone.length >= 10) {
        phoneStatusEl.classList.add("ready");
        phoneStatusEl.textContent = TRANSLATIONS[currentLang]["desk.ready"];
      } else {
        phoneStatusEl.classList.remove("ready");
        phoneStatusEl.textContent = TRANSLATIONS[currentLang]["desk.noPhone"];
      }
    }
    updateDeskStatus();

    if (callBtn) {
      if (cleanPhone.length >= 10) {
        callBtn.setAttribute("href", `tel:+91${cleanPhone.slice(-10)}`);
      } else {
        callBtn.addEventListener("click", (e) => {
          e.preventDefault();
          showToast(
            currentLang === "te"
              ? "కాల్ చేయడానికి ముందు script.js లో SARPANCH_PHONE జోడించండి."
              : "Phone number not added yet — add SARPANCH_PHONE in script.js to enable direct calling."
          );
        });
      }
    }

    if (waBtn) {
      waBtn.addEventListener("click", () => {
        const msgInput = $("#sarpanchMsg");
        const rawMsg = (msgInput?.value || "").trim();
        const defaultMsg = `Namaskaram ${SARPANCH_NAME} garu (Sarpanch, H. Muravani). I am reaching out from the Smart H Muravani portal.`;
        const finalMsg = rawMsg || defaultMsg;
        const encoded = encodeURIComponent(finalMsg);
        const waUrl =
          cleanPhone.length >= 10
            ? `https://wa.me/91${cleanPhone.slice(-10)}?text=${encoded}`
            : `https://wa.me/?text=${encoded}`;
        window.open(waUrl, "_blank", "noopener,noreferrer");
        showToast(
          cleanPhone.length >= 10
            ? "Opening WhatsApp chat..."
            : "Opening WhatsApp — select Sarpanch contact to send"
        );
      });
    }

    // Contact search & copy number
    $("#contactSearch").addEventListener("input", renderContacts);
    $("#contactGrid").addEventListener("click", async (e) => {
      const btn = e.target.closest(".copy-btn");
      if (!btn) return;
      const text = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(text);
        showToast(`Copied: ${text}`);
      } catch {
        showToast(text);
      }
    });

    // Share portal
    const shareBtn = $("#sharePortalBtn");
    if (shareBtn) {
      shareBtn.addEventListener("click", async () => {
        const shareData = {
          title: "Smart H Muravani — Village Information Portal",
          text: "Verified public data and official government links for H. Muravani, Kurnool District, AP.",
          url: window.location.href
        };
        try {
          if (navigator.share) {
            await navigator.share(shareData);
          } else {
            await navigator.clipboard.writeText(window.location.href);
            showToast("Portal link copied!");
          }
        } catch {
          // Cancelled by user
        }
      });
    }

    // Local request logger form
    const form = $("#grievanceForm");
    const feedback = $("#formFeedback");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#gName").value.trim();
      const phone = $("#gPhone").value.trim();
      const ward = $("#gWard").value.trim();
      const category = $("#gCategory").value;
      const description = $("#gDescription").value.trim();

      feedback.hidden = false;
      if (!name || !ward || !category || !description || !/^\d{10}$/.test(phone)) {
        feedback.className = "form-feedback error";
        feedback.textContent = "Please complete all required fields and enter a valid 10-digit mobile number.";
        return;
      }

      const tickets = loadTickets();
      const nextNum =
        tickets.reduce((max, t) => {
          const n = parseInt(String(t.id).replace(/\D/g, ""), 10);
          return Number.isFinite(n) && n > max ? n : max;
        }, 1000) + 1;

      const today = new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
      });

      const newTicket = {
        id: `NOTE-${nextNum}`,
        name,
        ward,
        category,
        description,
        status: "Saved Locally",
        date: today
      };

      tickets.unshift(newTicket);
      saveTickets(tickets);
      renderTickets();
      form.reset();

      feedback.className = "form-feedback success";
      feedback.textContent = `Saved locally as ${newTicket.id}. For official submission, please use meekosam.ap.gov.in or call 1100.`;
      showToast(`Saved note ${newTicket.id}`);
    });

    // Ticket status pills, search, clear
    const statusBar = $("#ticketStatusBar");
    if (statusBar) {
      statusBar.addEventListener("click", (e) => {
        const pill = e.target.closest(".status-pill");
        if (!pill) return;
        activeTicketStatus = pill.dataset.statusFilter;
        renderTickets();
      });
    }

    $("#ticketSearch").addEventListener("input", renderTickets);
    $("#clearTicketsBtn").addEventListener("click", () => {
      localStorage.removeItem(STORAGE_KEY);
      activeTicketStatus = "all";
      $("#ticketSearch").value = "";
      renderTickets();
      showToast("Saved local requests cleared");
    });

    // Local feedback poll
    const pollOptions = $("#pollOptions");
    if (pollOptions) {
      pollOptions.addEventListener("click", (e) => {
        const btn = e.target.closest(".poll-option");
        if (!btn) return;
        savePollState({ votedId: btn.dataset.pollId });
        renderPoll();
        showToast(currentLang === "te" ? "మీ ఎంపిక సేవ్ చేయబడింది" : "Preference saved locally");
      });
    }

    const pollChangeBtn = $("#pollChangeBtn");
    if (pollChangeBtn) {
      pollChangeBtn.addEventListener("click", () => {
        savePollState({ votedId: null });
        renderPoll();
      });
    }
  }

  // Init
  initTheme();
  updateClock();
  setInterval(updateClock, 30000);
  renderPoll();
  renderElectricity();
  renderNotices();
  renderTickets();
  renderContacts();
  initEvents();
  initCounters();
  initScrollReveal();
})();
