"use client";

import React from "react";
import { ShieldCheck, PhoneCall, Mail } from "lucide-react";
import { useMarketplace } from "@/context/MarketplaceContext";
import { LangLink } from "@/components/LangLink";
import { OFFICIAL_PHONE_DISPLAY, OFFICIAL_PHONE_RAW } from "@/components/FloatingWhatsApp";

export default function PrivacyPolicyPage() {
  const { lang } = useMarketplace();
  const isHi = lang === "hi";

  const sections = isHi
    ? [
        {
          title: "1. हम कौन-सी जानकारी एकत्र करते हैं",
          body: "जब आप WorkerSathi.com पर वर्कर बुक करते हैं, मटेरियल कोटेशन मंगाते हैं या पार्टनर के रूप में रजिस्टर करते हैं, तो हम आपका नाम, मोबाइल नंबर (OTP सत्यापन के लिए), प्रोजेक्ट लोकेशन (दिल्ली एनसीआर सेक्टर/शहर) और काम का विवरण एकत्र करते हैं। वर्कर और डीलर पार्टनर्स के लिए आधार KYC और GST विवरण सत्यापन हेतु लिया जाता है।",
        },
        {
          title: "2. मोबाइल OTP सत्यापन और सुरक्षा",
          body: "फर्जी लीड्स और स्पैम कॉल रोकने के लिए हर बुकिंग, कोटेशन, लॉगिन और रजिस्ट्रेशन पर मोबाइल OTP वेरिफिकेशन लागू किया गया है। आपका मोबाइल नंबर केवल संबंधित सत्यापित वर्कर, मटेरियल डीलर या सपोर्ट टीम के साथ आपके अनुरोध को पूरा करने के लिए साझा किया जाता है।",
        },
        {
          title: "3. आपकी जानकारी का उपयोग कैसे होता है",
          body: "हम आपके डेटा का उपयोग केवल आपकी साइट के 5 किमी के अंदर सही कारीगर खोजने, सत्यापित GST डीलरों से बेस्ट रेट कोटेशन दिलाने, WhatsApp/कॉल द्वारा बुकिंग अपडेट देने और प्लेटफॉर्म की सुरक्षा बेहतर बनाने के लिए करते हैं। हम आपका मोबाइल नंबर किसी भी थर्ड-पार्टी स्पैम मार्केटर को नहीं बेचते।",
        },
        {
          title: "4. लोकेशन डेटा (GPS) और कुकीज़",
          body: "यदि आप 'मेरी लोकेशन पहचानें' (Detect My Location) का उपयोग करते हैं, तो लोकेशन केवल आपके आस-पास के दिल्ली एनसीआर वर्कर और डीलर दिखाने के लिए उपयोग होती है। आपकी भाषा पसंद (हिंदी / अंग्रेज़ी) सहेजने के लिए हल्के ब्राउज़र स्टोरेज का उपयोग किया जाता है।",
        },
        {
          title: "5. आपके अधिकार और डेटा हटाने का अनुरोध",
          body: "आप किसी भी समय अपने खाते की जानकारी अपडेट या डिलीट करवाने के लिए हमारी सपोर्ट टीम से संपर्क कर सकते हैं। हम 7 कार्य दिवसों के भीतर सभी वैध अनुरोधों का समाधान करते हैं।",
        },
      ]
    : [
        {
          title: "1. Information We Collect",
          body: "When you book a construction worker, request building material quotes, submit an inquiry, or register as a partner on WorkerSathi.com, we collect your name, mobile number (for mandatory OTP verification), Delhi NCR project location, and work requirements. For workers and material dealers, Aadhaar KYC and GSTIN details are collected strictly for platform verification.",
        },
        {
          title: "2. Mandatory Mobile OTP Verification & Anti-Spam Protection",
          body: "Every booking, quote request, partner signup, and account login requires Mobile OTP verification to prevent fake leads and protect customer privacy. Your phone number is shared solely with the relevant verified worker, contractor, or GST dealer required to fulfill your active request.",
        },
        {
          title: "3. How We Use Your Information",
          body: "We use your information exclusively to connect you with verified construction workers within 5 km, deliver competitive multi-dealer quotes across Delhi NCR, send booking confirmations via phone/WhatsApp, and maintain trust & rating integrity. We never sell customer phone numbers to third-party telemarketers.",
        },
        {
          title: "4. Location Access (GPS) & Browser Storage",
          body: "If you choose 'Detect My Location', browser geolocation is used only to identify your nearest Delhi NCR locality for 5 km worker discovery. Minimal browser storage is used to remember your selected language (English / Hindi) across pages.",
        },
        {
          title: "5. Your Privacy Rights & Grievance Redressal",
          body: "You may request correction or deletion of your personal data at any time by contacting our Grievance & Support Desk below. Valid requests are processed within 7 working days in compliance with applicable Indian IT & Data Protection laws.",
        },
      ];

  return (
    <div className="pb-16">
      <section className="bg-gradient-to-r from-[#0B1E40] to-[#174A78] text-white py-11">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFC928] text-[#0B1E40] text-xs font-extrabold mb-3">
            <ShieldCheck className="w-3.5 h-3.5" />
            {isHi ? "डेटा सुरक्षा व गोपनीयता" : "Data Security & Trust"}
          </span>
          <h1 className="font-heading text-3xl sm:text-4xl font-extrabold">
            {isHi ? "गोपनीयता नीति (Privacy Policy)" : "Privacy Policy"}
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-slate-200">
            {isHi
              ? "अंतिम अपडेट: दिसंबर 2026 • WorkerSathi.com (दिल्ली एनसीआर कंस्ट्रक्शन मार्केटप्लेस)"
              : "Last Updated: December 2026 • WorkerSathi.com (Delhi NCR Construction Marketplace)"}
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-10">
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-2xs space-y-7">
          {sections.map((sec) => (
            <section key={sec.title} className="space-y-2">
              <h2 className="font-heading text-lg sm:text-xl font-extrabold text-[#102B4E]">
                {sec.title}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {sec.body}
              </p>
            </section>
          ))}

          {/* Grievance / Contact Box */}
          <div className="pt-6 border-t border-slate-200 space-y-3">
            <h2 className="font-heading text-lg font-extrabold text-[#102B4E]">
              {isHi ? "संपर्क और शिकायत अधिकारी" : "Privacy & Grievance Contact"}
            </h2>
            <div className="flex flex-wrap gap-4 text-sm font-bold text-[#102B4E]">
              <a
                href={`tel:+91${OFFICIAL_PHONE_RAW}`}
                className="inline-flex items-center gap-2 hover:text-[#F58220]"
              >
                <PhoneCall className="w-4 h-4 text-[#F58220]" />
                {OFFICIAL_PHONE_DISPLAY}
              </a>
              <span className="inline-flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#174A78]" />
                support@workersathi.com
              </span>
            </div>
            <div className="pt-2">
              <LangLink
                href="/contact"
                className="inline-flex items-center px-5 py-2.5 rounded-xl bg-[#0B1E40] hover:bg-[#174A78] text-white text-xs font-bold transition"
              >
                {isHi ? "संपर्क पेज पर जाएं →" : "Go to Contact Us Page →"}
              </LangLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
