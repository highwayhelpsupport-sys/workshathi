"use client";

import React from "react";
import {
  ShieldCheck,
  Award,
  HeartHandshake,
  Building2,
  MapPin,
  PhoneCall,
  Mail,
  Quote,
  ArrowRight,
  CheckCircle2,
  CreditCard,
} from "lucide-react";
import { useMarketplace } from "@/context/MarketplaceContext";
import { LangLink } from "@/components/LangLink";
import {
  OFFICIAL_PHONE_DISPLAY,
  OFFICIAL_PHONE_RAW,
  OFFICIAL_WHATSAPP_BASE,
} from "@/components/FloatingWhatsApp";

export default function FounderPage() {
  const { lang, openPaymentModal } = useMarketplace();
  const isHi = lang === "hi";

  const pillars = isHi
    ? [
        {
          icon: ShieldCheck,
          title: "100% सत्यापित भरोसा",
          desc: "हर कारीगर के लिए आधार KYC और हर ग्राहक बुकिंग व कोटेशन के लिए अनिवार्य मोबाइल OTP वेरिफिकेशन।",
        },
        {
          icon: HeartHandshake,
          title: "कारीगरों का सम्मान व नियमित काम",
          desc: "मिस्त्री, हेल्पर, इलेक्ट्रीशियन, प्लंबर और लेबर को सीधे काम और समय पर पूरा मेहनताना दिलाना।",
        },
        {
          icon: Building2,
          title: "असली मटेरियल व पारदर्शी रेट",
          desc: "दिल्ली एनसीआर के सत्यापित GST डीलरों से सीधे सीमेंट, सरिया, रेत और मशीनरी बिना बिचौलियों के।",
        },
      ]
    : [
        {
          icon: ShieldCheck,
          title: "100% Verified Trust",
          desc: "Aadhaar KYC for skilled workers and mandatory Mobile OTP verification on every booking, quote, and dealer inquiry.",
        },
        {
          icon: HeartHandshake,
          title: "Dignity & Steady Work for Trades",
          desc: "Empowering masons, helpers, electricians, plumbers, and daily-wage workers with direct jobs and fair, timely earnings.",
        },
        {
          icon: Building2,
          title: "Genuine Materials & Fair Pricing",
          desc: "Connecting homeowners and contractors directly with GST-verified Delhi NCR material dealers and equipment yards.",
        },
      ];

  const milestones = isHi
    ? [
        "संपूर्ण दिल्ली एनसीआर और हरियाणा में 4,800+ सत्यापित निर्माण वर्कर का नेटवर्क",
        "14 प्रमुख कंस्ट्रक्शन ट्रेड श्रेणियों में 5 किमी लोकल वर्कर खोज",
        "650+ GST-सत्यापित बिल्डिंग मटेरियल डीलर और मशीनरी रेंटल पार्टनर",
        "हिंदी और अंग्रेज़ी दोनों भाषाओं में आसान मोबाइल-फर्स्ट बुकिंग व सुरक्षित भुगतान",
      ]
    : [
        "4,800+ Aadhaar & OTP-verified construction workers across Delhi NCR & Haryana",
        "5 km hyperlocal discovery across all 14 essential construction trade categories",
        "650+ GST-verified building material dealers and machinery rental partners",
        "Mobile-first bilingual (English & Hindi) marketplace with transparent payments",
      ];

  return (
    <div className="pb-16">
      {/* Founder Hero */}
      <section className="bg-gradient-to-r from-[#0B1E40] to-[#174A78] text-white py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Executive Monogram / Founder Identity Card */}
          <div className="lg:col-span-4 flex justify-center">
            <div className="w-full max-w-[290px] rounded-3xl bg-white/10 border border-white/20 backdrop-blur-sm p-6 text-center shadow-2xl">
              <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-[#F58220] to-[#FFC928] p-1 shadow-xl">
                <div className="w-full h-full rounded-full bg-[#0B1E40] flex flex-col items-center justify-center">
                  <span className="font-heading text-4xl font-extrabold text-white tracking-tight">
                    DD
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#FFC928] mt-0.5">
                    Founder
                  </span>
                </div>
              </div>
              <h2 className="font-heading text-2xl font-extrabold text-white mt-4">
                {isHi ? "दीक्षा दुबे" : "Diksha Dubey"}
              </h2>
              <p className="text-xs font-bold text-[#FFC928] mt-1">
                {isHi
                  ? "संस्थापक (Founder), WorkerSathi.com"
                  : "Founder & CEO, WorkerSathi.com"}
              </p>
              <div className="mt-4 pt-4 border-t border-white/15 flex items-center justify-center gap-1.5 text-xs text-slate-200">
                <MapPin className="w-3.5 h-3.5 text-[#F58220]" />
                <span>{isHi ? "दिल्ली एनसीआर, भारत" : "Delhi NCR, India"}</span>
              </div>
            </div>
          </div>

          {/* Intro & Vision */}
          <div className="lg:col-span-8 space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFC928] text-[#0B1E40] text-xs font-extrabold">
              <Award className="w-3.5 h-3.5" />
              {isHi ? "हमारी संस्थापक से मिलें" : "Meet Our Founder"}
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
              {isHi
                ? "दीक्षा दुबे — हर निर्माण कार्य को भरोसेमंद व आसान बनाने का विज़न"
                : "Diksha Dubey — Building India's Most Trusted Construction Marketplace"}
            </h1>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              {isHi
                ? "दीक्षा दुबे ने WorkerSathi.com की स्थापना इस उद्देश्य के साथ की कि दिल्ली एनसीआर और हरियाणा में घर बनवाने वाले हर परिवार, बिल्डर और ठेकेदार को बिना किसी परेशानी के सत्यापित कारीगर, असली बिल्डिंग मटेरियल और भरोसेमंद निर्माण सेवाएं एक ही प्लेटफॉर्म पर मिल सकें।"
                : "Diksha Dubey founded WorkerSathi.com with a clear mission: to bring trust, speed, and transparency to India's unorganized construction ecosystem—helping homeowners, builders, and contractors across Delhi NCR & Haryana connect directly with verified workers, genuine GST material dealers, and dependable machinery."}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <LangLink
                href="/contact"
                className="px-5 py-2.5 rounded-xl bg-[#F58220] hover:bg-[#E07010] text-white text-xs sm:text-sm font-extrabold transition inline-flex items-center gap-2"
              >
                <span>{isHi ? "हमारी टीम से जुड़ें" : "Connect With Our Team"}</span>
                <ArrowRight className="w-4 h-4" />
              </LangLink>
              <button
                type="button"
                onClick={() => openPaymentModal()}
                className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs sm:text-sm font-bold transition inline-flex items-center gap-2 cursor-pointer"
              >
                <CreditCard className="w-4 h-4 text-[#FFC928]" />
                <span>{isHi ? "ऑनलाइन भुगतान करें" : "Secure Payment Options"}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main About Founder Narrative */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-10">
        {/* Founder's Story */}
        <article className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-9 shadow-2xs space-y-4">
          <h2 className="font-heading text-2xl font-extrabold text-[#102B4E]">
            {isHi ? "दीक्षा दुबे के बारे में (About Diksha Dubey)" : "About Diksha Dubey"}
          </h2>

          {isHi ? (
            <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              <p>
                भारत का कंस्ट्रक्शन सेक्टर करोड़ों कुशल कारीगरों और लाखों परिवारों के सपनों के घर से जुड़ा है, लेकिन इसके बावजूद सही मिस्त्री, इलेक्ट्रीशियन, प्लंबर या असली सीमेंट-सरिया डीलर खोजना आज भी सबसे बड़ी चुनौती बना हुआ था। इसी ज़मीनी समस्या को करीब से देखकर{" "}
                <strong className="text-[#102B4E]">दीक्षा दुबे</strong> ने{" "}
                <strong className="text-[#F58220]">WorkerSathi.com</strong> की नींव रखी।
              </p>
              <p>
                दीक्षा दुबे का मानना है कि टेक्नोलॉजी का असली मकसद आम लोगों और मेहनतकश कारीगरों दोनों की ज़िंदगी को आसान बनाना है। WorkerSathi.com के माध्यम से एक ओर जहाँ ग्राहकों को अपनी साइट के 5 किमी के अंदर आधार व OTP सत्यापित कारीगर और पारदर्शी मंडी रेट मिलते हैं, वहीं दूसरी ओर कुशल वर्करों और लोकल मटेरियल डीलरों को बिना बिचौलियों के लगातार काम और सम्मानजनक पहचान मिलती है।
              </p>
              <p>
                दिल्ली, गुरुग्राम, नोएडा, ग्रेटर नोएडा, गाज़ियाबाद, फरीदाबाद और हरियाणा एनसीआर में मज़बूत पकड़ बनाने के बाद, दीक्षा दुबे के नेतृत्व में WorkerSathi.com का लक्ष्य पूरे भारत के हर शहर में निर्माण कार्यों को डिजिटल, सुरक्षित और 100% भरोसेमंद बनाना है।
              </p>
            </div>
          ) : (
            <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              <p>
                Construction powers millions of livelihoods and family dreams across India, yet finding a reliable mason, electrician, plumber, or genuine cement &amp; steel supplier has long remained fragmented and stressful. Experiencing these on-ground challenges firsthand inspired{" "}
                <strong className="text-[#102B4E]">Diksha Dubey</strong> to build{" "}
                <strong className="text-[#F58220]">WorkerSathi.com</strong>.
              </p>
              <p>
                Driven by a people-first vision, Diksha believes technology should empower both homeowners and India&apos;s hardworking construction workforce equally. Through WorkerSathi.com, customers get instant 5 km access to Aadhaar &amp; OTP-verified trade professionals and GST-verified material dealers, while skilled workers gain consistent daily opportunities, digital credibility, and fair wages without middleman exploitation.
              </p>
              <p>
                Under Diksha Dubey&apos;s leadership, WorkerSathi.com serves Delhi, Gurugram, Noida, Greater Noida, Ghaziabad, Faridabad, and Haryana NCR—with a clear roadmap to become India&apos;s go-to digital partner for every construction need.
              </p>
            </div>
          )}

          {/* Quote Block */}
          <blockquote className="mt-6 p-5 sm:p-6 rounded-2xl bg-[#F5F7FA] border-l-4 border-[#F58220]">
            <Quote className="w-6 h-6 text-[#F58220] mb-2" />
            <p className="font-heading font-bold text-base sm:text-lg text-[#102B4E] leading-snug">
              {isHi
                ? "“हर घर सिर्फ ईंट और सीमेंट से नहीं, बल्कि भरोसे और सही कारीगरों की मेहनत से बनता है। WorkerSathi.com उसी भरोसे का डिजिटल साथी है।”"
                : "“Every home is built not just with bricks and cement, but with trust and skilled hands. WorkerSathi.com is our promise to make that trust effortless for every family and every worker.”"}
            </p>
            <footer className="mt-2 text-xs font-extrabold text-[#F58220]">
              — {isHi ? "दीक्षा दुबे, संस्थापक (WorkerSathi.com)" : "Diksha Dubey, Founder — WorkerSathi.com"}
            </footer>
          </blockquote>
        </article>

        {/* Core Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {pillars.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs"
            >
              <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#F58220] flex items-center justify-center mb-3">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="font-heading font-bold text-base text-[#102B4E]">
                {title}
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                {desc}
              </p>
            </div>
          ))}
        </div>

        {/* Key Highlights & Direct Contact */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-2xs grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-7 space-y-3">
            <h2 className="font-heading text-xl font-extrabold text-[#102B4E]">
              {isHi ? "WorkerSathi.com की प्रमुख उपलब्धियाँ" : "What We Are Building Together"}
            </h2>
            <ul className="space-y-2.5">
              {milestones.map((m) => (
                <li
                  key={m}
                  className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-slate-700"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#16864A] shrink-0 mt-0.5" />
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-5 p-5 rounded-2xl bg-[#0B1E40] text-white space-y-3">
            <h3 className="font-heading font-bold text-base text-[#FFC928]">
              {isHi ? "फाउंडर ऑफिस व सपोर्ट" : "Founder's Desk & Support"}
            </h3>
            <a
              href={`tel:+91${OFFICIAL_PHONE_RAW}`}
              className="flex items-center gap-2 text-sm font-bold hover:text-[#FFC928]"
            >
              <PhoneCall className="w-4 h-4 text-[#F58220]" />
              {OFFICIAL_PHONE_DISPLAY}
            </a>
            <div className="flex items-center gap-2 text-xs text-slate-200">
              <Mail className="w-4 h-4 text-[#F58220]" />
              support@workersathi.com
            </div>
            <div className="pt-2 flex flex-wrap gap-2">
              <a
                href={OFFICIAL_WHATSAPP_BASE}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 text-center py-2 px-3 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-extrabold transition"
              >
                {isHi ? "व्हाट्सऐप चैट" : "WhatsApp Us"}
              </a>
              <LangLink
                href="/for-dealers"
                className="flex-1 text-center py-2 px-3 rounded-xl bg-[#F58220] hover:bg-[#E07010] text-white text-xs font-extrabold transition"
              >
                {isHi ? "पार्टनर बनें" : "Join as Partner"}
              </LangLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
