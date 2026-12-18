/**
 * CENTRALIZED EDITABLE SEO & MARKETING CONTENT FILE (ENGLISH + HINDI)
 * -------------------------------------------------------------------
 * Owner / Content Team can easily edit taglines, SEO articles, FAQs,
 * and city descriptions right here without touching UI layout code.
 */

export const BRAND_TAGLINES = {
  primary: {
    en: "Har Nirman Ka Bharosemand Sathi — Verified Workers, Materials & Machines Across Delhi NCR.",
    hi: "हर निर्माण का भरोसेमंद साथी — पूरे दिल्ली एनसीआर में सत्यापित वर्कर, मटेरियल और मशीनरी।",
    shortHook: "Build Smart. Build Verified.",
    adHeadline:
      "Need Verified Mistri, Labour or Cement in Delhi NCR? Book in 2 Mins on WorkerSathi.com!",
    seoMetaTitle:
      "WorkerSathi.com — Verified Construction Workers, Building Materials & Rentals Across Delhi NCR",
    seoMetaDescription:
      "Hire Aadhaar & OTP-verified construction workers within 5 km across Delhi, Gurugram, Noida, Greater Noida, Ghaziabad, Faridabad & Haryana NCR. Compare GST material dealer quotes & rent construction machinery.",
  },
};

export interface EditableContentBlock {
  id: string;
  badge: string;
  badgeHi: string;
  heading: string;
  headingHi: string;
  summary: string;
  summaryHi: string;
  paragraphs: string[];
  paragraphsHi: string[];
  keywords: string[];
  keywordsHi: string[];
}

export const HOMEPAGE_SEO_CONTENT: EditableContentBlock = {
  id: "delhi-ncr-construction-guide",
  badge: "Delhi NCR Construction Guide",
  badgeHi: "दिल्ली एनसीआर निर्माण गाइड",
  heading:
    "Trusted Construction Workers, Building Material Dealers & Machinery Across Delhi NCR",
  headingHi:
    "पूरे दिल्ली एनसीआर में भरोसेमंद निर्माण वर्कर, बिल्डिंग मटेरियल डीलर और मशीनरी",
  summary:
    "Whether you are building a home in Gurugram, renovating a flat in Noida or Delhi, or sourcing cement and TMT steel in Ghaziabad, Faridabad, Sonipat, or Bhiwadi — WorkerSathi.com makes every step fast, verified, and transparent.",
  summaryHi:
    "चाहे आप गुरुग्राम में नया मकान बनवा रहे हों, नोएडा या दिल्ली में फ्लैट रेनोवेट करवा रहे हों, या गाज़ियाबाद, फरीदाबाद, सोनीपत व भिवाड़ी में सीमेंट और सरिया मंगा रहे हों — WorkerSathi.com हर काम को आसान, सत्यापित और पारदर्शी बनाता है।",
  paragraphs: [
    "Instead of visiting crowded labour chowks with zero background verification, WorkerSathi.com lets you hire Aadhaar and OTP-verified Masons (Mistri), Helpers, Labour, Electricians, Plumbers, Carpenters, Painters, Tile Workers, POP Teams, Welders, Shuttering Workers, Bar Benders, and Civil Supervisors within 5 km of your construction site.",
    "Need bulk Cement (UltraTech, ACC, Ambuja), Fe 550D TMT Steel (Tata Tiscon, JSW, Jindal), washed Badarpur sand, AAC blocks, bricks, or Ready Mix Concrete (RMC)? Submit a single OTP-verified enquiry and compare genuine GST-billed quotes from verified NCR dealers—saving time and 6–12% on project costs.",
    "Every booking, quote request, partner signup, and login on WorkerSathi.com uses mandatory 4-digit Mobile OTP verification so homeowners, builders, workers, and dealers connect with complete trust and zero spam.",
  ],
  paragraphsHi: [
    "भीड़भाड़ वाले लेबर चौक जाने और बिना वेरिफिकेशन कारीगर रखने की परेशानी छोड़ें। WorkerSathi.com पर आप अपनी साइट के 5 किमी के अंदर आधार व OTP सत्यापित मिस्त्री, हेल्पर, लेबर, इलेक्ट्रीशियन, प्लंबर, कारपेंटर, पेंटर, टाइल मिस्त्री, पीओपी कारीगर, वेल्डर, शटरिंग, सरिया कारीगर और साइट सुपरवाइज़र तुरंत बुक कर सकते हैं।",
    "यदि आपको थोक में सीमेंट (UltraTech, ACC, Ambuja), Fe 550D टीएमटी सरिया (Tata Tiscon, JSW, Jindal), बदरपुर रेत, AAC ब्लॉक, ईंटें या रेडी मिक्स कंक्रीट (RMC) चाहिए, तो एक OTP-वेरिफाइड रिक्वेस्ट डालें और दिल्ली एनसीआर के सत्यापित GST डीलरों से सीधे बेस्ट रेट की तुलना करें।",
    "WorkerSathi.com पर हर बुकिंग, मटेरियल कोटेशन, लॉगिन और पार्टनर रजिस्ट्रेशन 4-डिजिट मोबाइल OTP वेरिफिकेशन से सुरक्षित है, जिससे फर्जी कॉल नहीं आते और ग्राहक, वर्कर व डीलर पूरे भरोसे के साथ जुड़ते हैं।",
  ],
  keywords: [
    "Construction Workers in Delhi NCR",
    "Hire Mistri in Gurugram",
    "Building Material Dealers Noida",
    "TMT Steel & Cement Rate Ghaziabad",
    "JCB & Shuttering Rental Faridabad",
    "Haryana NCR Contractors",
  ],
  keywordsHi: [
    "दिल्ली एनसीआर निर्माण वर्कर",
    "गुरुग्राम में मिस्त्री बुक करें",
    "नोएडा बिल्डिंग मटेरियल डीलर",
    "गाज़ियाबाद सीमेंट व सरिया रेट",
    "फरीदाबाद जेसीबी व शटरिंग किराया",
    "हरियाणा एनसीआर ठेकेदार",
  ],
};

