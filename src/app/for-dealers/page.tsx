"use client";

import React, { useState } from "react";
import { ShieldCheck, TrendingUp, Users, Building2, CheckCircle2 } from "lucide-react";
import { ALL_NCR_LOCATIONS } from "@/data/ncrData";
import { useMarketplace } from "@/context/MarketplaceContext";
import { OtpVerificationBox } from "@/components/OtpVerificationBox";

export default function ForDealersPage() {
  const { lang, showToast, verifiedPhone, setVerifiedPhone } = useMarketplace();
  const isHi = lang === "hi";
  const [partnerType, setPartnerType] = useState("Building Material Dealer");
  const [businessName, setBusinessName] = useState("");
  const [phone, setPhone] = useState(verifiedPhone || "");
  const [isOtpVerified, setIsOtpVerified] = useState(Boolean(verifiedPhone));
  const [area, setArea] = useState<string>(ALL_NCR_LOCATIONS[0].label);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isOtpVerified) return;
    setSubmitted(true);
    showToast(
      `OTP-Verified Partner Application received for ${businessName}! Our Delhi NCR team will call +91 ${phone}.`
    );
  };

  return (
    <div className="pb-16">
      <section className="bg-gradient-to-r from-[#102B4E] to-[#174A78] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-block px-3 py-1 rounded-full bg-[#FFC928] text-[#102B4E] text-xs font-extrabold">
              {isHi
                ? "WorkerSathi पार्टनर नेटवर्क • संपूर्ण दिल्ली एनसीआर व हरियाणा"
                : "WorkerSathi Partner Network • Entire Delhi NCR & Haryana"}
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl font-extrabold leading-tight">
              {isHi
                ? "100% OTP-सत्यापित डेली लीड्स के साथ अपना कंस्ट्रक्शन बिज़नेस बढ़ाएं"
                : "Grow Your Construction Business With 100% OTP-Verified Daily Leads"}
            </h1>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              {isHi
                ? "चाहे आप सीमेंट व सरिया डीलर हों, JCB/शटरिंग रेंटल मालिक हों, कॉन्ट्रैक्टर हों या कुशल मिस्त्री/वर्कर — WorkerSathi आपको दिल्ली, गुरुग्राम, नोएडा, गाज़ियाबाद, फरीदाबाद व हरियाणा एनसीआर के असली ग्राहकों से सीधे जोड़ता है।"
                : "Whether you supply cement & TMT steel, rent out JCBs and shuttering plates, run a turnkey contracting firm, or are a skilled trade worker — WorkerSathi connects you directly with active construction sites across Delhi, Gurugram, Noida, Greater Noida, Ghaziabad, Faridabad & Haryana NCR."}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              {[
                { icon: TrendingUp, label: "650+ GST Dealers" },
                { icon: Users, label: "4,800+ Verified Workers" },
                { icon: ShieldCheck, label: "Zero Fake Leads (OTP)" },
              ].map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-2.5 p-3 rounded-xl bg-white/10 border border-white/15 text-xs font-bold"
                >
                  <Icon className="w-4 h-4 text-[#FFC928] shrink-0" />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white text-[#172B45] rounded-3xl p-6 sm:p-7 shadow-2xl">
              {submitted ? (
                <div className="text-center py-6 space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-[#16864A] mx-auto" />
                  <h2 className="font-heading text-xl font-extrabold text-[#102B4E]">
                    OTP-Verified Application Submitted!
                  </h2>
                  <p className="text-sm text-slate-600">
                    Thank you, <strong>{businessName}</strong>. Our Delhi NCR
                    onboarding team will call your verified number{" "}
                    <strong>+91 {phone}</strong> within 2 hours to activate your
                    Verified Partner profile.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setBusinessName("");
                    }}
                    className="mt-2 px-4 py-2 rounded-xl bg-[#102B4E] text-white text-xs font-bold cursor-pointer"
                  >
                    Submit Another Registration
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Building2 className="w-5 h-5 text-[#F58220]" />
                    <h2 className="font-heading font-extrabold text-lg text-[#102B4E]">
                      Register Free as NCR Partner
                    </h2>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Partner Category
                    </label>
                    <select
                      value={partnerType}
                      onChange={(e) => setPartnerType(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-[#F5F7FA] text-sm font-semibold outline-none focus:border-[#F58220]"
                    >
                      <option>Building Material Dealer (GST)</option>
                      <option>Skilled Construction Worker / Mistri</option>
                      <option>Machinery / Shuttering Rental Provider</option>
                      <option>Turnkey Contractor / Civil Engineer</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Business or Full Name
                    </label>
                    <input
                      required
                      type="text"
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="e.g., Shree Balaji Traders / Rajesh Kumar"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-[#F5F7FA] text-sm outline-none focus:border-[#F58220] focus:bg-white"
                    />
                  </div>

                  <OtpVerificationBox
                    phone={phone}
                    onPhoneChange={(val) => {
                      setPhone(val);
                      if (val !== verifiedPhone) setIsOtpVerified(false);
                    }}
                    verified={isOtpVerified}
                    onVerified={(clean) => {
                      setIsOtpVerified(true);
                      setVerifiedPhone(clean);
                    }}
                    label="Partner Mobile (Mandatory OTP)"
                  />

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Primary Service Hub (Delhi NCR)
                    </label>
                    <select
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-[#F5F7FA] text-sm font-semibold outline-none focus:border-[#F58220]"
                    >
                      {ALL_NCR_LOCATIONS.map((loc) => (
                        <option key={loc.label} value={loc.label}>
                          {loc.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="submit"
                    disabled={!isOtpVerified}
                    className={`w-full py-3 rounded-xl text-sm font-extrabold shadow-md transition ${
                      isOtpVerified
                        ? "bg-[#F58220] hover:bg-[#E07010] text-white cursor-pointer"
                        : "bg-slate-200 text-slate-500 cursor-not-allowed"
                    }`}
                  >
                    {isOtpVerified
                      ? "Submit Verified Partner Registration"
                      : "Verify Mobile OTP Above to Submit"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
