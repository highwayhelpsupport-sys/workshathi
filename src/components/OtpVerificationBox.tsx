"use client";

import React, { useState, useRef } from "react";
import { ShieldCheck, Smartphone, AlertCircle, CheckCircle2, RefreshCw } from "lucide-react";

interface OtpVerificationBoxProps {
  phone: string;
  onPhoneChange: (cleanPhone: string) => void;
  verified: boolean;
  onVerified: (cleanPhone: string) => void;
  label?: string;
}

/**
 * Mandatory Mobile OTP Verification Component.
 * Rule per project specification:
 * Valid 4-digit OTP is STRICTLY the LAST 4 DIGITS of the customer's 10-digit mobile number.
 */
export function OtpVerificationBox({
  phone,
  onPhoneChange,
  verified,
  onVerified,
  label = "Mobile Number (Mandatory OTP Verification)",
}: OtpVerificationBoxProps) {
  const [otpSent, setOtpSent] = useState(false);
  const [otpDigits, setOtpDigits] = useState<string[]>(["", "", "", ""]);
  const [error, setError] = useState<string | null>(null);
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  const cleanedPhone = phone.replace(/\D/g, "").slice(0, 10);
  const expectedOtp = cleanedPhone.length === 10 ? cleanedPhone.slice(-4) : "";

  const handlePhoneInput = (val: string) => {
    const digitsOnly = val.replace(/\D/g, "").slice(0, 10);
    onPhoneChange(digitsOnly);
    setError(null);
    if (otpSent) {
      setOtpSent(false);
      setOtpDigits(["", "", "", ""]);
    }
  };

  const handleSendOtp = () => {
    if (cleanedPhone.length !== 10 || !/^[6-9]\d{9}$/.test(cleanedPhone)) {
      setError("Please enter a valid 10-digit Indian mobile number (starting with 6-9).");
      return;
    }
    setError(null);
    setOtpSent(true);
    setOtpDigits(["", "", "", ""]);
    setTimeout(() => inputRefs.current[0]?.focus(), 60);
  };

  const handleDigitChange = (index: number, raw: string) => {
    const digit = raw.replace(/\D/g, "").slice(-1);
    const next = [...otpDigits];
    next[index] = digit;
    setOtpDigits(next);
    setError(null);

    if (digit && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }

    const combined = next.join("");
    if (combined.length === 4) {
      if (combined === expectedOtp) {
        onVerified(cleanedPhone);
      } else {
        setError(
          `Invalid OTP. Please enter the last 4 digits of your mobile number (${cleanedPhone.slice(0, 2)}XXXX${expectedOtp}).`
        );
      }
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otpDigits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleManualVerify = () => {
    const combined = otpDigits.join("");
    if (combined.length !== 4) {
      setError("Please enter all 4 OTP digits.");
      return;
    }
    if (combined === expectedOtp) {
      setError(null);
      onVerified(cleanedPhone);
    } else {
      setError("Incorrect OTP! OTP must match the last 4 digits of your mobile number.");
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-3.5 sm:p-4 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <label className="text-xs font-bold text-[#102B4E] flex items-center gap-1.5">
          <Smartphone className="w-3.5 h-3.5 text-[#F58220]" />
          <span>{label}</span>
        </label>
        {verified && (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-[#16864A] text-[11px] font-bold">
            <CheckCircle2 className="w-3 h-3" />
            Verified
          </span>
        )}
      </div>

      {/* Phone Row */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-500">
            +91
          </span>
          <input
            type="tel"
            inputMode="numeric"
            disabled={verified}
            value={cleanedPhone}
            onChange={(e) => handlePhoneInput(e.target.value)}
            placeholder="98110XXXXX"
            className={`w-full pl-11 pr-3 py-2.5 rounded-xl border text-sm font-semibold outline-none transition ${
              verified
                ? "bg-emerald-50/70 border-emerald-300 text-[#16864A]"
                : "bg-white border-slate-200 text-[#172B45] focus:border-[#F58220]"
            }`}
          />
        </div>
        {!verified && (
          <button
            type="button"
            onClick={handleSendOtp}
            className="px-3.5 py-2.5 rounded-xl bg-[#102B4E] hover:bg-[#174A78] text-white text-xs font-bold whitespace-nowrap transition cursor-pointer shrink-0"
          >
            {otpSent ? "Resend OTP" : "Send OTP"}
          </button>
        )}
      </div>

      {/* 4-Digit OTP Entry Panel */}
      {otpSent && !verified && (
        <div className="pt-2 border-t border-slate-200/80 space-y-2.5 animate-fade-in-up">
          <div className="flex flex-wrap items-center justify-between gap-1 text-[11px]">
            <span className="font-semibold text-[#174A78]">
              Enter 4-Digit OTP sent to +91 {cleanedPhone}
            </span>
            <span className="px-2 py-0.5 rounded-md bg-amber-50 border border-amber-200 text-amber-900 font-bold">
              OTP: Last 4 digits ({expectedOtp})
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2">
              {otpDigits.map((digit, idx) => (
                <input
                  key={idx}
                  ref={(el) => {
                    inputRefs.current[idx] = el;
                  }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  aria-label={`OTP digit ${idx + 1}`}
                  value={digit}
                  onChange={(e) => handleDigitChange(idx, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(idx, e)}
                  className="w-11 h-11 text-center text-base font-extrabold rounded-xl border-2 border-slate-200 bg-white text-[#102B4E] outline-none focus:border-[#F58220] transition"
                />
              ))}
            </div>
            <button
              type="button"
              onClick={handleManualVerify}
              className="flex-1 py-2.5 px-3 rounded-xl bg-[#16864A] hover:bg-emerald-700 text-white text-xs font-bold transition cursor-pointer"
            >
              Verify OTP
            </button>
          </div>
        </div>
      )}

      {/* Verified Confirmation */}
      {verified && (
        <div className="flex items-center justify-between text-xs text-[#16864A] font-semibold">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4" />
            Mobile +91 {cleanedPhone} verified via 4-digit OTP
          </span>
          <button
            type="button"
            onClick={() => {
              onPhoneChange("");
              setOtpSent(false);
              setOtpDigits(["", "", "", ""]);
            }}
            className="inline-flex items-center gap-1 text-[11px] text-slate-500 hover:text-[#102B4E] cursor-pointer"
          >
            <RefreshCw className="w-3 h-3" />
            Change
          </button>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="flex items-start gap-1.5 text-xs font-semibold text-rose-600 bg-rose-50 border border-rose-200 rounded-xl p-2.5">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}