export interface FAQItem {
  question: string;
  questionHi: string;
  answer: string;
  answerHi: string;
}

export const MARKETPLACE_FAQS: FAQItem[] = [
  {
    question: "Which cities and districts does WorkerSathi.com cover?",
    questionHi: "WorkerSathi.com किन-किन शहरों और जिलों में उपलब्ध है?",
    answer:
      "WorkerSathi.com serves all of Delhi NCR: Delhi (South, North, East, West, Central, Dwarka, Rohini), Gurugram, Noida, Greater Noida & Noida Extension, Ghaziabad, Faridabad, Haryana NCR (Sonipat, Bahadurgarh, Rohtak, Panipat, Rewari, Palwal), and nearby NCR districts like Bhiwadi, Meerut & Alwar.",
    answerHi:
      "WorkerSathi.com पूरे दिल्ली एनसीआर में काम करता है: दिल्ली (साउथ, नॉर्थ, ईस्ट, वेस्ट, द्वारका, रोहिणी), गुरुग्राम, नोएडा, ग्रेटर नोएडा व नोएडा एक्सटेंशन, गाज़ियाबाद, फरीदाबाद, हरियाणा एनसीआर (सोनीपत, बहादुरगढ़, रोहतक, पानीपत, रेवाड़ी, पलवल) और भिवाड़ी व मेरठ सहित आस-पास के क्षेत्र।",
  },
  {
    question: "How does Mobile OTP verification work on WorkerSathi.com?",
    questionHi: "WorkerSathi.com पर मोबाइल OTP वेरिफिकेशन कैसे काम करता है?",
    answer:
      "Every worker booking, material quote, partner registration, and login requires 4-digit mobile OTP verification to stop fake leads. Enter your 10-digit mobile number and verify using the last 4 digits of your mobile number.",
    answerHi:
      "हर वर्कर बुकिंग, मटेरियल कोटेशन, पार्टनर रजिस्ट्रेशन और लॉगिन के लिए 4-अंकों का मोबाइल OTP अनिवार्य है। अपना 10-अंकों का मोबाइल नंबर डालें और वेरिफिकेशन के लिए अपने मोबाइल नंबर के आखिरी 4 अंक OTP के रूप में दर्ज करें।",
  },
  {
    question: "How does the 5 km local worker search radius help?",
    questionHi: "5 किमी लोकल वर्कर खोज से क्या फायदा होता है?",
    answer:
      "Booking workers within 5 km of your site ensures punctual 9 AM arrival, zero travel dropouts, fair local daily wages, and quick support whenever you need extra helpers or masons.",
    answerHi:
      "साइट के 5 किमी के अंदर वर्कर बुक करने से कारीगर सुबह समय पर पहुँचते हैं, आने-जाने में देरी नहीं होती, सही लोकल रेट मिलता है और ज़रूरत पड़ने पर तुरंत अतिरिक्त हेल्पर या मिस्त्री मिल जाते हैं।",
  },
  {
    question: "Are building material dealers GST verified?",
    questionHi: "क्या बिल्डिंग मटेरियल डीलर GST सत्यापित होते हैं?",
    answer:
      "Yes. Partner material suppliers across Delhi, Gurugram, Noida, Ghaziabad & Faridabad are verified for GST billing, genuine branded stock, and weighbridge slips on bulk deliveries.",
    answerHi:
      "हाँ। दिल्ली, गुरुग्राम, नोएडा, गाज़ियाबाद और फरीदाबाद के हमारे पार्टनर डीलर GST बिलिंग, असली ब्रांडेड माल और धर्मकांटा (weighbridge) पर्ची के साथ सत्यापित होते हैं।",
  },
];
