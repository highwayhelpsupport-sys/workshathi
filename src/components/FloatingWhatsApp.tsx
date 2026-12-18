"use client";

import React from "react";
import { PhoneCall } from "lucide-react";
import { useMarketplace } from "@/context/MarketplaceContext";

export const OFFICIAL_PHONE_RAW = "8506802741";
export const OFFICIAL_PHONE_DISPLAY = "+91 85068-02741";
export const OFFICIAL_WHATSAPP_BASE = "https://wa.me/918506802741";

/**
 * Clean, Non-Overlapping Fixed Side Action Stack (Call + WhatsApp)
 * Compact circular buttons on bottom-right edge so they never block
 * left-side cards or text on either Mobile or Laptop screens while scrolling.
 */
export function FloatingWhatsApp() {
  const { lang } = useMarketplace();
  const isHi = lang === "hi";

  const presetText = isHi
    ? "नमस्ते WorkerSathi.com, मुझे दिल्ली एनसीआर में कंस्ट्रक्शन वर्कर / मटेरियल / सेवा की जानकारी चाहिए।"
    : "Hello WorkerSathi.com, I need assistance with construction workers, materials, or services in Delhi NCR.";

  const whatsappUrl = `${OFFICIAL_WHATSAPP_BASE}?text=${encodeURIComponent(presetText)}`;

  return (
    <div className="fixed bottom-20 md:bottom-6 right-3.5 md:right-5 z-40 flex flex-col items-end gap-2.5">
      {/* FIXED CALL BUTTON */}
      <a
        href={`tel:+91${OFFICIAL_PHONE_RAW}`}
        aria-label={isHi ? "कॉल करें: 8506802741" : "Call Now: 8506802741"}
        title={isHi ? `कॉल करें: ${OFFICIAL_PHONE_DISPLAY}` : `Call: ${OFFICIAL_PHONE_DISPLAY}`}
        className="group relative flex items-center justify-center w-12 h-12 rounded-full bg-[#F58220] hover:bg-[#E07010] text-white shadow-[0_6px_20px_rgba(245,130,32,0.45)] transition-transform duration-200 hover:scale-110 border-2 border-white"
      >
        <span className="hidden md:block pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute right-14 px-3 py-1.5 rounded-xl bg-[#0B1E40] text-white text-xs font-bold whitespace-nowrap shadow-lg">
          {isHi ? `कॉल करें: ${OFFICIAL_PHONE_DISPLAY}` : `Call: ${OFFICIAL_PHONE_DISPLAY}`}
        </span>
        <PhoneCall className="w-5 h-5 stroke-[2.3]" />
      </a>

      {/* FIXED WHATSAPP BUTTON */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={isHi ? "व्हाट्सऐप चैट: 8506802741" : "WhatsApp Chat: 8506802741"}
        title={isHi ? `व्हाट्सऐप: ${OFFICIAL_PHONE_DISPLAY}` : `WhatsApp: ${OFFICIAL_PHONE_DISPLAY}`}
        className="group relative flex items-center justify-center w-12 h-12 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white shadow-[0_6px_20px_rgba(37,211,102,0.45)] transition-transform duration-200 hover:scale-110 border-2 border-white"
      >
        <span className="hidden md:block pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute right-14 px-3 py-1.5 rounded-xl bg-[#0B1E40] text-white text-xs font-bold whitespace-nowrap shadow-lg">
          {isHi ? `व्हाट्सऐप: ${OFFICIAL_PHONE_DISPLAY}` : `WhatsApp: ${OFFICIAL_PHONE_DISPLAY}`}
        </span>
        <svg className="w-6 h-6 fill-current" viewBox="0 0 32 32" aria-hidden="true">
          <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16.004c0 2.352.615 4.648 1.784 6.671L2.667 29.333l6.83-1.792a13.28 13.28 0 0 0 6.507 1.696h.005c7.363 0 13.324-5.973 13.324-13.337 0-3.563-1.387-6.912-3.904-9.429a13.255 13.255 0 0 0-9.425-3.804zm7.768 18.88c-.325.912-1.893 1.744-2.613 1.856-.672.101-1.52.144-2.453-.155-.565-.181-1.296-.421-2.224-.821-3.915-1.691-6.469-5.637-6.667-5.899-.192-.261-1.595-2.123-1.595-4.048 0-1.925 1.008-2.875 1.365-3.264.357-.389.784-.485 1.045-.485.261 0 .523.005.752.016.24.011.565-.091.885.677.325.784 1.109 2.709 1.205 2.907.096.197.16.427.032.688-.128.261-.192.427-.389.656-.197.229-.411.512-.587.688-.197.197-.4.411-.171.805.229.395 1.019 1.68 2.187 2.72 1.504 1.339 2.773 1.755 3.168 1.952.395.197.624.165.853-.096.229-.261.981-1.147 1.243-1.541.261-.395.523-.325.88-.197.357.128 2.277 1.072 2.667 1.269.389.197.651.293.747.459.096.165.096.955-.229 1.867z" />
        </svg>
      </a>
    </div>
  );
}
