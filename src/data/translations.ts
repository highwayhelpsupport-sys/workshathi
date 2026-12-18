export type Lang = "en" | "hi";

export interface TranslationStrings {
  tagline: string;
  shortTagline: string;
  nav: {
    home: string;
    findWorkers: string;
    services: string;
    materials: string;
    rentals: string;
    blogs: string;
    postRequirement: string;
    more: string;
    howItWorks: string;
    forDealers: string;
    signIn: string;
    signUp: string;
    allWorkers: string;
    allServices: string;
    allMaterials: string;
    turnkey: string;
    renovation: string;
    waterproofing: string;
    ncrAreas: string;
  };
  hero: {
    badge: string;
    statWorkers: string;
    statDealers: string;
    statOtp: string;
    heading: string;
    subheading: string;
    tabWorkers: string;
    tabMaterials: string;
    tabServices: string;
    radiusBadge: string;
    detectLocation: string;
    detecting: string;
    selectLocation: string;
    selectCategory: string;
    allCategories: string;
    workerOrSkillLabel: string;
    searchWorkerPlaceholder: string;
    searchWorkersBtn: string;
    projectLocation: string;
    searchMaterialLabel: string;
    searchMaterialPlaceholder: string;
    materialCategory: string;
    quantityLabel: string;
    quantityPlaceholder: string;
    requestQuotesBtn: string;
    selectService: string;
    searchServicesBtn: string;
    trust: {
      verifiedWorkers: string;
      trustedDealers: string;
      customerRatings: string;
      securePayments: string;
      localSearch: string;
    };
  };
  sections: {
    mandiRatesTitle: string;
    servicesKicker: string;
    servicesTitle: string;
    servicesSubtitle: string;
    exploreAllServices: string;
    bookSiteVisit: string;
    rentNow: string;
    categoriesKicker: string;
    categoriesTitle: string;
    categoriesSubtitle: string;
    showAll14: string;
    showLess: string;
    findWorkersCta: string;
    featuredWorkersBadge: string;
    featuredWorkersTitle: string;
    exploreAllWorkers: string;
    areasKicker: string;
    areasTitle: string;
    areasSubtitle: string;
    workersLabel: string;
    dealersLabel: string;
    reachLabel: string;
    materialsKicker: string;
    materialsTitle: string;
    browseMaterials: string;
    requestBestQuote: string;
    indicativeRate: string;
    brandsLabel: string;
    verifiedDealer: string;
    howItWorksTitle: string;
    howItWorksSubtitle: string;
    dealerBadge: string;
    dealerTitle: string;
    dealerSubtitle: string;
    dealerCta: string;
    readBlogs: string;
  };
  workerCard: {
    verified: string;
    idPending: string;
    availableToday: string;
    availableTomorrow: string;
    busy: string;
    kmAway: string;
    yrsExp: string;
    estLabel: string;
    viewProfile: string;
    contactBook: string;
    activeLabel: string;
  };
  calculator: {
    badge: string;
    title: string;
    subtitlePrefix: string;
    areaLabel: string;
    floorsLabel: string;
    qualityLabel: string;
    budgetLabel: string;
    cementLabel: string;
    steelLabel: string;
    bricksLabel: string;
    crewLabel: string;
    bagsUnit: string;
    tonsUnit: string;
    pcsUnit: string;
    workersUnit: string;
    ctaBtn: string;
    tiers: {
      basic: { label: string; short: string; desc: string };
      standard: { label: string; short: string; desc: string };
      luxury: { label: string; short: string; desc: string };
    };
  };
  footer: {
    servingBadge: string;
    otpBadge: string;
    quickLinks: string;
    workerServices: string;
    ncrCities: string;
    latestBlogs: string;
    readAllBlogs: string;
    copyright: string;
    partnerWithUs: string;
    sitemap: string;
  };
}

