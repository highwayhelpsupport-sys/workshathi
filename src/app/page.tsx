"use client";

import React from "react";
import {
  ArrowRight,
  MapPin,
  ShieldCheck,
  Star,
  Truck,
  Building2,
  Radar,
  TrendingUp,
  TrendingDown,
  Minus,
  Wrench,
} from "lucide-react";
import { HeroSection } from "@/components/HeroSection";
import { CategoryCard } from "@/components/CategoryCard";
import { WorkerCard } from "@/components/WorkerCard";
import { CostCalculator } from "@/components/CostCalculator";
import { EditableSeoSection } from "@/components/EditableSeoSection";
import { LangLink } from "@/components/LangLink";
import {
  WORKER_CATEGORIES,
  WORKERS,
  MATERIALS,
  CONSTRUCTION_SERVICES,
  MACHINERY_RENTALS,
} from "@/data/marketplace";
import { NCR_CITIES, NCR_LIVE_MANDI_RATES } from "@/data/ncrData";
import { useMarketplace } from "@/context/MarketplaceContext";

const SERVICE_HI_MAP: Record<string, { name: string; desc: string; price: string }> = {
  "turnkey-construction": {
    name: "टर्नकी मकान व बिल्डर फ्लोर निर्माण",
    desc: "मटेरियल, लेबर और इंजीनियर सुपरविज़न के साथ संपूर्ण निर्माण।",
    price: "₹1,650 / sq.ft से शुरू",
  },
  "home-renovation": {
    name: "होम, फ्लैट व किचन रेनोवेशन",
    desc: "बाथरूम, मॉड्यूलर किचन, फ्लोरिंग और फ्लोर रेनोवेशन।",
    price: "फ्री साइट निरीक्षण",
  },
  "jcb-3dx": {
    name: "JCB 3DX मशीन (ऑपरेटर सहित)",
    desc: "प्लॉट खुदाई, नींव ट्रेंचिंग और मलबा लोडिंग के लिए उपलब्ध।",
    price: "₹1,150 / घंटा",
  },
  "concrete-mixer-vibrator": {
    name: "कंक्रीट मिक्सर व वाइब्रेटर किराए पर",
    desc: "10/7 हॉपर मिक्सर और नीडल वाइब्रेटर सेम-डे डिलीवरी।",
    price: "₹1,800 / दिन",
  },
};

const MATERIAL_HI_MAP: Record<string, string> = {
  "cement-opc-ppc": "OPC / PPC सीमेंट (50 किग्रा बैग)",
  "tmt-steel-bars": "टीएमटी सरिया (Fe 550D — 8mm से 25mm)",
  "river-sand-aggregates": "बदरपुर रेत व 10mm/20mm रोड़ी",
};

