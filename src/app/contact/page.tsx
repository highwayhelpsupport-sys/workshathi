"use client";

import React, { useState } from "react";
import {
  PhoneCall,
  Mail,
  MapPin,
  Clock,
  CheckCircle2,
  MessageCircle,
  Send,
} from "lucide-react";
import { useMarketplace } from "@/context/MarketplaceContext";
import { OtpVerificationBox } from "@/components/OtpVerificationBox";
import {
  OFFICIAL_PHONE_DISPLAY,
  OFFICIAL_PHONE_RAW,
  OFFICIAL_WHATSAPP_BASE,
} from "@/components/FloatingWhatsApp";

export default function ContactUsPage() {
  const { lang, verifiedPhone, setVerifiedPhone, showToast } = useMarketplace();
  const isHi = lang === "hi";

  const [name, setName] = useState("");
  const [phone, setPhone] = useState(verifiedPhone || "");
  const [isOtpVerified, setIsOtpVerified] = useState(Boolean(verifiedPhone));
  const [topic, setTopic] = useState(
    isHi ? "वर्कर बुकिंग सहायता" : "Worker Booking Support"
  );
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isOtpVerified) return;
    setSubmitted(true);
    showToast(
      isHi
        ? `आपका OTP-सत्यापित संदेश प्राप्त हो गया है! हमारी टीम +91 ${phone} पर संपर्क करेगी।`
        : `Your OTP-verified message has been received! Our NCR support team will call +91 ${phone}.`
    );
  };

  return (
    <div className="pb-16">
      {/* Header Banner */}
      <section className="bg-gradient-to-r from-[#0B1E40] to-[#174A78] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-block px-3 py-1 rounded-full bg-[#FFC928] text-[#0B1E40] text-xs font-extrabold mb-3">
            {isHi ? "24×7 सहायता • दिल्ली एनसीआर सपोर्ट" : "Delhi NCR Support Desk"}
          </span>
          <h1 className="font-heading text-3xl sm:text-4xl font-extrabold">
            {isHi ? "हमसे संपर्क करें (Contact Us)" : "Contact WorkerSathi.com"}
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-slate-200 max-w-2xl">
            {isHi
              ? "दिल्ली, गुरुग्राम, नोएडा, गाज़ियाबाद, फरीदाबाद और हरियाणा एनसीआर में वर्कर बुकिंग, मटेरियल कोटेशन या डीलर पार्टनरशिप के लिए सीधे कॉल या व्हाट्सऐप करें।"
              : "Reach our Delhi NCR team directly by phone, WhatsApp, or OTP-verified message for worker hiring, bulk material quotes, or dealer onboarding."}
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Contact Info Cards */}
        <div className="lg:col-span-5 space-y-4">
          <a
            href={`tel:+91${OFFICIAL_PHONE_RAW}`}
            className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-slate-200 hover:border-[#F58220] shadow-2xs transition"
          >
            <div className="w-11 h-11 rounded-xl bg-orange-50 text-[#F58220] flex items-center justify-center shrink-0">
              <PhoneCall className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-500">
                {isHi ? "डायरेक्ट हेल्पलाइन कॉल" : "Direct Helpline Call"}
              </div>
              <div className="font-heading font-extrabold text-lg text-[#102B4E] mt-0.5">
                {OFFICIAL_PHONE_DISPLAY}
              </div>
              <div className="text-xs text-slate-500 mt-0.5">
                {isHi ? "सुबह 7 बजे से रात 9 बजे तक (सात दिन)" : "7:00 AM – 9:00 PM (All 7 Days)"}
              </div>
            </div>
          </a>

          <a
            href={`${OFFICIAL_WHATSAPP_BASE}?text=${encodeURIComponent(
              isHi
                ? "नमस्ते WorkerSathi.com, मुझे निर्माण सेवा की जानकारी चाहिए।"
                : "Hello WorkerSathi.com, I need construction support in Delhi NCR."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-4 p-5 rounded-2xl bg-emerald-50 border border-emerald-200 hover:border-[#16864A] shadow-2xs transition"
          >
            <div className="w-11 h-11 rounded-xl bg-[#25D366] text-white flex items-center justify-center shrink-0">
              <MessageCircle className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-[#16864A]">
                {isHi ? "तुरंत व्हाट्सऐप चैट" : "Instant WhatsApp Support"}
              </div>
              <div className="font-heading font-extrabold text-lg text-[#102B4E] mt-0.5">
                {OFFICIAL_PHONE_DISPLAY}
              </div>
              <div className="text-xs text-slate-600 mt-0.5">
                {isHi
                  ? "साइट फोटो या मटेरियल लिस्ट सीधे व्हाट्सऐप पर भेजें"
                  : "Send site requirements or BOQ list directly on WhatsApp"}
              </div>
            </div>
          </a>

          <div className="p-5 rounded-2xl bg-white border border-slate-200 space-y-3.5 text-sm">
            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-[#174A78] mt-1 shrink-0" />
              <div>
                <div className="text-xs font-bold text-slate-500">
                  {isHi ? "ईमेल सहायता" : "Email Support"}
                </div>
                <div className="font-bold text-[#102B4E]">
                  support@workersathi.com
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#F58220] mt-1 shrink-0" />
              <div>
                <div className="text-xs font-bold text-slate-500">
                  {isHi ? "सेवा क्षेत्र" : "Service Region"}
                </div>
                <div className="font-semibold text-slate-700 text-xs sm:text-sm">
                  {isHi
                    ? "दिल्ली, गुरुग्राम, नोएडा, ग्रेटर नोएडा, गाज़ियाबाद, फरीदाबाद, सोनीपत, बहादुरगढ़, रोहतक व हरियाणा एनसीआर"
                    : "Delhi, Gurugram, Noida, Greater Noida, Ghaziabad, Faridabad, Sonipat, Bahadurgarh & Haryana NCR"}
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-[#16864A] mt-1 shrink-0" />
              <div>
                <div className="text-xs font-bold text-slate-500">
                  {isHi ? "कार्य समय" : "Working Hours"}
                </div>
                <div className="font-semibold text-slate-700 text-xs sm:text-sm">
                  {isHi ? "सोमवार – रविवार, सुबह 7:00 – रात 9:00" : "Monday – Sunday, 7:00 AM – 9:00 PM IST"}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right OTP-Verified Contact Form */}
        <div className="lg:col-span-7">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
            {submitted ? (
              <div className="text-center py-10 space-y-3">
                <CheckCircle2 className="w-12 h-12 text-[#16864A] mx-auto" />
                <h2 className="font-heading text-2xl font-extrabold text-[#102B4E]">
                  {isHi ? "संदेश सफलतापूर्वक भेजा गया!" : "Message Sent Successfully!"}
                </h2>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  {isHi
                    ? `धन्यवाद ${name}। हमारी टीम आपके OTP-सत्यापित नंबर +91 ${phone} पर शीघ्र ही संपर्क करेगी।`
                    : `Thank you, ${name}. Our Delhi NCR team will get back to you on your verified number +91 ${phone} shortly.`}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setMessage("");
                  }}
                  className="mt-2 px-5 py-2.5 rounded-xl bg-[#0B1E40] text-white text-xs font-bold cursor-pointer"
                >
                  {isHi ? "नया संदेश भेजें" : "Send Another Message"}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <h2 className="font-heading text-xl font-extrabold text-[#102B4E]">
                    {isHi ? "हमें संदेश भेजें (OTP सत्यापित)" : "Send Us a Message (OTP Verified)"}
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">
                    {isHi
                      ? "तुरंत कॉल बैक के लिए नीचे अपना विवरण और मोबाइल OTP सत्यापित करें।"
                      : "Verify your mobile via 4-digit OTP for a guaranteed callback from our NCR desk."}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {isHi ? "आपका नाम" : "Your Full Name"}
                    </label>
                    <input
                      required
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={isHi ? "अपना नाम लिखें" : "Enter your name"}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-[#F5F7FA] text-sm outline-none focus:border-[#F58220] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {isHi ? "विषय चुनें" : "Inquiry Topic"}
                    </label>
                    <select
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-[#F5F7FA] text-sm font-semibold outline-none focus:border-[#F58220]"
                    >
                      <option>{isHi ? "वर्कर बुकिंग सहायता" : "Worker Booking Support"}</option>
                      <option>{isHi ? "थोक मटेरियल कोटेशन" : "Bulk Material Quote"}</option>
                      <option>{isHi ? "मशीनरी किराया पूछताछ" : "Machinery Rental Inquiry"}</option>
                      <option>{isHi ? "डीलर / वर्कर रजिस्ट्रेशन" : "Dealer / Worker Registration"}</option>
                      <option>{isHi ? "अन्य सहायता / शिकायत" : "Other Help / Feedback"}</option>
                    </select>
                  </div>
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
                  label={
                    isHi
                      ? "मोबाइल नंबर (अनिवार्य OTP सत्यापन)"
                      : "Mobile Number (Mandatory OTP Verification)"
                  }
                />

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {isHi ? "आपका संदेश / प्रोजेक्ट विवरण" : "Your Message / Requirement"}
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={
                      isHi
                        ? "अपनी साइट की लोकेशन और ज़रूरत के बारे में लिखें..."
                        : "Share your Delhi NCR site location and construction requirement..."
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-[#F5F7FA] text-sm outline-none focus:border-[#F58220] focus:bg-white"
                  />
                </div>

                <button
                  type="submit"
                  disabled={!isOtpVerified}
                  className={`w-full py-3 rounded-xl text-sm font-extrabold shadow-md transition inline-flex items-center justify-center gap-2 ${
                    isOtpVerified
                      ? "bg-[#F58220] hover:bg-[#E07010] text-white cursor-pointer"
                      : "bg-slate-200 text-slate-500 cursor-not-allowed"
                  }`}
                >
                  <Send className="w-4 h-4" />
                  {isOtpVerified
                    ? isHi
                      ? "OTP-सत्यापित संदेश भेजें"
                      : "Submit OTP-Verified Message"
                    : isHi
                    ? "पहले ऊपर मोबाइल OTP वेरिफाई करें"
                    : "Verify Mobile OTP Above to Submit"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