export const TRANSLATIONS: Record<Lang, TranslationStrings> = {
  en: {
    tagline:
      "Har Nirman Ka Bharosemand Sathi — Verified Workers, Materials & Machines Across Delhi NCR.",
    shortTagline: "Build Smart. Build Verified.",
    nav: {
      home: "Home",
      findWorkers: "Find Workers",
      services: "Services",
      materials: "Materials",
      rentals: "Machinery Rentals",
      blogs: "Blogs",
      postRequirement: "Post Requirement",
      more: "Contact & Help",
      howItWorks: "How It Works",
      forDealers: "For Dealers / Partners",
      signIn: "SIGN IN",
      signUp: "SIGN UP",
      allWorkers: "All 14 Worker Trades",
      allServices: "All Construction Services",
      allMaterials: "All Building Materials",
      turnkey: "Turnkey Construction",
      renovation: "Home Renovation",
      waterproofing: "Waterproofing",
      ncrAreas: "Delhi NCR Coverage",
    },
    hero: {
      badge: "Live Across Delhi, Gurugram, Noida, Ghaziabad, Faridabad & Haryana NCR",
      statWorkers: "4,800+ Verified Workers",
      statDealers: "650+ GST Dealers",
      statOtp: "100% OTP Verified",
      heading: "Find Trusted Construction Workers & Materials Near You",
      subheading:
        "Har Nirman Ka Bharosemand Sathi — Connect with Aadhaar & OTP-verified workers, GST material dealers, and reliable construction services across Delhi NCR.",
      tabWorkers: "Find Workers",
      tabMaterials: "Find Materials",
      tabServices: "Find Services",
      radiusBadge: "5 km local radius • 100% Mobile OTP Verified",
      detectLocation: "Detect My Location",
      detecting: "Detecting GPS...",
      selectLocation: "Select NCR Location",
      selectCategory: "Work Category",
      allCategories: "All 14 Categories",
      workerOrSkillLabel: "Worker or Skill",
      searchWorkerPlaceholder: "e.g. Brickwork, Wiring, Marble...",
      searchWorkersBtn: "Search Workers",
      projectLocation: "Project Location (NCR)",
      searchMaterialLabel: "Search Material",
      searchMaterialPlaceholder: "e.g. UltraTech Cement, Tata TMT",
      materialCategory: "Material Category",
      quantityLabel: "Quantity",
      quantityPlaceholder: "e.g. 200 Bags / 5 MT",
      requestQuotesBtn: "Get Best Quotes",
      selectService: "Select Service",
      searchServicesBtn: "Find Providers",
      trust: {
        verifiedWorkers: "Aadhaar & OTP Verified",
        trustedDealers: "GST Material Dealers",
        customerRatings: "4.8★ Customer Ratings",
        securePayments: "Transparent Pricing",
        localSearch: "5 km All-NCR Search",
      },
    },
    sections: {
      mandiRatesTitle: "Today's Delhi NCR Rates",
      servicesKicker: "Core Construction Services",
      servicesTitle: "What Do You Need for Your Site Today?",
      servicesSubtitle:
        "Choose a construction service, skilled trade worker, or heavy machinery — verified within 5 km.",
      exploreAllServices: "View All Services",
      bookSiteVisit: "Book Free Visit",
      rentNow: "Rent Equipment",
      categoriesKicker: "Skilled Workforce",
      categoriesTitle: "Hire Verified Workers by Trade",
      categoriesSubtitle: "Pick your trade to find Aadhaar & OTP-verified workers nearby.",
      showAll14: "Show All 14 Categories",
      showLess: "Show Top 8 Categories",
      findWorkersCta: "Find Workers",
      featuredWorkersBadge: "Within 5 km",
      featuredWorkersTitle: "Top Verified Workers Near You",
      exploreAllWorkers: "View All Workers",
      areasKicker: "Pan-NCR Hyperlocal Network",
      areasTitle: "Areas We Serve Across Delhi NCR & Haryana",
      areasSubtitle:
        "Click your city to view local workers, verified dealers, and same-day site delivery.",
      workersLabel: "Workers",
      dealersLabel: "Dealers",
      reachLabel: "reach",
      materialsKicker: "Verified Material Dealers",
      materialsTitle: "Compare Rates & Request Bulk Material Quotes",
      browseMaterials: "All Materials & Dealers",
      requestBestQuote: "Get OTP-Verified Quote",
      indicativeRate: "NCR Indicative Rate",
      brandsLabel: "Brands",
      verifiedDealer: "GST Verified Dealer",
      howItWorksTitle: "How WorkerSathi Works",
      howItWorksSubtitle: "4 quick steps to hire verified workers or order genuine materials.",
      dealerBadge: "Grow Your NCR Business",
      dealerTitle: "Are You a Material Dealer, Contractor, Worker or Fleet Owner?",
      dealerSubtitle:
        "Join 650+ verified dealers & 4,800+ workers getting daily OTP-verified site leads across Delhi NCR.",
      dealerCta: "Register Free as Partner",
      readBlogs: "Construction Blogs",
    },
    workerCard: {
      verified: "Aadhaar + OTP Verified",
      idPending: "KYC Pending",
      availableToday: "Available Today",
      availableTomorrow: "Available Tomorrow",
      busy: "Booked",
      kmAway: "km away",
      yrsExp: "yrs exp",
      estLabel: "Est.",
      viewProfile: "View Profile",
      contactBook: "Verify & Book",
      activeLabel: "active",
    },
    calculator: {
      badge: "Free Delhi NCR Cost Estimator",
      title: "Quick Construction Budget & Material Calculator",
      subtitlePrefix: "Instant market estimate for",
      areaLabel: "Built-Up Area per Floor",
      floorsLabel: "Number of Floors",
      qualityLabel: "Construction Quality",
      budgetLabel: "Estimated Construction Budget",
      cementLabel: "Cement Needed",
      steelLabel: "TMT Steel",
      bricksLabel: "Bricks / AAC Eq.",
      crewLabel: "Core Site Crew",
      bagsUnit: "Bags",
      tonsUnit: "MT",
      pcsUnit: "pcs",
      workersUnit: "Workers",
      ctaBtn: "Get Exact OTP-Verified BOQ Quote",
      tiers: {
        basic: { label: "Budget / Core", short: "Budget", desc: "Strong structure + standard branded fittings" },
        standard: { label: "Standard NCR", short: "Standard", desc: "UltraTech, Tata TMT, Kajaria & Jaquar" },
        luxury: { label: "Luxury Kothi", short: "Luxury", desc: "Italian marble, Kohler, modular wood & smart wiring" },
      },
    },
    footer: {
      servingBadge: "Entire Delhi NCR & Haryana",
      otpBadge: "Mandatory Mobile OTP + Aadhaar KYC",
      quickLinks: "Quick Links",
      workerServices: "Worker Services",
      ncrCities: "Delhi NCR Cities We Serve",
      latestBlogs: "Latest Blogs",
      readAllBlogs: "Read All Blogs →",
      copyright: "WorkerSathi.com — Delhi NCR Construction Marketplace.",
      partnerWithUs: "Partner With Us",
      sitemap: "Sitemap",
    },
  },
  hi: {
    tagline:
      "हर निर्माण का भरोसेमंद साथी — पूरे दिल्ली एनसीआर में सत्यापित वर्कर, मटेरियल और मशीनरी।",
    shortTagline: "स्मार्ट निर्माण। सत्यापित साथी।",
    nav: {
      home: "होम",
      findWorkers: "वर्कर खोजें",
      services: "सेवाएं",
      materials: "मटेरियल",
      rentals: "मशीनरी किराया",
      blogs: "ब्लॉग्स",
      postRequirement: "रिक्वायरमेंट डालें",
      more: "संपर्क व मदद",
      howItWorks: "कैसे काम करता है",
      forDealers: "डीलर / पार्टनर बनें",
      signIn: "लॉगिन करें",
      signUp: "रजिस्टर करें",
      allWorkers: "सभी 14 वर्कर श्रेणियाँ",
      allServices: "सभी निर्माण सेवाएं",
      allMaterials: "सभी बिल्डिंग मटेरियल",
      turnkey: "टर्नकी मकान निर्माण",
      renovation: "होम रेनोवेशन",
      waterproofing: "वाटरप्रूफिंग सेवा",
      ncrAreas: "दिल्ली एनसीआर क्षेत्र",
    },
    hero: {
      badge: "दिल्ली, गुरुग्राम, नोएडा, गाज़ियाबाद, फरीदाबाद और हरियाणा एनसीआर में लाइव",
      statWorkers: "4,800+ सत्यापित वर्कर",
      statDealers: "650+ GST डीलर",
      statOtp: "100% OTP सत्यापित",
      heading: "अपने पास भरोसेमंद निर्माण वर्कर और बिल्डिंग मटेरियल खोजें",
      subheading:
        "हर निर्माण का भरोसेमंद साथी — पूरे दिल्ली एनसीआर में आधार व OTP-सत्यापित कारीगरों, GST मटेरियल डीलरों और कंस्ट्रक्शन सेवाओं से तुरंत जुड़ें।",
      tabWorkers: "वर्कर खोजें",
      tabMaterials: "मटेरियल खोजें",
      tabServices: "सेवाएं खोजें",
      radiusBadge: "5 किमी लोकल दायरा • 100% मोबाइल OTP सत्यापित",
      detectLocation: "मेरी लोकेशन पहचानें",
      detecting: "GPS खोज रहे हैं...",
      selectLocation: "एनसीआर लोकेशन चुनें",
      selectCategory: "काम की श्रेणी",
      allCategories: "सभी 14 श्रेणियाँ",
      workerOrSkillLabel: "वर्कर या काम का नाम",
      searchWorkerPlaceholder: "जैसे चिनाई, वायरिंग, टाइल, प्लास्टर...",
      searchWorkersBtn: "वर्कर खोजें",
      projectLocation: "प्रोजेक्ट लोकेशन (NCR)",
      searchMaterialLabel: "मटेरियल खोजें",
      searchMaterialPlaceholder: "जैसे UltraTech सीमेंट, Tata सरिया",
      materialCategory: "मटेरियल श्रेणी",
      quantityLabel: "मात्रा (Quantity)",
      quantityPlaceholder: "जैसे 200 बैग / 5 टन",
      requestQuotesBtn: "बेस्ट कोटेशन पाएं",
      selectService: "सेवा चुनें",
      searchServicesBtn: "सर्विस प्रोवाइडर खोजें",
      trust: {
        verifiedWorkers: "आधार व OTP वेरिफाइड",
        trustedDealers: "GST मटेरियल डीलर",
        customerRatings: "4.8★ ग्राहक रेटिंग",
        securePayments: "पारदर्शी कीमतें",
        localSearch: "5 किमी पूरे NCR में",
      },
    },
    sections: {
      mandiRatesTitle: "आज के दिल्ली NCR मंडी रेट",
      servicesKicker: "मुख्य निर्माण सेवाएं",
      servicesTitle: "आज आपकी साइट के लिए क्या चाहिए?",
      servicesSubtitle:
        "कंस्ट्रक्शन सेवा, कुशल कारीगर या हेवी मशीनरी चुनें — सब कुछ 5 किमी के अंदर सत्यापित।",
      exploreAllServices: "सभी सेवाएं देखें",
      bookSiteVisit: "फ्री साइट विज़िट बुक करें",
      rentNow: "मशीनरी किराए पर लें",
      categoriesKicker: "कुशल कारीगर व लेबर",
      categoriesTitle: "श्रेणी के अनुसार सत्यापित वर्कर चुनें",
      categoriesSubtitle: "अपने काम की श्रेणी चुनें और पास के आधार + OTP वेरिफाइड वर्कर देखें।",
      showAll14: "सभी 14 श्रेणियाँ देखें",
      showLess: "केवल 8 मुख्य श्रेणियाँ देखें",
      findWorkersCta: "वर्कर देखें",
      featuredWorkersBadge: "5 किमी के भीतर",
      featuredWorkersTitle: "आपके पास के टॉप वेरिफाइड वर्कर",
      exploreAllWorkers: "सभी वर्कर देखें",
      areasKicker: "पूरे दिल्ली एनसीआर में नेटवर्क",
      areasTitle: "दिल्ली एनसीआर और हरियाणा के वे क्षेत्र जहाँ हम सेवा देते हैं",
      areasSubtitle:
        "अपने शहर पर क्लिक करें और लोकल वेरिफाइड वर्कर, GST डीलर व तुरंत डिलीवरी देखें।",
      workersLabel: "वर्कर",
      dealersLabel: "डीलर",
      reachLabel: "पहुँच",
      materialsKicker: "सत्यापित मटेरियल डीलर",
      materialsTitle: "रेट की तुलना करें और थोक मटेरियल कोटेशन मंगाएं",
      browseMaterials: "सभी मटेरियल व डीलर",
      requestBestQuote: "OTP-वेरिफाइड कोटेशन पाएं",
      indicativeRate: "एनसीआर अनुमानित रेट",
      brandsLabel: "ब्रांड्स",
      verifiedDealer: "GST सत्यापित डीलर",
      howItWorksTitle: "WorkerSathi कैसे काम करता है",
      howItWorksSubtitle: "4 आसान स्टेप्स में सत्यापित वर्कर बुक करें या असली मटेरियल मंगाएं।",
      dealerBadge: "अपना एनसीआर बिज़नेस बढ़ाएं",
      dealerTitle: "क्या आप मटेरियल डीलर, कॉन्ट्रैक्टर, वर्कर या मशीनरी मालिक हैं?",
      dealerSubtitle:
        "650+ सत्यापित डीलरों और 4,800+ कारीगरों से जुड़ें और पूरे दिल्ली NCR में रोज़ाना असली OTP-वेरिफाइड काम पाएं।",
      dealerCta: "फ्री पार्टनर रजिस्ट्रेशन",
      readBlogs: "निर्माण ब्लॉग्स पढ़ें",
    },
    workerCard: {
      verified: "आधार + OTP वेरिफाइड",
      idPending: "KYC लंबित",
      availableToday: "आज उपलब्ध",
      availableTomorrow: "कल उपलब्ध",
      busy: "व्यस्त",
      kmAway: "किमी दूर",
      yrsExp: "साल अनुभव",
      estLabel: "अनुमानित",
      viewProfile: "प्रोफ़ाइल देखें",
      contactBook: "वेरिफाई व बुक करें",
      activeLabel: "सक्रिय",
    },
    calculator: {
      badge: "फ्री दिल्ली एनसीआर कॉस्ट कैलकुलेटर",
      title: "मकान निर्माण बजट और मटेरियल कैलकुलेटर",
      subtitlePrefix: "तुरंत मार्केट अनुमान —",
      areaLabel: "प्रति मंज़िल बिल्ट-अप एरिया",
      floorsLabel: "मंज़िलों की संख्या",
      qualityLabel: "निर्माण क्वालिटी",
      budgetLabel: "अनुमानित कुल निर्माण बजट",
      cementLabel: "सीमेंट की ज़रूरत",
      steelLabel: "टीएमटी सरिया",
      bricksLabel: "ईंटें / AAC ब्लॉक",
      crewLabel: "मुख्य वर्कर टीम",
      bagsUnit: "बैग",
      tonsUnit: "टन",
      pcsUnit: "ईंटें",
      workersUnit: "वर्कर",
      ctaBtn: "सटीक OTP-वेरिफाइड BOQ कोटेशन पाएं",
      tiers: {
        basic: { label: "बजट / कोर", short: "बजट", desc: "मज़बूत स्ट्रक्चर + स्टैंडर्ड ब्रांडेड फिटिंग्स" },
        standard: { label: "स्टैंडर्ड NCR", short: "स्टैंडर्ड", desc: "UltraTech सीमेंट, Tata सरिया, Kajaria व Jaquar" },
        luxury: { label: "लग्ज़री कोठी", short: "लग्ज़री", desc: "इटैलियन मार्बल, Kohler, मॉड्यूलर वुड व स्मार्ट वायरिंग" },
      },
    },
    footer: {
      servingBadge: "संपूर्ण दिल्ली एनसीआर व हरियाणा",
      otpBadge: "अनिवार्य मोबाइल OTP + आधार KYC",
      quickLinks: "मुख्य पेजेस",
      workerServices: "वर्कर सेवाएं",
      ncrCities: "दिल्ली एनसीआर शहर",
      latestBlogs: "नए ब्लॉग्स",
      readAllBlogs: "सभी ब्लॉग्स पढ़ें →",
      copyright: "WorkerSathi.com — दिल्ली एनसीआर कंस्ट्रक्शन मार्केटप्लेस।",
      partnerWithUs: "पार्टनर बनें",
      sitemap: "साइटमैप",
    },
  },
};