export default function HomePage() {
  const { t, lang, location, openQuoteModal } = useMarketplace();

  const isHi = lang === "hi";
  const featuredWorkers = WORKERS.filter((w) => w.distanceKm <= 5).slice(0, 3);

  return (
    <div>
      {/* 1. FOCUSED HERO SEARCH (FIRST FOLD ON MOBILE & LAPTOP) */}
      <HeroSection />

      {/* 2. COMPACT LIVE DELHI NCR MANDI RATES STRIP */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#0B1E40] text-[#FFC928] text-[11px] font-extrabold whitespace-nowrap shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-[#16864A] animate-pulse" />
              {t.sections.mandiRatesTitle}
            </span>
            {NCR_LIVE_MANDI_RATES.map((item) => (
              <button
                key={item.material}
                type="button"
                onClick={() =>
                  openQuoteModal({
                    subject: `${item.material} (${item.spec})`,
                    quantity: "Bulk NCR Delivery",
                  })
                }
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#F5F7FA] hover:bg-orange-50 border border-slate-200 hover:border-[#F58220] transition whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="text-[11px] font-bold text-[#102B4E]">
                  {item.material}:
                </span>
                <span className="text-[11px] font-extrabold text-[#F58220]">
                  {item.rate}
                </span>
                <span
                  className={`inline-flex items-center ${
                    item.trend === "down"
                      ? "text-[#16864A]"
                      : item.trend === "up"
                      ? "text-rose-600"
                      : "text-slate-500"
                  }`}
                >
                  {item.trend === "down" ? (
                    <TrendingDown className="w-3 h-3" />
                  ) : item.trend === "up" ? (
                    <TrendingUp className="w-3 h-3" />
                  ) : (
                    <Minus className="w-3 h-3" />
                  )}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. HIRE VERIFIED WORKERS BY TRADE — DIRECTLY ABOVE "WHAT DO YOU NEED FOR YOUR SITE TODAY?" */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-4">
        <div className="flex flex-wrap items-end justify-between gap-2 mb-4">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#F58220]">
              {t.sections.categoriesKicker}
            </span>
            <h2 className="font-heading text-lg sm:text-xl font-extrabold text-[#102B4E]">
              {t.sections.categoriesTitle}
            </h2>
          </div>
          <LangLink
            href="/workers"
            className="text-xs font-bold text-[#174A78] hover:text-[#F58220] inline-flex items-center gap-1"
          >
            <span>{t.sections.exploreAllWorkers}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </LangLink>
        </div>

        {/* Mobile & Laptop Optimized Compact 14-Category Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7 gap-2.5">
          {WORKER_CATEGORIES.map((category) => (
            <CategoryCard key={category.slug} category={category} />
          ))}
        </div>
      </section>

      {/* 4. CORE CONSTRUCTION SERVICES ("WHAT DO YOU NEED FOR YOUR SITE TODAY?") */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7">
        <div className="flex flex-wrap items-end justify-between gap-2 mb-4">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#F58220]">
              {t.sections.servicesKicker}
            </span>
            <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-[#102B4E]">
              {t.sections.servicesTitle}
            </h2>
          </div>
          <LangLink
            href="/services"
            className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl bg-[#0B1E40] hover:bg-[#174A78] text-white text-xs font-bold transition"
          >
            <span>{t.sections.exploreAllServices}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </LangLink>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {CONSTRUCTION_SERVICES.slice(0, 2).map((srv) => {
            const hi = SERVICE_HI_MAP[srv.id];
            return (
              <div
                key={srv.id}
                className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs hover:border-[#F58220] transition flex flex-col justify-between"
              >
                <div>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 text-[#174A78] text-[10px] font-bold">
                    <Wrench className="w-3 h-3" />
                    {isHi ? "निर्माण सेवा" : srv.badge}
                  </span>
                  <h3 className="font-heading font-bold text-sm text-[#102B4E] mt-2">
                    {isHi && hi ? hi.name : srv.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                    {isHi && hi ? hi.desc : srv.description}
                  </p>
                  <div className="mt-2 text-xs font-extrabold text-[#F58220]">
                    {isHi && hi ? hi.price : srv.startingPrice}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => openQuoteModal({ subject: srv.name })}
                  className="mt-3 w-full py-2 rounded-lg bg-[#F5F7FA] hover:bg-[#F58220] text-[#102B4E] hover:text-white border border-slate-200 hover:border-[#F58220] text-xs font-bold transition cursor-pointer"
                >
                  {t.sections.bookSiteVisit}
                </button>
              </div>
            );
          })}

          {MACHINERY_RENTALS.slice(0, 2).map((eq) => {
            const hi = SERVICE_HI_MAP[eq.id];
            return (
              <div
                key={eq.id}
                className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs hover:border-[#F58220] transition flex flex-col justify-between"
              >
                <div>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 text-amber-900 text-[10px] font-bold">
                    <Truck className="w-3 h-3" />
                    {isHi ? "मशीनरी किराया" : "Machinery Rental"}
                  </span>
                  <h3 className="font-heading font-bold text-sm text-[#102B4E] mt-2">
                    {isHi && hi ? hi.name : eq.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                    {isHi && hi ? hi.desc : eq.description}
                  </p>
                  <div className="mt-2 text-xs font-extrabold text-[#F58220]">
                    {isHi && hi ? hi.price : eq.rate}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => openQuoteModal({ subject: eq.name })}
                  className="mt-3 w-full py-2 rounded-lg bg-[#0B1E40] hover:bg-[#174A78] text-white text-xs font-bold transition cursor-pointer"
                >
                  {t.sections.rentNow}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. TOP 3 VERIFIED WORKERS NEARBY */}
      <section className="bg-white border-y border-slate-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-2 mb-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-bold text-[#16864A] mb-1.5">
                <Radar className="w-3 h-3" />
                <span>
                  {t.sections.featuredWorkersBadge} • {location}
                </span>
              </div>
              <h2 className="font-heading text-xl font-extrabold text-[#102B4E]">
                {t.sections.featuredWorkersTitle}
              </h2>
            </div>

            <LangLink
              href="/workers"
              className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-[#0B1E40] hover:bg-[#174A78] text-white text-xs font-bold transition"
            >
              <span>{t.sections.exploreAllWorkers}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </LangLink>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {featuredWorkers.map((worker) => (
              <WorkerCard key={worker.id} worker={worker} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. COMPACT BUILDING MATERIALS SPOTLIGHT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-4">
        <div className="flex flex-wrap items-end justify-between gap-2 mb-4">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#F58220]">
              {t.sections.materialsKicker}
            </span>
            <h2 className="font-heading text-xl font-extrabold text-[#102B4E]">
              {t.sections.materialsTitle}
            </h2>
          </div>

          <LangLink
            href="/materials"
            className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl bg-white border border-slate-300 text-xs font-bold text-[#102B4E] hover:border-[#F58220] transition"
          >
            <span>{t.sections.browseMaterials}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </LangLink>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {MATERIALS.slice(0, 3).map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs hover:border-[#F58220] transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-[#16864A] text-[10px] font-bold">
                    <ShieldCheck className="w-3 h-3" />
                    {t.sections.verifiedDealer}
                  </span>
                  <span className="inline-flex items-center gap-0.5 text-xs font-bold text-amber-800">
                    <Star className="w-3 h-3 fill-[#FFC928] text-[#F58220]" />
                    {item.rating}
                  </span>
                </div>

                <h3 className="font-heading font-bold text-sm text-[#102B4E] mt-2">
                  {isHi && MATERIAL_HI_MAP[item.id]
                    ? MATERIAL_HI_MAP[item.id]
                    : item.name}
                </h3>
                <p className="text-[11px] text-slate-500 mt-0.5 truncate">
                  {t.sections.brandsLabel}: {item.brands.join(", ")}
                </p>

                <div className="mt-2.5 p-2.5 rounded-lg bg-[#F5F7FA] flex items-baseline justify-between gap-2">
                  <div className="text-sm font-extrabold text-[#F58220]">
                    {item.priceRange}
                  </div>
                  <span className="text-[11px] font-semibold text-[#174A78]">
                    {item.distanceKm} km
                  </span>
                </div>

                <div className="mt-2 flex items-center gap-1 text-[11px] text-slate-600 font-medium truncate">
                  <Building2 className="w-3 h-3 text-[#174A78] shrink-0" />
                  <span className="truncate">{item.dealerName}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  openQuoteModal({
                    subject: item.name,
                    category: item.category,
                    dealerName: item.dealerName,
                  })
                }
                className="mt-3 w-full py-2 rounded-lg bg-[#0B1E40] hover:bg-[#174A78] text-white text-xs font-bold transition cursor-pointer"
              >
                {t.sections.requestBestQuote}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 7. SERVING EVERY DISTRICT ACROSS DELHI NCR & HARYANA — JUST ABOVE CALCULATOR! */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-2">
        <div className="mb-4">
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#F58220]">
            {t.sections.areasKicker}
          </span>
          <h2 className="font-heading text-xl font-extrabold text-[#102B4E]">
            {isHi
              ? "दिल्ली एनसीआर और हरियाणा के हर जिले में सेवा"
              : "Serving Every District Across Delhi NCR & Haryana"}
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {NCR_CITIES.map((city) => (
            <LangLink
              key={city.slug}
              href={`/ncr/${city.slug}`}
              className="group bg-white rounded-xl border border-slate-200 px-3 py-2.5 hover:border-[#F58220] hover:shadow-xs transition flex flex-col justify-between"
            >
              <div className="flex items-start justify-between gap-1">
                <h3 className="font-heading font-bold text-xs sm:text-[13px] text-[#102B4E] group-hover:text-[#F58220] transition leading-snug">
                  {isHi ? city.nameHi : city.name}
                </h3>
                <MapPin className="w-3.5 h-3.5 text-[#F58220] shrink-0 mt-0.5" />
              </div>
              <div className="mt-1.5 flex items-center justify-between text-[10.5px] font-semibold text-slate-500">
                <span>
                  {city.activeWorkers}+ {t.sections.workersLabel}
                </span>
                <span className="text-[#16864A] font-bold">
                  {city.verifiedDealers}+ {t.sections.dealersLabel}
                </span>
              </div>
            </LangLink>
          ))}
        </div>
      </section>

      {/* 8. COMPACT DELHI NCR COST CALCULATOR */}
      <CostCalculator />

      {/* 9. CLEAN EDITORIAL SEO CONTENT & SINGLE-COLUMN FAQS */}
      <EditableSeoSection />

      {/* 10. PARTNER / DEALER CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div
          className="rounded-2xl p-6 sm:p-8 text-white shadow-lg flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4"
          style={{
            background: "linear-gradient(120deg, #0B1E40 0%, #174A78 100%)",
          }}
        >
          <div className="max-w-2xl">
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#FFC928] text-[#0B1E40] text-[11px] font-extrabold">
              {t.sections.dealerBadge}
            </span>
            <h2 className="font-heading text-lg sm:text-2xl font-extrabold mt-2 leading-snug">
              {t.sections.dealerTitle}
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-200 leading-relaxed">
              {t.sections.dealerSubtitle}
            </p>
          </div>
          <LangLink
            href="/for-dealers"
            className="px-5 py-2.5 rounded-xl bg-[#F58220] hover:bg-[#E07010] text-white text-xs sm:text-sm font-extrabold shadow-md transition inline-flex items-center gap-2 shrink-0"
          >
            <span>{t.sections.dealerCta}</span>
            <ArrowRight className="w-4 h-4" />
          </LangLink>
        </div>
      </section>
    </div>
  );
}
