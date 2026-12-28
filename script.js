(() => {
  "use strict";

  const STORAGE_KEY = "hmuravani_grievances_v1";
  const NOTICES_STORAGE_KEY = "hmuravani_notices_v1";
  const POLL_STORAGE_KEY = "hmuravani_poll_v1";
  const THEME_STORAGE_KEY = "hmuravani_theme_v1";

  // Bilingual UI dictionary (English & Telugu)
  const TRANSLATIONS = {
    en: {
      "utility.tagline": "H. Muravani Gram Panchayat · MDR 117 Corridor",
      "utility.hours": "Office: Mon–Sat, 9:30 AM – 5:00 PM",
      "nav.home": "Home",
      "nav.services": "Services",
      "nav.overview": "Village",
      "nav.population": "Population",
      "nav.community": "Community",
      "nav.notices": "Notices",
      "nav.grievance": "Grievances",
      "nav.contacts": "Directory",
      "nav.report": "Report Issue",
      "hero.eyebrow": "Connected Rural Community · హెచ్. మురవని",
      "hero.title": "Smart Digital Gateway for H. Muravani",
      "hero.lead": "Access Gram Panchayat services, read local announcements, report civic issues on MDR 117 and village wards, and find essential community contacts — all in one place.",
      "hero.ctaPrimary": "Submit a Grievance",
      "hero.ctaSecondary": "Explore Services",
      "hero.stat1Value": "24/7",
      "hero.stat1Label": "Online issue logging",
      "hero.stat2Value": "MDR 117",
      "hero.stat2Label": "Main village road link",
      "hero.stat3Value": "EN / తె",
      "hero.stat3Label": "Bilingual interface",
      "hero.zoomHint": "Tap to enlarge",
      "hero.photoSub": "Village entrance lane & hillside backdrop",
      "ticker.label": "Latest Update",
      "ticker.text": "Gram Sabha meeting scheduled for next Monday at 10:00 AM near the Panchayat office — agenda includes road repair updates along MDR 117 and water tank maintenance.",
      "ticker.link": "View all →",
      "services.kicker": "Citizen Services",
      "services.title": "Essential Services at Your Fingertips",
      "services.desc": "Select a service category to jump directly to reporting, information, or local contacts.",
      "svc1.title": "e-Grama Certificates",
      "svc1.desc": "Guidance for birth, residence, and income certificate applications through the village secretariat.",
      "svc2.title": "Drinking Water Supply",
      "svc2.desc": "Track tank cleaning notices, pipeline repairs, and report low-pressure or leakage issues by ward.",
      "svc3.title": "Electricity & Streetlights",
      "svc3.desc": "Log non-working poles, loose overhead cables, or power outage complaints for quicker follow-up.",
      "svc4.title": "Roads & Sanitation",
      "svc4.desc": "Report potholes, drainage blockages, or roadside waste collection needs along MDR 117 and lanes.",
      "svc5.title": "Health & Anganwadi",
      "svc5.desc": "Immunization camp dates, maternal nutrition updates, and local health worker contact details.",
      "svc6.title": "Agriculture & Weather",
      "svc6.desc": "Seed distribution notices, crop advisory camps, and seasonal irrigation reminders for farmers.",
      "svc.contactLink": "Find office contact →",
      "svc.reportLink": "Report an issue →",
      "svc.healthLink": "View health camps →",
      "svc.agriLink": "View farm updates →",
      "overview.kicker": "Village Snapshot",
      "overview.title": "Rooted in Tradition, Moving Toward Smart Governance",
      "overview.desc": "H. Muravani (హెచ్. మురవని) is a scenic rural community framed by greenery and distant hills, connected through the MDR 117 road corridor. This portal brings transparent communication, timely civic reporting, and digital convenience to every household.",
      "overview.point1": "Dedicated ward-wise civic issue tracking",
      "overview.point2": "Centralized notices for Panchayat, health, and farming",
      "overview.point3": "Simple bilingual interface designed for mobile phones",
      "leader.badge": "Present Sarpanch",
      "leader.name": "Janardhan",
      "leader.sub": "H. Muravani Gram Panchayat",
      "leader.cta": "Contact Desk",
      "overview.note": "Note: Metrics shown are sample placeholders for this demo portal. Replace them with official Gram Panchayat census figures.",
      "stat.households": "Families",
      "stat.residents": "Residents",
      "stat.wards": "Active Wards",
      "stat.mobile": "Mobile-Ready Portal",
      "pop.kicker": "Demographics",
      "pop.title": "Village Population & Statistics",
      "pop.desc": "Overview of H. Muravani's residents, houses, and families at a glance.",
      "pop.pillTotal": "All Residents",
      "pop.pillWards": "6 Wards",
      "pop.pillAvg": "~4.2 / family",
      "pop.totalPopulation": "Total Population",
      "pop.totalPopulationDesc": "Total number of people living in the village.",
      "pop.totalHouses": "Total Houses",
      "pop.totalHousesDesc": "Total number of houses in the village.",
      "pop.totalFamilies": "Total Families",
      "pop.totalFamiliesDesc": "Total number of families living in the village.",
      "community.kicker": "Community Pulse",
      "community.title": "Inside H. Muravani & Priority Poll",
      "community.desc": "Explore key local spots across the village and cast your vote on the next priority improvement.",
      "fac1.title": "MDR 117 Main Road",
      "fac1.desc": "Primary entrance corridor connecting the village with nearby towns.",
      "fac2.title": "Gram Panchayat Office",
      "fac2.desc": "Central hub for citizen certificates, Gram Sabha, and local records.",
      "fac3.title": "Community Water Tank",
      "fac3.desc": "Overhead drinking water storage serving village wards regularly.",
      "fac4.title": "School & Anganwadi",
      "fac4.desc": "Primary education, nutrition support, and child immunization center.",
      "fac5.title": "Streetlight Network",
      "fac5.desc": "Evening illumination along main lanes and ward crossings.",
      "fac6.title": "Green Hills & Fields",
      "fac6.desc": "Scenic farmland backdrop surrounding the H. Muravani settlement.",
      "poll.badge": "Community Poll",
      "poll.question": "Which village upgrade should be prioritized next?",
      "poll.sub": "Tap an option to vote. Your choice is saved locally in this browser.",
      "poll.change": "Change my vote",
      "notices.kicker": "Public Notice Board",
      "notices.title": "Announcements & Local Updates",
      "notices.searchPlaceholder": "Search notices...",
      "noticeForm.heading": "Post an Announcement or Local Update",
      "noticeForm.note": "Saved in this browser",
      "noticeForm.title": "Headline / Title *",
      "noticeForm.titlePlaceholder": "e.g., Water supply maintenance tomorrow",
      "noticeForm.category": "Category *",
      "noticeForm.content": "Announcement Details *",
      "noticeForm.contentPlaceholder": "Type your announcement or local update here...",
      "noticeForm.submit": "Publish Announcement",
      "filter.all": "All",
      "filter.panchayat": "Panchayat",
      "filter.health": "Health",
      "filter.agriculture": "Agriculture",
      "filter.utilities": "Utilities",
      "grievance.kicker": "Citizen Helpdesk",
      "grievance.title": "Report an Issue or Track Requests",
      "grievance.desc": "Submissions are saved locally in your browser for this demo and assigned a tracking ID immediately.",
      "form.heading": "Submit a Civic Request",
      "form.name": "Full Name *",
      "form.phone": "Mobile Number *",
      "form.ward": "Ward / Area *",
      "form.category": "Category *",
      "form.description": "Issue Details *",
      "form.submit": "Submit Request",
      "tracker.heading": "Recent Requests",
      "tracker.clear": "Reset demo list",
      "tracker.searchPlaceholder": "Track by ID (e.g., MRV-1001) or keyword...",
      "contacts.kicker": "Quick Directory",
      "contacts.title": "Village Office & Emergency Contacts",
      "contacts.searchPlaceholder": "Search role or service...",
      "contacts.note": "Standard national emergency numbers (112, 108, 101) are active across India. Village office contact numbers below are sample placeholders — update with official local numbers.",
      "footer.desc": "A clean, citizen-friendly community web portal built for H. Muravani residents to access services, local announcements, and grievance tracking.",
      "footer.quickLinks": "Quick Links",
      "footer.location": "Village Location",
      "footer.share": "Share this portal",
      "footer.demoNotice": "Community portal template — sample data shown for preview.",
      "modal.close": "Close"
    },
    te: {
      "utility.tagline": "హెచ్. మురవని గ్రామ పంచాయతీ · MDR 117 రహదారి",
      "utility.hours": "కార్యాలయం: సోమ–శని, ఉ. 9:30 – సా. 5:00",
      "nav.home": "హోమ్",
      "nav.services": "సేవలు",
      "nav.overview": "గ్రామం",
      "nav.population": "జనాభా",
      "nav.community": "సమాజం",
      "nav.notices": "ప్రకటనలు",
      "nav.grievance": "ఫిర్యాదులు",
      "nav.contacts": "నంబర్లు",
      "nav.report": "ఫిర్యాదు నమోదు",
      "hero.eyebrow": "డిజిటల్ గ్రామ సమాచారం · హెచ్. మురవని",
      "hero.title": "హెచ్. మురవని స్మార్ట్ విలేజ్ పోర్టల్",
      "hero.lead": "గ్రామ పంచాయతీ సేవలు, తాజా ప్రకటనలు, MDR 117 మరియు వార్డుల సమస్యల నమోదు, మరియు అత్యవసర నంబర్లు — అన్నీ ఒకే చోట సులభంగా పొందండి.",
      "hero.ctaPrimary": "ఫిర్యాదు నమోదు చేయండి",
      "hero.ctaSecondary": "సేవలు చూడండి",
      "hero.stat1Value": "24/7",
      "hero.stat1Label": "ఆన్‌లైన్ సమస్య నమోదు",
      "hero.stat2Value": "MDR 117",
      "hero.stat2Label": "ప్రధాన గ్రామ రహదారి",
      "hero.stat3Value": "EN / తె",
      "hero.stat3Label": "ద్విభాషా పోర్టల్",
      "hero.zoomHint": "పెద్దదిగా చూడండి",
      "hero.photoSub": "గ్రామ ప్రధాన రహదారి మరియు కొండల దృశ్యం",
      "ticker.label": "తాజా సమాచారం",
      "ticker.text": "వచ్చే సోమవారం ఉదయం 10:00 గంటలకు పంచాయతీ కార్యాలయం వద్ద గ్రామ సభ జరగనుంది — MDR 117 రహదారి మరమ్మతులు మరియు నీటి ట్యాంక్ శుభ్రతపై చర్చ.",
      "ticker.link": "అన్నీ చూడండి →",
      "services.kicker": "పౌర సేవలు",
      "services.title": "అవసరమైన గ్రామ సేవలు మీ చేతిలో",
      "services.desc": "సమాచారం, ఫిర్యాదు నమోదు లేదా సంప్రదింపు వివరాల కోసం సంబంధిత సేవను ఎంచుకోండి.",
      "svc1.title": "ఇ-గ్రామ ధృవీకరణ పత్రాలు",
      "svc1.desc": "జనన, నివాస మరియు ఆదాయ ధృవీకరణ పత్రాల దరఖాస్తుల కోసం గ్రామ సచివాలయ మార్గదర్శకత్వం.",
      "svc2.title": "తాగునీటి సరఫరా",
      "svc2.desc": "ట్యాంక్ శుభ్రత ప్రకటనలు, పైప్‌లైన్ మరమ్మతులు మరియు నీటి సమస్యలను వార్డుల వారీగా తెలియజేయండి.",
      "svc3.title": "విద్యుత్ & వీధి దీపాలు",
      "svc3.desc": "వెలగని వీధి దీపాలు, వైర్ల సమస్యలు లేదా విద్యుత్ అంతరాయాలపై త్వరగా ఫిర్యాదు చేయండి.",
      "svc4.title": "రోడ్లు & పారిశుధ్యం",
      "svc4.desc": "MDR 117 మరియు గ్రామ వీధులలో గుంతలు, డ్రైనేజీ లేదా చెత్త సేకరణ సమస్యలను నమోదు చేయండి.",
      "svc5.title": "ఆరోగ్యం & అంగన్‌వాడీ",
      "svc5.desc": "టీకా శిబిరాల తేదీలు, పోషకాహార సమాచారం మరియు స్థానిక ఆరోగ్య కార్యకర్తల వివరాలు.",
      "svc6.title": "వ్యవసాయం & వాతావరణం",
      "svc6.desc": "విత్తన పంపిణీ ప్రకటనలు, పంట సలహా శిబిరాలు మరియు సాగునీటి సూచనలు.",
      "svc.contactLink": "కార్యాలయ నంబర్ →",
      "svc.reportLink": "సమస్య నమోదు →",
      "svc.healthLink": "ఆరోగ్య శిబిరాలు →",
      "svc.agriLink": "రైతు సమాచారం →",
      "overview.kicker": "గ్రామ పరిచయం",
      "overview.title": "సంప్రదాయంతో పాటు స్మార్ట్ పాలన దిశగా",
      "overview.desc": "హెచ్. మురవని పచ్చని చెట్లు, కొండల మధ్య MDR 117 రహదారికి అనుసంధానమైన అందమైన గ్రామం. ప్రతి కుటుంబానికి పారదర్శక సమాచారం మరియు డిజిటల్ సౌకర్యాన్ని అందించడం ఈ పోర్టల్ లక్ష్యం.",
      "overview.point1": "వార్డుల వారీగా ఫిర్యాదుల ట్రాకింగ్",
      "overview.point2": "పంచాయతీ, ఆరోగ్య మరియు వ్యవసాయ ప్రకటనలు ఒకే చోట",
      "overview.point3": "మొబైల్ ఫోన్‌కు అనుకూలమైన ద్విభాషా డిజైన్",
      "leader.badge": "ప్రస్తుత సర్పంచ్",
      "leader.name": "జనార్ధన్",
      "leader.sub": "హెచ్. మురవని గ్రామ పంచాయతీ",
      "leader.cta": "సంప్రదించండి",
      "overview.note": "గమనిక: చూపించిన సంఖ్యలు డెమో నమూనా మాత్రమే. అధికారిక గ్రామ పంచాయతీ వివరాలతో నవీకరించండి.",
      "stat.households": "కుటుంబాలు",
      "stat.residents": "జనాభా",
      "stat.wards": "వార్డులు",
      "stat.mobile": "మొబైల్ అనుకూలం",
      "pop.kicker": "జనాభా వివరాలు",
      "pop.title": "గ్రామ జనాభా & గణాంకాలు",
      "pop.desc": "హెచ్. మురవని నివాసితులు, ఇళ్లు మరియు కుటుంబాల సంక్షిప్త వివరాలు.",
      "pop.pillTotal": "మొత్తం నివాసితులు",
      "pop.pillWards": "6 వార్డులు",
      "pop.pillAvg": "~4.2 / కుటుంబం",
      "pop.totalPopulation": "మొత్తం జనాభా",
      "pop.totalPopulationDesc": "గ్రామంలో నివసిస్తున్న మొత్తం ప్రజల సంఖ్య.",
      "pop.totalHouses": "మొత్తం ఇళ్లు",
      "pop.totalHousesDesc": "గ్రామంలోని మొత్తం ఇళ్ల సంఖ్య.",
      "pop.totalFamilies": "మొత్తం కుటుంబాలు",
      "pop.totalFamiliesDesc": "గ్రామంలో నివసిస్తున్న మొత్తం కుటుంబాల సంఖ్య.",
      "community.kicker": "గ్రామ స్పందన",
      "community.title": "హెచ్. మురవని విశేషాలు & ప్రాధాన్యత పోల్",
      "community.desc": "గ్రామంలోని ముఖ్య ప్రదేశాలను చూడండి మరియు తదుపరి అభివృద్ధి ప్రాధాన్యతపై మీ ఓటు వేయండి.",
      "fac1.title": "MDR 117 ప్రధాన రహదారి",
      "fac1.desc": "గ్రామాన్ని సమీప పట్టణాలతో కలిపే ప్రధాన రహదారి.",
      "fac2.title": "గ్రామ పంచాయతీ కార్యాలయం",
      "fac2.desc": "ధృవీకరణ పత్రాలు, గ్రామ సభ మరియు పంచాయతీ రికార్డుల కేంద్రం.",
      "fac3.title": "సామూహిక నీటి ట్యాంక్",
      "fac3.desc": "వార్డులకు తాగునీటి సరఫరా చేసే ప్రధాన ట్యాంక్.",
      "fac4.title": "పాఠశాల & అంగన్‌వాడీ",
      "fac4.desc": "ప్రాథమిక విద్య, పోషకాహారం మరియు టీకా శిబిర కేంద్రం.",
      "fac5.title": "వీధి దీపాల వ్యవస్థ",
      "fac5.desc": "ప్రధాన వీధులు మరియు కూడళ్ల వద్ద సాయంత్రం వెలుగు.",
      "fac6.title": "పచ్చని కొండలు & పొలాలు",
      "fac6.desc": "హెచ్. మురవని చుట్టూ ఉన్న అందమైన వ్యవసాయ ప్రకృతి.",
      "poll.badge": "ప్రజాభిప్రాయ సేకరణ",
      "poll.question": "తదుపరి ఏ గ్రామ అభివృద్ధి పనికి ప్రాధాన్యత ఇవ్వాలి?",
      "poll.sub": "ఓటు వేయడానికి ఒక ఎంపికను నొక్కండి. మీ ఎంపిక ఈ బ్రౌజర్‌లో భద్రపరచబడుతుంది.",
      "poll.change": "నా ఓటు మార్చండి",
      "notices.kicker": "ప్రకటనల బోర్డు",
      "notices.title": "గ్రామ ప్రకటనలు & తాజా సమాచారం",
      "notices.searchPlaceholder": "ప్రకటనలలో వెతకండి...",
      "noticeForm.heading": "కొత్త ప్రకటన లేదా తాజా సమాచారం పోస్ట్ చేయండి",
      "noticeForm.note": "ఈ బ్రౌజర్‌లో భద్రపరచబడుతుంది",
      "noticeForm.title": "శీర్షిక *",
      "noticeForm.titlePlaceholder": "ఉదా: రేపు తాగునీటి మరమ్మతులు",
      "noticeForm.category": "విభాగం *",
      "noticeForm.content": "ప్రకటన వివరాలు *",
      "noticeForm.contentPlaceholder": "మీ ప్రకటన లేదా తాజా సమాచారాన్ని ఇక్కడ రాయండి...",
      "noticeForm.submit": "ప్రకటన ప్రచురించండి",
      "filter.all": "అన్నీ",
      "filter.panchayat": "పంచాయతీ",
      "filter.health": "ఆరోగ్యం",
      "filter.agriculture": "వ్యవసాయం",
      "filter.utilities": "సౌకర్యాలు",
      "grievance.kicker": "సహాయ కేంద్రం",
      "grievance.title": "సమస్య నమోదు లేదా స్థితి పరిశీలన",
      "grievance.desc": "ఈ డెమోలో మీ ఫిర్యాదులు మీ బ్రౌజర్‌లో భద్రపరచబడి వెంటనే ట్రాకింగ్ ఐడి పొందుతాయి.",
      "form.heading": "సమస్యను నమోదు చేయండి",
      "form.name": "పూర్తి పేరు *",
      "form.phone": "మొబైల్ నంబర్ *",
      "form.ward": "వార్డు / ప్రాంతం *",
      "form.category": "విభాగం *",
      "form.description": "సమస్య వివరాలు *",
      "form.submit": "ఫిర్యాదు పంపండి",
      "tracker.heading": "ఇటీవలి ఫిర్యాదులు",
      "tracker.clear": "డెమో జాబితా రీసెట్",
      "tracker.searchPlaceholder": "ఐడి (MRV-1001) లేదా పదంతో వెతకండి...",
      "contacts.kicker": "అత్యవసర నంబర్లు",
      "contacts.title": "గ్రామ కార్యాలయం & సంప్రదింపు వివరాలు",
      "contacts.searchPlaceholder": "సేవ లేదా పేరుతో వెతకండి...",
      "contacts.note": "దేశవ్యాప్తంగా 112, 108, 101 అత్యవసర నంబర్లు పనిచేస్తాయి. దిగువ గ్రామ కార్యాలయ నంబర్లు డెమో నమూనా మాత్రమే.",
      "footer.desc": "హెచ్. మురవని నివాసితులకు సేవలు, ప్రకటనలు మరియు ఫిర్యాదుల నమోదు కోసం రూపొందించిన సులభమైన గ్రామ వెబ్ పోర్టల్.",
      "footer.quickLinks": "త్వరిత లింకులు",
      "footer.location": "గ్రామ చిరునామా",
      "footer.share": "ఈ పోర్టల్‌ను షేర్ చేయండి",
      "footer.demoNotice": "గ్రామ పోర్టల్ నమూనా — డెమో డేటా చూపబడింది.",
      "modal.close": "మూసివేయి"
    }
  };

  // Sample Village Notices
  const NOTICES = [
    {
      id: 1,
      category: "panchayat",
      date: "Dec 28, 2026",
      title: "Gram Sabha Meeting — MDR 117 & Drainage Plan",
      summary: "Monthly Gram Sabha meets Monday at 10:00 AM outside the Panchayat office to review road patching and sanitation work.",
      details: "All residents of Wards 1 through 6 are invited to attend the monthly Gram Sabha meeting on Monday at 10:00 AM. Key agenda items include: (1) shoulder leveling and patch work along MDR 117 entrance road, (2) cleaning schedules for roadside drains before the next rain spell, and (3) citizen feedback on newly logged ward grievances."
    },
    {
      id: 2,
      category: "utilities",
      date: "Dec 24, 2026",
      title: "Overhead Water Tank Cleaning Schedule",
      summary: "Morning supply will resume 45 minutes later this Friday while Ward 1–3 overhead tanks undergo routine chlorination.",
      details: "Routine cleaning and chlorination of the main overhead drinking water tank will take place on Friday between 6:00 AM and 8:30 AM. Households in Wards 1, 2, and 3 are advised to store drinking water the previous evening. Regular supply resumes immediately after testing."
    },
    {
      id: 3,
      category: "health",
      date: "Dec 22, 2026",
      title: "Child Immunization & Maternal Checkup Camp",
      summary: "Free immunization and nutrition counseling camp hosted at the Anganwadi center from 9:30 AM to 2:00 PM.",
      details: "The primary health team will hold a community immunization and checkup camp at the village Anganwadi center. Families should bring mother-and-child protection cards. Basic blood pressure and sugar screening will also be available for senior citizens."
    },
    {
      id: 4,
      category: "agriculture",
      date: "Dec 19, 2026",
      title: "Rabi Season Soil Testing & Seed Advisory",
      summary: "Farmers can register for free soil sample testing and collect crop rotation guidance at the village secretariat.",
      details: "Agricultural extension staff will collect soil samples from interested farmers between 10:00 AM and 4:00 PM on weekdays this week. Bring your survey number and a small dry soil sample from three corners of your plot for fertilizer-savings recommendations."
    },
    {
      id: 5,
      category: "utilities",
      date: "Dec 15, 2026",
      title: "LED Streetlight Replacement Drive",
      summary: "Electricians are inspecting and replacing faulty streetlight fixtures along the main lane and school road.",
      details: "If any pole outside your street or near the MDR 117 signboard remains unlit after sunset, please submit a request under 'Streetlight & Power' with the nearest house number or landmark so the maintenance team can cover it in this cycle."
    },
    {
      id: 6,
      category: "panchayat",
      date: "Dec 10, 2026",
      title: "Clean Village Roadside Drive",
      summary: "Community volunteers and sanitation workers cleared plastic waste near the village entrance signboard and bus stop.",
      details: "Thank you to all youth volunteers and residents who participated in the Sunday cleanliness drive along the MDR 117 approach lane. Residents are requested to segregate dry and wet waste at home for collection."
    }
  ];

  // Directory & Emergency Contacts
  const CONTACTS = [
    {
      tag: "Emergency",
      role: "National Emergency Helpline",
      sub: "Police, Fire & Ambulance (24×7)",
      phone: "112",
      emergency: true
    },
    {
      tag: "Emergency",
      role: "Ambulance Service",
      sub: "Medical emergency response (24×7)",
      phone: "108",
      emergency: true
    },
    {
      tag: "Emergency",
      role: "Fire & Rescue",
      sub: "Immediate fire emergency support",
      phone: "101",
      emergency: true
    },
    {
      tag: "Leadership",
      role: "Sarpanch — Janardhan",
      sub: "Present Sarpanch · H. Muravani",
      phone: "Gram Panchayat Office",
      emergency: false
    },
    {
      tag: "Panchayat",
      role: "Gram Panchayat Office",
      sub: "H. Muravani Secretariat · Mon–Sat",
      phone: "00000-00001 (sample)",
      emergency: false
    },
    {
      tag: "Utilities",
      role: "Water & Sanitation Helpdesk",
      sub: "Pipeline leaks & tank maintenance",
      phone: "00000-00002 (sample)",
      emergency: false
    },
    {
      tag: "Utilities",
      role: "Electricity Lineman Desk",
      sub: "Streetlights & feeder complaints",
      phone: "1912 (Power Helpline)",
      emergency: false
    },
    {
      tag: "Health",
      role: "Anganwadi & Health Worker",
      sub: "Vaccination & maternal support",
      phone: "00000-00003 (sample)",
      emergency: false
    },
    {
      tag: "Agriculture",
      role: "Agriculture Advisory Officer",
      sub: "Seeds, soil testing & crop advice",
      phone: "00000-00004 (sample)",
      emergency: false
    },
    {
      tag: "Citizen",
      role: "Village Youth / Civic Desk",
      sub: "Community drives & volunteer info",
      phone: "00000-00005 (sample)",
      emergency: false
    }
  ];

  // Initial sample tickets shown on first visit
  const SEED_TICKETS = [
    {
      id: "MRV-1002",
      name: "Sample Resident",
      ward: "Ward 1 - MDR 117 Entrance",
      category: "Streetlight & Power",
      description: "Streetlights in our village should be switched ON after 6:00 PM every day because people need proper lighting to walk safely on village roads at night. Currently, some streetlights are not switched ON at the correct time",
      status: "In Progress",
      date: "Dec 21, 2026"
    },
    {
      id: "MRV-1001",
      name: "Sample Resident",
      ward: "Ward 2 - Main Lane",
      category: "Road & Drainage",
      description: "Requesting roadside clearing of dry waste and small gravel near the corner turn.",
      status: "Resolved",
      date: "Dec 14, 2026"
    }
  ];

  let currentLang = "en";
  let activeFilter = "all";
  let activeTicketStatus = "all";
  let lastFocusedEl = null;
  let toastTimer = null;

  // Village Priority Poll default options
  const POLL_OPTIONS = [
    { id: "streetlights", label: "6 PM Automated Streetlights", teLabel: "సాయంత్రం 6 గం. వీధి దీపాలు", baseVotes: 24 },
    { id: "road", label: "MDR 117 Road Repair", teLabel: "MDR 117 రహదారి మరమ్మతులు", baseVotes: 19 },
    { id: "water", label: "Drinking Water Pipeline", teLabel: "తాగునీటి పైప్‌లైన్ అభివృద్ధి", baseVotes: 16 },
    { id: "drainage", label: "Drainage & Cleanliness", teLabel: "డ్రైనేజీ & పారిశుధ్యం", baseVotes: 14 },
    { id: "wifi", label: "Public Wi-Fi & Digital Hub", teLabel: "పబ్లిక్ వై-ఫై & డిజిటల్ కేంద్రం", baseVotes: 11 }
  ];

  // Helpers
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

  function loadTickets() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [...SEED_TICKETS];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [...SEED_TICKETS];
    } catch {
      return [...SEED_TICKETS];
    }
  }

  function saveTickets(tickets) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets));
    } catch {
      // Ignore storage quota / privacy mode errors gracefully
    }
  }

  function statusClass(status) {
    if (status === "Resolved") return "resolved";
    if (status === "In Progress") return "progress";
    return "submitted";
  }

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
      // Ignore storage quota / privacy mode errors gracefully
    }
  }

  function getAllNotices() {
    const custom = loadCustomNotices();
    const pinned = custom.filter((n) => n.pinned);
    const unpinned = custom.filter((n) => !n.pinned);
    return [...pinned, ...unpinned, ...NOTICES];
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

  // Theme Toggle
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

  // Live Clock in utility bar
  function updateClock() {
    const el = $("#liveClock");
    if (!el) return;
    const now = new Date();
    el.textContent = now.toLocaleString("en-IN", {
      weekday: "short",
      hour: "numeric",
      minute: "2-digit",
      hour12: true
    });
  }

  // Animated count-up for statistics
  function initCounters() {
    const counters = $$("[data-count]");
    if (!counters.length) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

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
      { threshold: 0.4 }
    );
    counters.forEach((el) => obs.observe(el));
  }

  // Scroll Reveal animation
  function initScrollReveal() {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;
    const targets = $$(".service-card, .pop-card, .facility-card, .stat-card, .poll-card");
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
      { threshold: 0.12 }
    );
    targets.forEach((el) => obs.observe(el));
  }

  // Community Poll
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
    const totalVotes = POLL_OPTIONS.reduce(
      (sum, o) => sum + o.baseVotes + (o.id === votedId ? 1 : 0),
      0
    );

    if (totalEl) totalEl.textContent = `${totalVotes} ${currentLang === "te" ? "ఓట్లు" : "votes"}`;
    if (changeBtn) changeBtn.hidden = !votedId;

    container.innerHTML = POLL_OPTIONS.map((o) => {
      const count = o.baseVotes + (o.id === votedId ? 1 : 0);
      const pct = totalVotes ? Math.round((count / totalVotes) * 100) : 0;
      const label = currentLang === "te" ? o.teLabel : o.label;
      const isSelected = o.id === votedId;
      return `
      <button type="button" class="poll-option ${isSelected ? "selected" : ""}" data-poll-id="${escapeHTML(o.id)}">
        <span class="poll-bar" style="width: ${votedId ? pct : 0}%;"></span>
        <span class="poll-option-inner">
          <span>${isSelected ? "✓ " : ""}${escapeHTML(label)}</span>
          ${votedId ? `<span class="poll-percent">${pct}%</span>` : ""}
        </span>
      </button>`;
    }).join("");
  }

  function updateTickerFromLatestNotice() {
    const custom = getAllNotices().filter((n) => n.custom);
    const ticker = $(".ticker-text");
    if (!ticker || !custom.length) return;
    ticker.textContent = `${custom[0].title} — ${custom[0].summary}`;
  }

  // Render Notices
  function renderNotices() {
    const query = ($("#noticeSearch")?.value || "").trim().toLowerCase();
    const container = $("#noticeList");
    const filtered = getAllNotices().filter((n) => {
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
      container.innerHTML = `<div class="empty-state">No notices match your search. <button type="button" id="resetNoticeFilters" class="card-link btn-link">Reset filters</button></div>`;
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
            ${n.custom ? `<span class="badge custom">Posted</span>` : ""}
          </div>
          <span class="meta-date">${escapeHTML(n.date)}</span>
        </div>
        <h3>${escapeHTML(n.title)}</h3>
        <p>${escapeHTML(n.summary)}</p>
        <div class="notice-actions-row">
          <button type="button" class="card-link btn-link notice-open-btn" data-notice-id="${escapeHTML(n.id)}">
            Read full notice →
          </button>
          ${
            n.custom
              ? `<span class="notice-card-btns">
                  <button type="button" class="text-pin-btn notice-pin-btn" data-notice-id="${escapeHTML(n.id)}">${n.pinned ? "Unpin" : "Pin"}</button>
                  <button type="button" class="text-danger-btn notice-delete-btn" data-notice-id="${escapeHTML(n.id)}">Delete</button>
                </span>`
              : ""
          }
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
      Submitted: all.filter((t) => t.status === "Submitted").length,
      "In Progress": all.filter((t) => t.status === "In Progress").length,
      Resolved: all.filter((t) => t.status === "Resolved").length
    };
    const items = [
      { key: "all", label: "All" },
      { key: "Submitted", label: "Submitted" },
      { key: "In Progress", label: "In Progress" },
      { key: "Resolved", label: "Resolved" }
    ];
    bar.innerHTML = items
      .map(
        (i) =>
          `<button type="button" class="status-pill ${activeTicketStatus === i.key ? "active" : ""}" data-status-filter="${i.key}">${i.label} (${counts[i.key]})</button>`
      )
      .join("");
  }

  // Render Tickets
  function renderTickets() {
    renderTicketStatusBar();
    const query = ($("#ticketSearch")?.value || "").trim().toLowerCase();
    const container = $("#ticketList");
    const tickets = loadTickets().filter((t) => {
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
      container.innerHTML = `<div class="empty-state">No matching requests found. Submit a new civic request using the form.</div>`;
      return;
    }

    container.innerHTML = tickets
      .map(
        (t) => `
      <div class="ticket-item">
        <div class="ticket-top">
          <span class="ticket-id">${escapeHTML(t.id)}</span>
          <span class="ticket-status ${statusClass(t.status)}">${escapeHTML(t.status)}</span>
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

  // Render Contacts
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
      container.innerHTML = `<div class="empty-state">No contacts match your search.</div>`;
      return;
    }

    container.innerHTML = filtered
      .map((c) => {
        const isDialable = /^[0-9]+$/.test(c.phone.replace(/\s/g, ""));
        const phoneMarkup = isDialable
          ? `<a class="contact-phone" href="tel:${escapeHTML(c.phone)}">${escapeHTML(c.phone)}</a>`
          : `<span class="contact-phone">${escapeHTML(c.phone)}</span>`;

        return `
        <article class="contact-card ${c.emergency ? "emergency" : ""}">
          <span class="contact-tag">${escapeHTML(c.tag)}</span>
          <h3>${escapeHTML(c.role)}</h3>
          <p class="contact-sub">${escapeHTML(c.sub)}</p>
          <div class="contact-phone-row">
            ${phoneMarkup}
            <button type="button" class="copy-btn" data-copy="${escapeHTML(c.phone)}">Copy</button>
          </div>
        </article>`;
      })
      .join("");
  }

  // Modal helpers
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
    updateTickerFromLatestNotice();
    renderPoll();
  }

  // Wire up events
  function initEvents() {
    // Year in footer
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

    // Scroll progress bar & Back-to-Top button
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

    // Community Poll voting
    const pollOptions = $("#pollOptions");
    if (pollOptions) {
      pollOptions.addEventListener("click", (e) => {
        const btn = e.target.closest(".poll-option");
        if (!btn) return;
        savePollState({ votedId: btn.dataset.pollId });
        renderPoll();
        showToast(currentLang === "te" ? "మీ ఓటు నమోదు చేయబడింది!" : "Thanks! Your vote has been recorded.");
      });
    }

    const pollChangeBtn = $("#pollChangeBtn");
    if (pollChangeBtn) {
      pollChangeBtn.addEventListener("click", () => {
        savePollState({ votedId: null });
        renderPoll();
      });
    }

    // Copy phone number buttons in Directory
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

    // Share portal button
    const shareBtn = $("#sharePortalBtn");
    if (shareBtn) {
      shareBtn.addEventListener("click", async () => {
        const shareData = {
          title: "H. Muravani Smart Village Portal",
          text: "Access H. Muravani village notices, population stats, grievances, and contacts.",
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
          // User cancelled share dialog
        }
      });
    }

    // Ticket status filter pills
    const statusBar = $("#ticketStatusBar");
    if (statusBar) {
      statusBar.addEventListener("click", (e) => {
        const pill = e.target.closest(".status-pill");
        if (!pill) return;
        activeTicketStatus = pill.dataset.statusFilter;
        renderTickets();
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

    // Active nav highlight on scroll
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

    // Notice filters & search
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

    // Publish new announcement / local update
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
        noticeFeedback.textContent = "Please enter both a headline and announcement details.";
        return;
      }

      const today = new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric"
      });

      const summary = content.length > 150 ? `${content.slice(0, 147).trim()}...` : content;
      const newNotice = {
        id: `custom-${Date.now()}`,
        category,
        date: today,
        title,
        summary,
        details: content,
        custom: true
      };

      const customList = loadCustomNotices();
      customList.unshift(newNotice);
      saveCustomNotices(customList);

      // Show under "All" or its matching category
      if (activeFilter !== "all" && activeFilter !== category) {
        const allBtn = $('.filter-btn[data-filter="all"]');
        if (allBtn) allBtn.click();
      } else {
        renderNotices();
      }

      updateTickerFromLatestNotice();
      noticeForm.reset();
      noticeFeedback.className = "composer-feedback success";
      noticeFeedback.textContent = "Announcement published to the notice board!";
      showToast("Announcement published!");
    });

    // Quick filter links from Service cards
    $$("[data-notice-filter]").forEach((link) => {
      link.addEventListener("click", () => {
        const targetFilter = link.dataset.noticeFilter;
        const targetBtn = $(`.filter-btn[data-filter="${targetFilter}"]`);
        if (targetBtn) targetBtn.click();
      });
    });

    // Prefill category from Service cards
    $$(".prefill-trigger").forEach((btn) => {
      btn.addEventListener("click", () => {
        const category = btn.dataset.category;
        const select = $("#gCategory");
        if (select) select.value = category;
        $("#grievance").scrollIntoView({ behavior: "smooth" });
        setTimeout(() => $("#gName").focus({ preventScroll: true }), 450);
      });
    });

    // Notice detail modal open, pin/unpin, delete & reset filters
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
        const list = loadCustomNotices().map((n) =>
          String(n.id) === id ? { ...n, pinned: !n.pinned } : n
        );
        saveCustomNotices(list);
        renderNotices();
        updateTickerFromLatestNotice();
        showToast("Notice pin status updated");
        return;
      }

      const delBtn = e.target.closest(".notice-delete-btn");
      if (delBtn) {
        const id = delBtn.dataset.noticeId;
        const remaining = loadCustomNotices().filter((n) => String(n.id) !== id);
        saveCustomNotices(remaining);
        renderNotices();
        if (remaining.length) {
          updateTickerFromLatestNotice();
        } else {
          const ticker = $(".ticker-text");
          if (ticker) ticker.textContent = TRANSLATIONS[currentLang]["ticker.text"];
        }
        showToast("Announcement deleted");
        return;
      }

      const btn = e.target.closest(".notice-open-btn");
      if (!btn) return;
      const notice = getAllNotices().find((n) => String(n.id) === btn.dataset.noticeId);
      if (!notice) return;
      const tag = $("#noticeModalTag");
      tag.textContent = notice.category;
      tag.className = `badge ${notice.category}`;
      $("#noticeModalDate").textContent = notice.date;
      $("#noticeModalTitle").textContent = notice.title;
      $("#noticeModalBody").textContent = notice.details;
      openModal("noticeModal");
    });

    // Close modals via button or backdrop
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

    // Grievance form submission
    const form = $("#grievanceForm");
    const feedback = $("#formFeedback");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#gName").value.trim();
      const phone = $("#gPhone").value.trim();
      const ward = $("#gWard").value;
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

      const today = new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric"
      });

      const newTicket = {
        id: `MRV-${nextNum}`,
        name,
        ward,
        category,
        description,
        status: "Submitted",
        date: today
      };

      tickets.unshift(newTicket);
      saveTickets(tickets);
      renderTickets();
      form.reset();

      feedback.className = "form-feedback success";
      feedback.textContent = `Request logged successfully! Your tracking ID is ${newTicket.id}.`;
      showToast(`Ticket ${newTicket.id} submitted!`);
    });

    // Ticket search & reset
    $("#ticketSearch").addEventListener("input", renderTickets);
    $("#clearTicketsBtn").addEventListener("click", () => {
      localStorage.removeItem(STORAGE_KEY);
      activeTicketStatus = "all";
      $("#ticketSearch").value = "";
      renderTickets();
      showToast("Demo request list reset");
    });

    // Contact search
    $("#contactSearch").addEventListener("input", renderContacts);
  }

  // Init
  initTheme();
  updateClock();
  setInterval(updateClock, 30000);
  renderPoll();
  renderNotices();
  updateTickerFromLatestNotice();
  renderTickets();
  renderContacts();
  initEvents();
  initCounters();
  initScrollReveal();
})();
