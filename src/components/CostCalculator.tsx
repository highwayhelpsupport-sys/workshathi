"use client";

import React, { useState } from "react";
import { Calculator, Layers, Package, HardHat, ArrowRight } from "lucide-react";
import { useMarketplace } from "@/context/MarketplaceContext";

type QualityTier = "basic" | "standard" | "luxury";

const TIER_RATES: Record<QualityTier, number> = {
  basic: 1650,
  standard: 1950,
  luxury: 2450,
};

export function CostCalculator() {
  const { lang, t, location, openQuoteModal } = useMarketplace();
  const [plotArea, setPlotArea] = useState<number>(1200);
  const [floors, setFloors] = useState<number>(2);
  const [tier, setTier] = useState<QualityTier>("standard");

  const c = t.calculator;
  const totalBuiltUp = plotArea * floors;
  const totalCost = totalBuiltUp * TIER_RATES[tier];
  const cementBags = Math.round(totalBuiltUp * 0.42);
  const steelTons = Number(((totalBuiltUp * 4.1) / 1000).toFixed(1));
  const bricksCount = Math.round(totalBuiltUp * 8.5);
  const estimatedWorkers = Math.max(4, Math.round(totalBuiltUp / 420));

  const formatLakhs = (amount: number) => {
    const lakhs = (amount / 100000).toFixed(1);
    return lang === "hi" ? `₹${lakhs} लाख` : `₹${lakhs} Lakhs`;
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Controls */}
          <div className="lg:col-span-7 p-6 sm:p-8 space-y-5">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 text-[#F58220] text-xs font-extrabold">
                <Calculator className="w-3.5 h-3.5" />
                {c.badge}
              </span>
              <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-[#102B4E] mt-2">
                {c.title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                {c.subtitlePrefix}{" "}
                <strong className="text-[#102B4E]">{location}</strong>
              </p>
            </div>

            {/* Area Slider */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs sm:text-sm">
                <label className="font-bold text-[#102B4E]">{c.areaLabel}</label>
                <span className="px-2.5 py-1 rounded-lg bg-[#F5F7FA] border border-slate-200 font-extrabold text-[#F58220]">
                  {plotArea.toLocaleString("en-IN")} sq.ft
                </span>
              </div>
              <input
                type="range"
                min={500}
                max={4500}
                step={100}
                value={plotArea}
                onChange={(e) => setPlotArea(Number(e.target.value))}
                className="w-full accent-[#F58220] cursor-pointer"
              />
            </div>

            {/* Floors + Quality */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#102B4E] mb-1.5">
                  {c.floorsLabel}
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {[1, 2, 3, 4].map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setFloors(f)}
                      className={`py-2 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
                        floors === f
                          ? "bg-[#102B4E] text-white border-[#102B4E]"
                          : "bg-[#F5F7FA] text-slate-700 border-slate-200"
                      }`}
                    >
                      G+{f - 1}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#102B4E] mb-1.5">
                  {c.qualityLabel}
                </label>
                <div className="grid grid-cols-3 gap-1.5">
                  {(["basic", "standard", "luxury"] as const).map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setTier(key)}
                      className={`py-2 px-2 rounded-xl text-[11px] font-extrabold border transition cursor-pointer ${
                        tier === key
                          ? "bg-[#F58220] text-white border-[#F58220]"
                          : "bg-[#F5F7FA] text-slate-700 border-slate-200"
                      }`}
                    >
                      {c.tiers[key].short}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-500 bg-[#F5F7FA] px-3.5 py-2 rounded-xl border border-slate-100">
              <strong className="text-[#102B4E]">{c.tiers[tier].label}</strong>{" "}
              (₹{TIER_RATES[tier]}/sq.ft): {c.tiers[tier].desc}
            </p>
          </div>

          {/* Right Output */}
          <div
            className="lg:col-span-5 p-6 sm:p-8 text-white flex flex-col justify-between"
            style={{
              background: "linear-gradient(145deg, #0B1E40 0%, #174A78 100%)",
            }}
          >
            <div className="space-y-4">
              <div>
                <div className="text-xs font-semibold text-slate-300">
                  {c.budgetLabel} ({totalBuiltUp.toLocaleString("en-IN")} sq.ft)
                </div>
                <div className="font-heading text-3xl font-extrabold text-[#FFC928] mt-1">
                  {formatLakhs(totalCost)}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="p-3 rounded-2xl bg-white/10 border border-white/15">
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-300">
                    <Package className="w-3.5 h-3.5 text-[#FFC928]" />
                    {c.cementLabel}
                  </div>
                  <div className="font-heading font-extrabold text-base mt-0.5">
                    {cementBags.toLocaleString("en-IN")} {c.bagsUnit}
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-white/10 border border-white/15">
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-300">
                    <Layers className="w-3.5 h-3.5 text-[#FFC928]" />
                    {c.steelLabel}
                  </div>
                  <div className="font-heading font-extrabold text-base mt-0.5">
                    {steelTons} {c.tonsUnit}
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-white/10 border border-white/15">
                  <div className="text-[11px] text-slate-300">{c.bricksLabel}</div>
                  <div className="font-heading font-extrabold text-base mt-0.5">
                    {bricksCount.toLocaleString("en-IN")} {c.pcsUnit}
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-white/10 border border-white/15">
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-300">
                    <HardHat className="w-3.5 h-3.5 text-[#FFC928]" />
                    {c.crewLabel}
                  </div>
                  <div className="font-heading font-extrabold text-base mt-0.5">
                    {estimatedWorkers} {c.workersUnit}
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                openQuoteModal({
                  subject: `BOQ: ${totalBuiltUp} sq.ft (${c.tiers[tier].label})`,
                  quantity: `${cementBags} ${c.bagsUnit} • ${steelTons} ${c.tonsUnit}`,
                })
              }
              className="mt-5 w-full py-3 px-4 rounded-xl bg-[#F58220] hover:bg-[#E07010] text-white text-xs sm:text-sm font-extrabold shadow-lg transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>{c.ctaBtn}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
