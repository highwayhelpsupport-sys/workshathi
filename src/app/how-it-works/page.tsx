"use client";

import React from "react";
import {
  MapPin,
  ShieldCheck,
  PhoneCall,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { LangLink } from "@/components/LangLink";
import { useMarketplace } from "@/context/MarketplaceContext";

export default function HowItWorksPage() {
  const { lang } = useMarketplace();
  const isHi = lang === "hi";

  const steps = isHi
    ? [
        {
          num: "01",
          title: "अपनी दिल्ली एनसीआर लोकेशन चुनें",
          desc: "दिल्ली, गुरुग्राम, नोएडा, गाज़ियाबाद, फरीदाबाद या हरियाणा एनसीआर में अपनी साइट चुनें ताकि 5 किमी के अंदर के वर्कर और डीलर दिखें।",
          icon: MapPin,
        },
        {
          num: "02",
          title: "सत्यापित प्रोफ़ाइल और रेट की तुलना करें",
          desc: "कारीगरों का अनुभव, आधार KYC बैज, रेटिंग और उपलब्धता देखें — या सीमेंट व सरिया के लिए GST डीलर कोटेशन की तुलना करें।",
          icon: ShieldCheck,
        },
        {
          num: "03",
          title: "4-डिजिट मोबाइल OTP से वेरिफाई व बुक करें",
          desc: "अपना 10-अंकों का मोबाइल नंबर डालकर आखिरी 4 अंक OTP से वेरिफाई करें और बिना स्पैम के तुरंत बुकिंग पक्की करें।",
          icon: PhoneCall,
        },
        {
          num: "04",
          title: "समय पर काम और पारदर्शी बिलिंग",
          desc: "सत्यापित कारीगरों की समय पर उपस्थिति, असली ब्रांडेड मटेरियल और भरोसेमंद सपोर्ट (+91 85068-02741) का लाभ उठाएं।",
          icon: CheckCircle2,
        },
      ]
    : [
        {
          num: "01",
          title: "Select Your Delhi NCR Site Location",
          desc: "Pick Delhi, Gurugram, Noida, Ghaziabad, Faridabad, or any Haryana NCR sector so WorkerSathi shows verified workers and dealers within 5 km.",
          icon: MapPin,
        },
        {
          num: "02",
          title: "Compare Verified Profiles & Live Quotes",
          desc: "Check worker trade experience, Aadhaar KYC badges, customer ratings & availability—or compare multi-dealer GST quotes for cement & TMT steel.",
          icon: ShieldCheck,
        },
        {
          num: "03",
          title: "Verify via 4-Digit Mobile OTP & Book",
          desc: "Confirm your request with instant Mobile OTP verification so every worker booking and material quote stays 100% genuine and spam-free.",
          icon: PhoneCall,
        },
        {
          num: "04",
          title: "On-Time Arrival & Transparent Support",
          desc: "Enjoy punctual site arrival, genuine GST material deliveries, and dedicated Delhi NCR helpline support at +91 85068-02741.",
          icon: CheckCircle2,
        },
      ];

  return (
    <div className="pb-16">
      <section className="bg-gradient-to-r from-[#0B1E40] to-[#174A78] text-white py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <span className="inline-block px-3 py-1 rounded-full bg-[#FFC928] text-[#0B1E40] text-xs font-extrabold mb-3">
            {isHi ? "सरल • पारदर्शी • OTP सत्यापित" : "Simple • Transparent • OTP Verified"}
          </span>
          <h1 className="font-heading text-3xl sm:text-4xl font-extrabold">
            {isHi ? "WorkerSathi.com कैसे काम करता है" : "How WorkerSathi.com Works"}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-200">
            {isHi
              ? "दिल्ली एनसीआर के घर मालिकों, बिल्डरों और ठेकेदारों के लिए सबसे भरोसेमंद कंस्ट्रक्शन प्लेटफॉर्म।"
              : "Built for Delhi NCR homeowners, plot owners, and civil contractors who want dependable labour and genuine materials without middleman chaos."}
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-10 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {steps.map(({ num, title, desc, icon: Icon }) => (
            <div
              key={num}
              className="bg-white rounded-3xl border border-slate-200 p-6 shadow-2xs"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="w-11 h-11 rounded-2xl bg-[#F58220] text-white font-heading font-extrabold flex items-center justify-center">
                  {num}
                </span>
                <Icon className="w-6 h-6 text-[#174A78]" />
              </div>
              <h2 className="font-heading font-bold text-lg text-[#102B4E]">
                {title}
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {desc}
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-3xl bg-[#0B1E40] text-white p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="font-heading font-bold text-xl">
              {isHi
                ? "क्या आप दिल्ली एनसीआर में अपना प्रोजेक्ट शुरू करने के लिए तैयार हैं?"
                : "Ready to start your project in Delhi NCR?"}
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              {isHi
                ? "5 किमी के भीतर सत्यापित वर्कर खोजें या थोक मटेरियल कोटेशन मंगाएं।"
                : "Explore verified workers within 5 km or request bulk material quotes now."}
            </p>
          </div>
          <LangLink
            href="/workers"
            className="px-5 py-3 rounded-xl bg-[#F58220] hover:bg-[#E07010] text-white text-sm font-bold inline-flex items-center gap-2 shrink-0"
          >
            {isHi ? "अभी वर्कर खोजें" : "Find Workers Now"}{" "}
            <ArrowRight className="w-4 h-4" />
          </LangLink>
        </div>
      </div>
    </div>
  );
}
