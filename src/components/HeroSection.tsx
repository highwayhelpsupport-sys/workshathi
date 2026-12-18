"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  MapPin,
  Crosshair,
  Search,
  ShieldCheck,
  Building2,
  Star,
  Lock,
  Radar,
  HardHat,
  Package,
  Wrench,
  CheckCircle2,
} from "lucide-react";
import { useMarketplace } from "@/context/MarketplaceContext";
import { ALL_NCR_LOCATIONS } from "@/data/ncrData";
import {
  WORKER_CATEGORIES,
  CONSTRUCTION_SERVICES,
} from "@/data/marketplace";

type SearchTab = "workers" | "materials" | "services";

export function HeroSection() {
  const router = useRouter();
  const {
    t,
    lang,
    localizeHref,
    location,
    setLocation,
    detectingLocation,
    detectMyLocation,
    openQuoteModal,
  } = useMarketplace();

  const [activeTab, setActiveTab] = useState<SearchTab>("workers");
  const [workerCategory, setWorkerCategory] = useState("");
  const [workerQuery, setWorkerQuery] = useState("");
  const [materialQuery, setMaterialQuery] = useState("");
  const [materialCategory, setMaterialCategory] = useState("Cement");
  const [materialQty, setMaterialQty] = useState("");
  const [selectedService, setSelectedService] = useState(
    CONSTRUCTION_SERVICES[0].id
  );

  const handleWorkerSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (workerCategory) params.set("category", workerCategory);
    if (workerQuery.trim()) params.set("q", workerQuery.trim());
    params.set("radius", "5");
    router.push(localizeHref(`/workers?${params.toString()}`));
  };

  const handleMaterialQuote = (e: React.FormEvent) => {
    e.preventDefault();
    openQuoteModal({
      subject: materialQuery.trim()
        ? `${materialQuery.trim()} (${materialCategory})`
        : `${materialCategory} — NCR Supply`,
      category: materialCategory,
      quantity: materialQty.trim() || "Bulk Order",
    });
  };

  const handleServiceSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedService === "machinery-rentals") {
      router.push(localizeHref("/rentals"));
    } else {
      router.push(localizeHref(`/services?highlight=${selectedService}`));
    }
  };

  const trustIndicators = [
    { icon: ShieldCheck, label: t.hero.trust.verifiedWorkers },
    { icon: Building2, label: t.hero.trust.trustedDealers },
    { icon: Star, label: t.hero.trust.customerRatings },
    { icon: Lock, label: t.hero.trust.securePayments },
    { icon: Radar, label: t.hero.trust.localSearch },
  ];

  const isHi = lang === "hi";

  return (
    <section className="relative overflow-hidden bg-[#102B4E]">
      {/* LCP-Optimized Priority Hero Image */}
      <div className="absolute inset-0" aria-hidden="true">
        <Image
          src="/images/hero-construction.jpg"
          alt="Verified Indian construction workers and site engineer at a Delhi NCR construction site"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(108deg, rgba(11,30,56,0.96) 0%, rgba(16,43,78,0.9) 48%, rgba(23,74,120,0.72) 100%)",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-7 pb-10 sm:pt-11 sm:pb-14">
        {/* Top Live Badge + Stats */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm text-xs font-bold text-[#FFC928]">
            <span className="w-2 h-2 rounded-full bg-[#16864A] ring-2 ring-[#FFC928]" />
            <span>{t.hero.badge}</span>
          </div>
          <div className="hidden md:flex items-center gap-4 text-xs font-semibold text-slate-200">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#FFC928]" />
              {t.hero.statWorkers}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#FFC928]" />
              {t.hero.statDealers}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#FFC928]" />
              {t.hero.statOtp}
            </span>
          </div>
        </div>

        {/* Focused Hero Headline */}
        <div className="max-w-3xl">
          <h1 className="font-heading text-[26px] sm:text-4xl lg:text-[44px] font-extrabold text-white tracking-tight leading-[1.15]">
            {t.hero.heading}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
            {t.hero.subheading}
          </p>
        </div>

        {/* CLEAR, FOCUSED 3-TAB SEARCH BOX */}
        <div className="mt-6 bg-white rounded-2xl shadow-[0_20px_50px_-12px_rgba(0,0,0,0.45)] border border-white/80 overflow-hidden max-w-5xl">
          <div className="grid grid-cols-3 border-b border-slate-200 bg-[#F5F7FA]">
            {(
              [
                { id: "workers", label: t.hero.tabWorkers, Icon: HardHat },
                { id: "materials", label: t.hero.tabMaterials, Icon: Package },
                { id: "services", label: t.hero.tabServices, Icon: Wrench },
              ] as const
            ).map(({ id, label, Icon }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveTab(id)}
                  className={`flex items-center justify-center gap-2 py-3.5 px-2 sm:px-4 text-xs sm:text-sm font-bold transition relative cursor-pointer ${
                    active
                      ? "bg-white text-[#102B4E]"
                      : "text-slate-500 hover:text-[#102B4E] hover:bg-white/60"
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      active ? "text-[#F58220]" : "text-slate-400"
                    }`}
                  />
                  <span className="truncate">{label}</span>
                  {active && (
                    <span className="absolute bottom-0 inset-x-0 h-[3px] bg-[#F58220]" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="p-4 sm:p-5">
            {activeTab === "workers" && (
              <form onSubmit={handleWorkerSearch} className="space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-bold text-[#16864A]">
                    <Radar className="w-3.5 h-3.5" />
                    {t.hero.radiusBadge}
                  </span>
                  <button
                    type="button"
                    onClick={detectMyLocation}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#174A78] hover:text-[#F58220] transition cursor-pointer"
                  >
                    <Crosshair className="w-3.5 h-3.5" />
                    {detectingLocation
                      ? t.hero.detecting
                      : t.hero.detectLocation}
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3">
                  <div className="lg:col-span-3">
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      {t.hero.selectLocation}
                    </label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-[#F58220] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <select
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 bg-[#F5F7FA] text-xs sm:text-sm font-semibold text-[#172B45] outline-none focus:border-[#F58220] focus:bg-white transition"
                      >
                        {ALL_NCR_LOCATIONS.map((loc) => (
                          <option key={loc.label} value={loc.label}>
                            {loc.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="lg:col-span-3">
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      {t.hero.selectCategory}
                    </label>
                    <select
                      value={workerCategory}
                      onChange={(e) => setWorkerCategory(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-[#F5F7FA] text-xs sm:text-sm font-semibold text-[#172B45] outline-none focus:border-[#F58220] focus:bg-white transition"
                    >
                      <option value="">{t.hero.allCategories}</option>
                      {WORKER_CATEGORIES.map((cat) => (
                        <option key={cat.slug} value={cat.slug}>
                          {isHi ? cat.nameHi : cat.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2 lg:col-span-4">
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      {t.hero.workerOrSkillLabel}
                    </label>
                    <div className="relative">
                      <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        value={workerQuery}
                        onChange={(e) => setWorkerQuery(e.target.value)}
                        placeholder={t.hero.searchWorkerPlaceholder}
                        className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 bg-[#F5F7FA] text-xs sm:text-sm text-[#172B45] outline-none focus:border-[#F58220] focus:bg-white transition"
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-2 lg:col-span-2 flex items-end">
                    <button
                      type="submit"
                      className="w-full py-2.5 px-4 rounded-xl bg-[#F58220] hover:bg-[#E07010] text-white text-sm font-extrabold shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Search className="w-4 h-4" />
                      <span>{t.hero.searchWorkersBtn}</span>
                    </button>
                  </div>
                </div>
              </form>
            )}

            {activeTab === "materials" && (
              <form onSubmit={handleMaterialQuote}>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3">
                  <div className="lg:col-span-3">
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      {t.hero.projectLocation}
                    </label>
                    <select
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-[#F5F7FA] text-xs sm:text-sm font-semibold text-[#172B45] outline-none focus:border-[#F58220]"
                    >
                      {ALL_NCR_LOCATIONS.map((loc) => (
                        <option key={loc.label} value={loc.label}>
                          {loc.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="lg:col-span-3">
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      {t.hero.materialCategory}
                    </label>
                    <select
                      value={materialCategory}
                      onChange={(e) => setMaterialCategory(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-[#F5F7FA] text-xs sm:text-sm font-semibold text-[#172B45] outline-none focus:border-[#F58220]"
                    >
                      <option value="Cement">{isHi ? "सीमेंट (OPC / PPC)" : "Cement (OPC / PPC)"}</option>
                      <option value="Steel & TMT">{isHi ? "टीएमटी सरिया" : "TMT Steel Bars"}</option>
                      <option value="Sand & Aggregates">{isHi ? "बदरपुर रेत व रोड़ी" : "Sand & Aggregates"}</option>
                      <option value="Bricks & Blocks">{isHi ? "ईंटें व AAC ब्लॉक" : "Bricks & AAC Blocks"}</option>
                      <option value="RMC Concrete">{isHi ? "रेडी मिक्स कंक्रीट (RMC)" : "RMC Concrete"}</option>
                      <option value="Finishing Materials">{isHi ? "टाइल्स, प्लंबिंग व इलेक्ट्रिकल" : "Tiles, Sanitary & Electrical"}</option>
                    </select>
                  </div>

                  <div className="lg:col-span-2">
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      {t.hero.searchMaterialLabel}
                    </label>
                    <input
                      type="text"
                      value={materialQuery}
                      onChange={(e) => setMaterialQuery(e.target.value)}
                      placeholder={t.hero.searchMaterialPlaceholder}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-[#F5F7FA] text-xs sm:text-sm text-[#172B45] outline-none focus:border-[#F58220]"
                    />
                  </div>

                  <div className="lg:col-span-2">
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      {t.hero.quantityLabel}
                    </label>
                    <input
                      type="text"
                      value={materialQty}
                      onChange={(e) => setMaterialQty(e.target.value)}
                      placeholder={t.hero.quantityPlaceholder}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-[#F5F7FA] text-xs sm:text-sm text-[#172B45] outline-none focus:border-[#F58220]"
                    />
                  </div>

                  <div className="sm:col-span-2 lg:col-span-2 flex items-end">
                    <button
                      type="submit"
                      className="w-full py-2.5 px-3 rounded-xl bg-[#F58220] hover:bg-[#E07010] text-white text-xs sm:text-sm font-extrabold shadow-md transition cursor-pointer"
                    >
                      {t.hero.requestQuotesBtn}
                    </button>
                  </div>
                </div>
              </form>
            )}

            {activeTab === "services" && (
              <form onSubmit={handleServiceSearch}>
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                  <div className="sm:col-span-4">
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      {t.hero.selectLocation}
                    </label>
                    <select
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-[#F5F7FA] text-xs sm:text-sm font-semibold text-[#172B45] outline-none focus:border-[#F58220]"
                    >
                      {ALL_NCR_LOCATIONS.map((loc) => (
                        <option key={loc.label} value={loc.label}>
                          {loc.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-5">
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      {t.hero.selectService}
                    </label>
                    <select
                      value={selectedService}
                      onChange={(e) => setSelectedService(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-[#F5F7FA] text-xs sm:text-sm font-semibold text-[#172B45] outline-none focus:border-[#F58220]"
                    >
                      {CONSTRUCTION_SERVICES.map((srv) => (
                        <option key={srv.id} value={srv.id}>
                          {srv.name}
                        </option>
                      ))}
                      <option value="machinery-rentals">
                        {isHi
                          ? "मशीनरी व शटरिंग किराया (JCB, मिक्सर)"
                          : "Machinery & Shuttering Equipment Rentals (JCB, Mixer)"}
                      </option>
                    </select>
                  </div>

                  <div className="sm:col-span-3 flex items-end">
                    <button
                      type="submit"
                      className="w-full py-2.5 px-4 rounded-xl bg-[#F58220] hover:bg-[#E07010] text-white text-xs sm:text-sm font-extrabold shadow-md transition cursor-pointer"
                    >
                      {t.hero.searchServicesBtn}
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* 5 Compact Trust Indicators */}
        <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 max-w-5xl">
          {trustIndicators.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/10 backdrop-blur-sm border border-white/15 text-white"
            >
              <div className="w-6 h-6 rounded-lg bg-[#16864A] flex items-center justify-center shrink-0">
                <Icon className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="text-[11.5px] font-bold leading-tight">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
