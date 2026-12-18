"use client";

import React, { useState, useEffect } from "react";
import {
  X,
  CheckCircle2,
  ShieldCheck,
  PhoneCall,
  MapPin,
  Package,
  Lock,
  CreditCard,
  Smartphone,
  Landmark,
  Copy,
} from "lucide-react";
import { useMarketplace } from "@/context/MarketplaceContext";
import { OtpVerificationBox } from "./OtpVerificationBox";
import { OFFICIAL_PHONE_RAW } from "./FloatingWhatsApp";

export function GlobalModals() {
  const {
    lang,
    authModal,
    closeAuthModal,
    bookingWorker,
    closeBookingModal,
    quotePayload,
    closeQuoteModal,
    paymentModalOpen,
    closePaymentModal,
    location,
    verifiedPhone,
    setVerifiedPhone,
    toastMessage,
    showToast,
  } = useMarketplace();
  const isHi = lang === "hi";

  const [phone, setPhone] = useState("");
  const [isOtpVerified, setIsOtpVerified] = useState(false);
  const [name, setName] = useState("");
  const [notes, setNotes] = useState("");
  const [role, setRole] = useState("customer");
  const [payAmount, setPayAmount] = useState("1000");
  const [payMethod, setPayMethod] = useState<"upi" | "card" | "bank">("upi");
  const [payPurpose, setPayPurpose] = useState("Worker Booking Advance");

  // Sync if user already verified their mobile in this session
  useEffect(() => {
    if (authModal || bookingWorker || quotePayload || paymentModalOpen) {
      if (verifiedPhone) {
        setPhone(verifiedPhone);
        setIsOtpVerified(true);
      } else {
        setPhone("");
        setIsOtpVerified(false);
      }
      setNotes("");
    }
  }, [authModal, bookingWorker, quotePayload, paymentModalOpen, verifiedPhone]);

  const handleOtpSuccess = (cleanPhone: string) => {
    setIsOtpVerified(true);
    setVerifiedPhone(cleanPhone);
  };

  const handlePhoneChange = (val: string) => {
    setPhone(val);
    if (val !== verifiedPhone) {
      setIsOtpVerified(false);
    }
  };

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isOtpVerified) return;
    showToast(
      authModal === "login"
        ? `OTP Verified! Logged in with +91 ${phone}.`
        : `OTP Verified! ${role.toUpperCase()} account activated for ${name || phone}.`
    );
    closeAuthModal();
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingWorker || !isOtpVerified) return;
    showToast(
      `OTP-Verified Booking Confirmed! ${bookingWorker.name} will call +91 ${phone} within 10 mins.`
    );
    closeBookingModal();
  };

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isOtpVerified) return;
    showToast(
      `OTP-Verified Quote Sent! Top NCR dealers near ${location} will share GST quotes on +91 ${phone}.`
    );
    closeQuoteModal();
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isOtpVerified) return;
    showToast(
      isHi
        ? `₹${payAmount} का OTP-सत्यापित भुगतान अनुरोध दर्ज हो गया है! रसीद +91 ${phone} पर भेजी जाएगी।`
        : `OTP-Verified Payment Request of ₹${payAmount} (${payMethod.toUpperCase()}) recorded! Receipt will be sent to +91 ${phone}.`
    );
    closePaymentModal();
  };

  return (
    <>
      {/* AUTH MODAL (MANDATORY OTP) */}
      {authModal && (
        <div
          className="fixed inset-0 z-50 bg-[#102B4E]/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={closeAuthModal}
        >
          <div
            className="bg-white rounded-3xl max-w-md w-full shadow-2xl overflow-hidden animate-fade-in-up max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-gradient-to-r from-[#102B4E] to-[#174A78] text-white px-6 py-5 flex items-center justify-between">
              <div>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#FFC928]">
                  <Lock className="w-3 h-3" />
                  100% OTP-Protected Access
                </span>
                <h3 className="font-heading font-bold text-lg mt-0.5">
                  {authModal === "login"
                    ? "Login to WorkerSathi.com"
                    : "Create Verified Account"}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeAuthModal}
                aria-label="Close modal"
                className="p-1.5 rounded-xl text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAuthSubmit} className="p-5 sm:p-6 space-y-4">
              {authModal === "register" && (
                <>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Registering As
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: "customer", label: "Customer" },
                        { id: "worker", label: "Worker" },
                        { id: "dealer", label: "Dealer" },
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setRole(opt.id)}
                          className={`py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                            role === opt.id
                              ? "bg-[#102B4E] text-white border-[#102B4E]"
                              : "bg-[#F5F7FA] text-slate-700 border-slate-200"
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Full Name
                    </label>
                    <input
                      required
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your full name"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-[#F5F7FA] text-sm outline-none focus:border-[#F58220] focus:bg-white"
                    />
                  </div>
                </>
              )}

              <OtpVerificationBox
                phone={phone}
                onPhoneChange={handlePhoneChange}
                verified={isOtpVerified}
                onVerified={handleOtpSuccess}
              />

              <button
                type="submit"
                disabled={!isOtpVerified}
                className={`w-full py-3 rounded-xl text-sm font-bold shadow-md transition ${
                  isOtpVerified
                    ? "bg-[#F58220] hover:bg-[#E07010] text-white cursor-pointer"
                    : "bg-slate-200 text-slate-500 cursor-not-allowed"
                }`}
              >
                {isOtpVerified
                  ? authModal === "login"
                    ? "Complete Verified Login"
                    : "Activate Verified Account"
                  : "Verify Mobile OTP Above to Continue"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* WORKER BOOKING MODAL (MANDATORY OTP) */}
      {bookingWorker && (
        <div
          className="fixed inset-0 z-50 bg-[#102B4E]/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={closeBookingModal}
        >
          <div
            className="bg-white rounded-3xl max-w-md w-full shadow-2xl overflow-hidden animate-fade-in-up max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-gradient-to-r from-[#102B4E] to-[#174A78] text-white px-6 py-5 flex items-center justify-between">
              <div>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#FFC928]">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  OTP-Verified Direct Worker Booking
                </span>
                <h3 className="font-heading font-bold text-lg mt-0.5">
                  Book {bookingWorker.name}
                </h3>
                <p className="text-xs text-slate-300">
                  {bookingWorker.categoryName} • {bookingWorker.cityName} •{" "}
                  {bookingWorker.dailyRate}
                </p>
              </div>
              <button
                type="button"
                onClick={closeBookingModal}
                aria-label="Close modal"
                className="p-1.5 rounded-xl text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleBookingSubmit} className="p-5 sm:p-6 space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Your Name
                </label>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-[#F5F7FA] text-sm outline-none focus:border-[#F58220] focus:bg-white"
                />
              </div>

              <OtpVerificationBox
                phone={phone}
                onPhoneChange={handlePhoneChange}
                verified={isOtpVerified}
                onVerified={handleOtpSuccess}
                label="Verify Customer Mobile (OTP Required)"
              />

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  NCR Construction Site Location
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-[#F58220] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    defaultValue={location}
                    className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-slate-200 bg-[#F5F7FA] text-sm outline-none focus:border-[#F58220] focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Work Details (Optional)
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g., Need 1 Mistri + 2 Helpers for 4 days starting tomorrow..."
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-[#F5F7FA] text-sm outline-none focus:border-[#F58220] focus:bg-white"
                />
              </div>

              <button
                type="submit"
                disabled={!isOtpVerified}
                className={`w-full py-3 rounded-xl text-sm font-bold shadow-md transition inline-flex items-center justify-center gap-2 ${
                  isOtpVerified
                    ? "bg-[#F58220] hover:bg-[#E07010] text-white cursor-pointer"
                    : "bg-slate-200 text-slate-500 cursor-not-allowed"
                }`}
              >
                <PhoneCall className="w-4 h-4" />
                {isOtpVerified
                  ? "Confirm OTP-Verified Booking"
                  : "Verify Mobile OTP First to Book"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* MATERIAL / SERVICE QUOTE MODAL (MANDATORY OTP) */}
      {quotePayload && (
        <div
          className="fixed inset-0 z-50 bg-[#102B4E]/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={closeQuoteModal}
        >
          <div
            className="bg-white rounded-3xl max-w-md w-full shadow-2xl overflow-hidden animate-fade-in-up max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-gradient-to-r from-[#102B4E] to-[#174A78] text-white px-6 py-5 flex items-center justify-between">
              <div>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#FFC928]">
                  <Package className="w-3.5 h-3.5" />
                  OTP-Verified Delhi NCR Multi-Dealer Quotes
                </span>
                <h3 className="font-heading font-bold text-lg mt-0.5">
                  Request Best Quotes
                </h3>
                <p className="text-xs text-slate-300 truncate max-w-[290px]">
                  {quotePayload.subject} • {location}
                </p>
              </div>
              <button
                type="button"
                onClick={closeQuoteModal}
                aria-label="Close modal"
                className="p-1.5 rounded-xl text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleQuoteSubmit} className="p-5 sm:p-6 space-y-3.5">
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-medium text-[#16864A]">
                Compare live GST-billed quotes from 3–5 verified Delhi NCR
                dealers within 15 minutes.
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Your Name
                </label>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-[#F5F7FA] text-sm outline-none focus:border-[#F58220] focus:bg-white"
                />
              </div>

              <OtpVerificationBox
                phone={phone}
                onPhoneChange={handlePhoneChange}
                verified={isOtpVerified}
                onVerified={handleOtpSuccess}
                label="Verify Mobile via OTP (Required for Quote)"
              />

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Quantity / Project Requirement
                </label>
                <input
                  type="text"
                  defaultValue={quotePayload.quantity || ""}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g., 250 Bags UltraTech / 2000 sq.ft plot"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-[#F5F7FA] text-sm outline-none focus:border-[#F58220] focus:bg-white"
                />
              </div>

              <button
                type="submit"
                disabled={!isOtpVerified}
                className={`w-full py-3 rounded-xl text-sm font-bold shadow-md transition ${
                  isOtpVerified
                    ? "bg-[#F58220] hover:bg-[#E07010] text-white cursor-pointer"
                    : "bg-slate-200 text-slate-500 cursor-not-allowed"
                }`}
              >
                {isOtpVerified
                  ? "Send OTP-Verified Quote Request"
                  : "Verify Mobile OTP Above to Get Quotes"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* SECURE PAYMENT MODAL (MANDATORY OTP — ENGLISH + HINDI) */}
      {paymentModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#102B4E]/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={closePaymentModal}
        >
          <div
            className="bg-white rounded-3xl max-w-md w-full shadow-2xl overflow-hidden animate-fade-in-up max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-gradient-to-r from-[#0B1E40] to-[#174A78] text-white px-6 py-5 flex items-center justify-between">
              <div>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#FFC928]">
                  <CreditCard className="w-3.5 h-3.5" />
                  {isHi ? "100% सुरक्षित OTP भुगतान" : "100% Secure OTP Payment"}
                </span>
                <h3 className="font-heading font-bold text-lg mt-0.5">
                  {isHi ? "WorkerSathi ऑनलाइन भुगतान" : "WorkerSathi Online Payment"}
                </h3>
                <p className="text-xs text-slate-300">
                  {isHi
                    ? "UPI (GPay, PhonePe, Paytm), कार्ड या बैंक ट्रांसफर"
                    : "Pay via UPI (GPay, PhonePe, Paytm), Cards or NetBanking"}
                </p>
              </div>
              <button
                type="button"
                onClick={closePaymentModal}
                aria-label="Close payment modal"
                className="p-1.5 rounded-xl text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handlePaymentSubmit} className="p-5 sm:p-6 space-y-4">
              {/* Method Selector */}
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: "upi", label: isHi ? "UPI / QR" : "UPI / QR", Icon: Smartphone },
                    { id: "card", label: isHi ? "कार्ड" : "Cards", Icon: CreditCard },
                    { id: "bank", label: isHi ? "बैंक" : "Bank / NEFT", Icon: Landmark },
                  ] as const
                ).map(({ id, label, Icon }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setPayMethod(id)}
                    className={`py-2.5 px-2 rounded-xl border text-xs font-bold flex flex-col items-center gap-1 transition cursor-pointer ${
                      payMethod === id
                        ? "bg-[#0B1E40] text-[#FFC928] border-[#0B1E40]"
                        : "bg-[#F5F7FA] text-slate-700 border-slate-200 hover:border-[#F58220]"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{label}</span>
                  </button>
                ))}
              </div>

              {/* Official UPI / Mobile Box */}
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between gap-2 text-xs">
                <div>
                  <div className="font-bold text-[#16864A]">
                    {isHi ? "ऑफिशियल UPI / फोनपे / गूगल पे नंबर:" : "Official UPI / PhonePe / GPay Number:"}
                  </div>
                  <div className="font-extrabold text-[#102B4E] text-sm mt-0.5">
                    {OFFICIAL_PHONE_RAW} • workersathi@upi
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (typeof navigator !== "undefined" && navigator.clipboard) {
                      navigator.clipboard.writeText(OFFICIAL_PHONE_RAW).catch(() => {});
                    }
                    showToast(
                      isHi
                        ? `पेमेंट नंबर ${OFFICIAL_PHONE_RAW} कॉपी हो गया!`
                        : `Payment number ${OFFICIAL_PHONE_RAW} copied!`
                    );
                  }}
                  className="px-2.5 py-1.5 rounded-lg bg-white border border-emerald-300 text-[#16864A] font-bold inline-flex items-center gap-1 cursor-pointer shrink-0"
                >
                  <Copy className="w-3.5 h-3.5" />
                  {isHi ? "कॉपी" : "Copy"}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {isHi ? "भुगतान का उद्देश्य" : "Payment Purpose"}
                  </label>
                  <select
                    value={payPurpose}
                    onChange={(e) => setPayPurpose(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-[#F5F7FA] text-xs font-semibold outline-none focus:border-[#F58220]"
                  >
                    <option value="Worker Booking Advance">
                      {isHi ? "वर्कर बुकिंग एडवांस" : "Worker Booking Advance"}
                    </option>
                    <option value="Building Material Order">
                      {isHi ? "बिल्डिंग मटेरियल ऑर्डर" : "Building Material Order"}
                    </option>
                    <option value="Machinery Rental">
                      {isHi ? "मशीनरी किराया भुगतान" : "Machinery Rental"}
                    </option>
                    <option value="Turnkey Milestone">
                      {isHi ? "टर्नकी प्रोजेक्ट किस्त" : "Turnkey Milestone"}
                    </option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {isHi ? "राशि (₹ INR)" : "Amount (₹ INR)"}
                  </label>
                  <input
                    required
                    type="number"
                    min={100}
                    value={payAmount}
                    onChange={(e) => setPayAmount(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-[#F5F7FA] text-sm font-bold outline-none focus:border-[#F58220] focus:bg-white"
                  />
                </div>
              </div>

              <OtpVerificationBox
                phone={phone}
                onPhoneChange={handlePhoneChange}
                verified={isOtpVerified}
                onVerified={handleOtpSuccess}
                label={
                  isHi
                    ? "भुगतान हेतु मोबाइल OTP सत्यापन"
                    : "Verify Mobile via OTP to Proceed"
                }
              />

              <button
                type="submit"
                disabled={!isOtpVerified}
                className={`w-full py-3 rounded-xl text-sm font-extrabold shadow-md transition inline-flex items-center justify-center gap-2 ${
                  isOtpVerified
                    ? "bg-[#16864A] hover:bg-emerald-700 text-white cursor-pointer"
                    : "bg-slate-200 text-slate-500 cursor-not-allowed"
                }`}
              >
                <CreditCard className="w-4 h-4" />
                {isOtpVerified
                  ? isHi
                    ? `₹${payAmount} सुरक्षित भुगतान आगे बढ़ाएं`
                    : `Proceed to Pay ₹${payAmount}`
                  : isHi
                  ? "पहले ऊपर मोबाइल OTP वेरिफाई करें"
                  : "Verify Mobile OTP Above to Pay"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* TOAST BANNER */}
      {toastMessage && (
        <div className="fixed bottom-20 md:bottom-6 right-4 left-4 md:left-auto z-50 flex items-center gap-2.5 px-4 py-3.5 rounded-2xl bg-[#16864A] text-white text-xs sm:text-sm font-semibold shadow-2xl max-w-md animate-fade-in-up border border-emerald-400/30">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </>
  );
}
