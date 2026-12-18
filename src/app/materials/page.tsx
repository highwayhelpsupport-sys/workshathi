"use client";

import React, { useState } from "react";
import { ShieldCheck, Star, Building2, Truck, Search, Package } from "lucide-react";
import { MATERIALS } from "@/data/marketplace";
import { useMarketplace } from "@/context/MarketplaceContext";
import { EditableSeoSection } from "@/components/EditableSeoSection";

const MATERIAL_CATEGORIES = [
  "All",
  "Cement",
  "Steel & TMT",
  "Sand & Aggregates",
  "Bricks & Blocks",
  "RMC Concrete",
  "Finishing Materials",
];

export default function MaterialsPage() {
  const { lang, location, openQuoteModal } = useMarketplace();
  const isHi = lang === "hi";
  const [selectedCat, setSelectedCat] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = MATERIALS.filter((item) => {
    if (selectedCat !== "All" && item.category !== selectedCat) return false;
    if (query.trim()) {
      const q = query.toLowerCase();
      return (
        item.name.toLowerCase().includes(q) ||
        item.dealerName.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.brands.some((b) => b.toLowerCase().includes(q))
      );
    }
    return true;
  });

  return (
    <div>
      <section className="bg-gradient-to-r from-[#102B4E] to-[#174A78] text-white py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFC928] text-[#102B4E] text-xs font-extrabold mb-3">
              <Package className="w-3.5 h-3.5" />
              {isHi
                ? "सीधे फैक्ट्री व GST डीलर कोटेशन • पूरा दिल्ली एनसीआर"
                : "Direct Factory & GST Dealer Quotes • Entire Delhi NCR"}
            </span>
            <h1 className="font-heading text-2xl sm:text-4xl font-extrabold">
              {isHi
                ? "बिल्डिंग मटेरियल व सत्यापित एनसीआर डीलर"
                : "Building Materials & Verified NCR Dealers"}
            </h1>
            <p className="mt-2 text-xs sm:text-sm text-slate-200 max-w-2xl">
              {isHi
                ? `दिल्ली, गुरुग्राम, नोएडा, गाज़ियाबाद, फरीदाबाद व हरियाणा एनसीआर में ${location} के लिए OTP-सत्यापित बेस्ट मटेरियल रेट की तुलना करें।`
                : `Compare live rates across Delhi, Gurugram, Noida, Ghaziabad, Faridabad & Haryana NCR delivered directly to ${location} with mandatory OTP-verified quotes.`}
            </p>
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search UltraTech, Tata TMT, Sand..."
              className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-white text-[#172B45] text-sm outline-none"
            />
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {MATERIAL_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCat(cat)}
              className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                selectedCat === cat
                  ? "bg-[#F58220] text-white"
                  : "bg-white border border-slate-200 text-slate-700 hover:border-[#102B4E]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs hover:shadow-lg hover:border-[#F58220] transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-[#16864A] text-[11px] font-bold">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    GST Verified Dealer
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-800">
                    <Star className="w-3.5 h-3.5 fill-[#FFC928] text-[#F58220]" />
                    {item.rating} ({item.reviewCount})
                  </span>
                </div>

                <h2 className="font-heading font-bold text-base sm:text-lg text-[#102B4E] mt-3">
                  {item.name}
                </h2>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {item.brands.map((brand) => (
                    <span
                      key={brand}
                      className="px-2 py-0.5 rounded-md bg-[#F5F7FA] text-slate-700 text-[11px] font-semibold"
                    >
                      {brand}
                    </span>
                  ))}
                </div>

                <div className="mt-4 p-3.5 rounded-xl bg-[#F5F7FA] border border-slate-100">
                  <div className="text-[11px] font-semibold text-slate-500">
                    Indicative NCR Rate • Min Order: {item.minOrder}
                  </div>
                  <div className="text-xl font-extrabold text-[#F58220] mt-0.5">
                    {item.priceRange}{" "}
                    <span className="text-xs font-semibold text-slate-500">
                      {item.unit}
                    </span>
                  </div>
                </div>

                <div className="mt-3 space-y-1.5 text-xs text-slate-600">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#102B4E]">
                      <Building2 className="w-3.5 h-3.5 text-[#174A78]" />
                      {item.dealerName}
                    </span>
                    <span className="font-bold text-[#16864A]">
                      {item.distanceKm} km
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-500">
                    <Truck className="w-3.5 h-3.5 text-[#F58220]" />
                    <span>
                      {item.location} • {item.deliveryTime}
                    </span>
                  </div>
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
                className="mt-5 w-full py-3 rounded-xl bg-[#F58220] hover:bg-[#E07010] text-white text-xs sm:text-sm font-bold shadow-sm transition cursor-pointer"
              >
                {isHi ? "OTP वेरिफाई व बेस्ट कोटेशन पाएं" : "Verify OTP & Request Best Quotes"}
              </button>
            </article>
          ))}
        </div>
      </div>

      <EditableSeoSection />
    </div>
  );
}
