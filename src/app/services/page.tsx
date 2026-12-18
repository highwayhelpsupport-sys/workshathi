"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  ShieldCheck,
  Wrench,
  HardHat,
  Package,
  Truck,
  ArrowRight,
  Building2,
} from "lucide-react";
import {
  CONSTRUCTION_SERVICES,
  WORKER_CATEGORIES,
  MATERIALS,
  MACHINERY_RENTALS,
} from "@/data/marketplace";
import { CategoryCard } from "@/components/CategoryCard";
import { EditableSeoSection } from "@/components/EditableSeoSection";
import { LangLink } from "@/components/LangLink";
import { useMarketplace } from "@/context/MarketplaceContext";

type ServiceSectionFilter =
  | "all"
  | "contracting"
  | "workers"
  | "materials"
  | "rentals";

export default function ServicesPage() {
  const { lang, location, openQuoteModal } = useMarketplace();
  const [filter, setFilter] = useState<ServiceSectionFilter>("all");
  const isHi = lang === "hi";

  const tabs: { id: ServiceSectionFilter; label: string }[] = [
    { id: "all", label: isHi ? "सभी सेवाएं (संपूर्ण सूची)" : "All Services (Complete List)" },
    { id: "contracting", label: isHi ? "टर्नकी व कॉन्ट्रैक्टिंग (4)" : "Turnkey & Contracting (4)" },
    { id: "workers", label: isHi ? "कुशल वर्कर श्रेणियाँ (14)" : "Skilled Workforce Trades (14)" },
    { id: "materials", label: isHi ? "बिल्डिंग मटेरियल सप्लाई (6)" : "Building Material Supply (6)" },
    { id: "rentals", label: isHi ? "मशीनरी व शटरिंग किराया (6)" : "Machinery & Equipment Rentals (6)" },
  ];

  return (
    <div>
      <section className="bg-gradient-to-r from-[#0B1E40] to-[#174A78] text-white py-11">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFC928] text-[#0B1E40] text-xs font-extrabold mb-3">
            <Wrench className="w-3.5 h-3.5" />
            {isHi ? "संपूर्ण दिल्ली एनसीआर कंस्ट्रक्शन सेवाएं" : "Complete Delhi NCR Construction Services Directory"}
          </span>
          <h1 className="font-heading text-2xl sm:text-4xl font-extrabold max-w-4xl">
            {isHi
              ? "सभी निर्माण सेवाएं, कुशल वर्कर, बिल्डिंग मटेरियल और मशीनरी एक ही जगह"
              : "All Construction Services, Skilled Workers, Materials & Machinery in One Place"}
          </h1>
          <p className="mt-2.5 text-xs sm:text-base text-slate-200 max-w-3xl">
            {isHi
              ? `दिल्ली, गुरुग्राम, नोएडा, ग्रेटर नोएडा, गाज़ियाबाद, फरीदाबाद और हरियाणा एनसीआर में ${location} के पास 100% OTP-सत्यापित निर्माण सेवाएं देखें।`
              : `Explore every OTP-verified service offered by WorkerSathi.com across Delhi, Gurugram, Noida, Greater Noida, Ghaziabad, Faridabad & Haryana NCR near ${location}.`}
          </p>
        </div>
      </section>

      <div className="sticky top-16 z-30 bg-white border-b border-slate-200 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2 overflow-x-auto no-scrollbar">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                filter === tab.id
                  ? "bg-[#F58220] text-white shadow-xs"
                  : "bg-[#F5F7FA] text-slate-700 hover:bg-slate-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-14">
        {(filter === "all" || filter === "contracting") && (
          <section>
            <div className="mb-6">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#F58220]">
                <Wrench className="w-3.5 h-3.5" />
                {isHi ? "संपूर्ण निर्माण समाधान" : "End-to-End Execution"}
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#102B4E] mt-1">
                {isHi
                  ? "टर्नकी मकान निर्माण, रेनोवेशन व इंजीनियरिंग सेवाएं"
                  : "Turnkey Construction, Renovation & Engineering Services"}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {CONSTRUCTION_SERVICES.map((srv) => (
                <article
                  key={srv.id}
                  className="bg-white rounded-3xl border border-slate-200 p-6 shadow-2xs hover:shadow-lg hover:border-[#F58220] transition flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-3 py-1 rounded-full bg-blue-50 text-[#174A78] text-xs font-bold">
                        {srv.badge}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-[#16864A]">
                        <ShieldCheck className="w-4 h-4" />
                        {srv.providersCount} {isHi ? "सत्यापित प्रोवाइडर" : "Verified NCR Providers"}
                      </span>
                    </div>

                    <h3 className="font-heading text-xl font-extrabold text-[#102B4E] mt-3.5">
                      {srv.name}
                    </h3>
                    <p className="text-xs font-bold text-[#F58220] mt-0.5">
                      {srv.tagline}
                    </p>
                    <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                      {srv.description}
                    </p>

                    <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {srv.deliverables.map((d) => (
                        <li
                          key={d}
                          className="flex items-center gap-2 text-xs font-semibold text-slate-700"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#16864A] shrink-0" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="text-[11px] font-semibold text-slate-500">
                        {isHi ? "अनुमानित शुल्क" : "Pricing"}
                      </div>
                      <div className="font-heading text-lg font-extrabold text-[#102B4E]">
                        {srv.startingPrice}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => openQuoteModal({ subject: srv.name })}
                      className="px-5 py-3 rounded-xl bg-[#F58220] hover:bg-[#E07010] text-white text-xs sm:text-sm font-bold shadow-sm transition cursor-pointer"
                    >
                      {isHi ? "OTP वेरिफाई व फ्री विज़िट बुक करें" : "Verify OTP & Book Free Visit"}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {(filter === "all" || filter === "workers") && (
          <section>
            <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#F58220]">
                  <HardHat className="w-3.5 h-3.5" />
                  {isHi ? "5 किमी लोकल खोज" : "5 km Local Discovery"}
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#102B4E] mt-1">
                  {isHi ? "सभी 14 कुशल निर्माण वर्कर श्रेणियाँ" : "All 14 Skilled Construction Workforce Services"}
                </h2>
              </div>
              <LangLink
                href="/workers"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#174A78] hover:text-[#F58220]"
              >
                {isHi ? "सभी वर्कर की सूची देखें" : "Open Full Workers Directory"}{" "}
                <ArrowRight className="w-4 h-4" />
              </LangLink>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
              {WORKER_CATEGORIES.map((category) => (
                <CategoryCard key={category.slug} category={category} />
              ))}
            </div>
          </section>
        )}

        {(filter === "all" || filter === "materials") && (
          <section>
            <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#F58220]">
                  <Package className="w-3.5 h-3.5" />
                  {isHi ? "GST सत्यापित डीलर" : "GST Verified Dealers"}
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#102B4E] mt-1">
                  {isHi ? "थोक बिल्डिंग मटेरियल सप्लाई सेवाएं" : "Bulk Building Material Supply Services"}
                </h2>
              </div>
              <LangLink
                href="/materials"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#174A78] hover:text-[#F58220]"
              >
                {isHi ? "सभी मटेरियल डीलर देखें" : "Compare All Material Dealers"}{" "}
                <ArrowRight className="w-4 h-4" />
              </LangLink>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {MATERIALS.map((mat) => (
                <div
                  key={mat.id}
                  className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs hover:border-[#F58220] transition flex flex-col justify-between"
                >
                  <div>
                    <div className="text-xs font-bold text-[#16864A] inline-flex items-center gap-1">
                      <Building2 className="w-3.5 h-3.5" />
                      {mat.category} • {mat.deliveryTime}
                    </div>
                    <h3 className="font-heading font-bold text-base text-[#102B4E] mt-2">
                      {mat.name}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                      {isHi ? "ब्रांड्स" : "Brands"}: {mat.brands.join(", ")}
                    </p>
                    <div className="mt-3 text-base font-extrabold text-[#F58220]">
                      {mat.priceRange}{" "}
                      <span className="text-xs font-medium text-slate-500">
                        {mat.unit}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      openQuoteModal({
                        subject: mat.name,
                        category: mat.category,
                      })
                    }
                    className="mt-4 w-full py-2.5 rounded-xl bg-[#0B1E40] hover:bg-[#174A78] text-white text-xs font-bold transition cursor-pointer"
                  >
                    {isHi ? "OTP-वेरिफाइड डीलर कोटेशन पाएं" : "Get OTP-Verified Dealer Quote"}
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {(filter === "all" || filter === "rentals") && (
          <section>
            <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#F58220]">
                  <Truck className="w-3.5 h-3.5" />
                  {isHi ? "घंटे व दैनिक किराया" : "Hourly & Daily Site Dispatch"}
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#102B4E] mt-1">
                  {isHi ? "कंस्ट्रक्शन मशीनरी व शटरिंग रेंटल सेवाएं" : "Construction Machinery & Shuttering Rental Services"}
                </h2>
              </div>
              <LangLink
                href="/rentals"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#174A78] hover:text-[#F58220]"
              >
                {isHi ? "सभी मशीनरी किराए पर देखें" : "All Machinery Rentals"}{" "}
                <ArrowRight className="w-4 h-4" />
              </LangLink>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {MACHINERY_RENTALS.map((eq) => (
                <div
                  key={eq.id}
                  className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs hover:border-[#F58220] transition flex flex-col justify-between"
                >
                  <div>
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-900 text-[11px] font-bold">
                      {eq.category} • {eq.availability}
                    </span>
                    <h3 className="font-heading font-bold text-base text-[#102B4E] mt-2.5">
                      {eq.name}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                      {eq.description}
                    </p>
                    <div className="mt-3 text-base font-extrabold text-[#F58220]">
                      {eq.rate}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => openQuoteModal({ subject: eq.name })}
                    className="mt-4 w-full py-2.5 rounded-xl bg-[#F58220] hover:bg-[#E07010] text-white text-xs font-bold transition cursor-pointer"
                  >
                    {isHi ? "OTP वेरिफाई व किराए पर बुक करें" : "Verify OTP & Rent Now"}
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      <EditableSeoSection />
    </div>
  );
}
