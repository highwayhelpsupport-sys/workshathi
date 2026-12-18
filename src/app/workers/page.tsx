"use client";

import React, { Suspense, useMemo, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import {
  Search,
  MapPin,
  Crosshair,
  Radar,
  ShieldCheck,
  Clock,
  SlidersHorizontal,
  RotateCcw,
} from "lucide-react";
import { WORKERS, WORKER_CATEGORIES } from "@/data/marketplace";
import { ALL_NCR_LOCATIONS, NCR_CITIES } from "@/data/ncrData";
import { WorkerCard } from "@/components/WorkerCard";
import { CategoryCard } from "@/components/CategoryCard";
import { useMarketplace } from "@/context/MarketplaceContext";

function WorkersMarketplaceContent() {
  const searchParams = useSearchParams();
  const {
    lang,
    location,
    setLocation,
    detectingLocation,
    detectMyLocation,
  } = useMarketplace();

  const initialCat = searchParams.get("category") || "all";
  const initialCity = searchParams.get("city") || "all";
  const initialQuery = searchParams.get("q") || "";

  const [selectedCategory, setSelectedCategory] = useState<string>(initialCat);
  const [selectedCity, setSelectedCity] = useState<string>(initialCity);
  const [searchQuery, setSearchQuery] = useState<string>(initialQuery);
  const [maxDistance, setMaxDistance] = useState<number>(5);
  const [onlyVerified, setOnlyVerified] = useState<boolean>(false);
  const [onlyAvailableToday, setOnlyAvailableToday] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<"distance" | "rating" | "experience">(
    "distance"
  );
  const [showAllCategories, setShowAllCategories] = useState<boolean>(false);

  useEffect(() => {
    const paramCat = searchParams.get("category");
    const paramCity = searchParams.get("city");
    const paramQ = searchParams.get("q");
    if (paramCat) setSelectedCategory(paramCat);
    if (paramCity) setSelectedCity(paramCity);
    if (paramQ !== null) setSearchQuery(paramQ);
  }, [searchParams]);

  const filteredWorkers = useMemo(() => {
    return WORKERS.filter((w) => {
      if (selectedCategory !== "all" && w.categorySlug !== selectedCategory) {
        return false;
      }
      if (selectedCity !== "all" && w.citySlug !== selectedCity) {
        return false;
      }
      if (w.distanceKm > maxDistance) return false;
      if (onlyVerified && !w.verified) return false;
      if (onlyAvailableToday && w.availability !== "today") return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const hit =
          w.name.toLowerCase().includes(q) ||
          w.categoryName.toLowerCase().includes(q) ||
          w.location.toLowerCase().includes(q) ||
          w.cityName.toLowerCase().includes(q) ||
          w.skills.some((s) => s.toLowerCase().includes(q));
        if (!hit) return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === "distance") return a.distanceKm - b.distanceKm;
      if (sortBy === "rating") return b.rating - a.rating;
      return b.experienceYears - a.experienceYears;
    });
  }, [
    selectedCategory,
    selectedCity,
    maxDistance,
    onlyVerified,
    onlyAvailableToday,
    searchQuery,
    sortBy,
  ]);

  const resetFilters = () => {
    setSelectedCategory("all");
    setSelectedCity("all");
    setSearchQuery("");
    setMaxDistance(5);
    setOnlyVerified(false);
    setOnlyAvailableToday(false);
    setSortBy("distance");
  };

  return (
    <div className="pb-14">
      {/* Top Header */}
      <section className="bg-gradient-to-r from-[#102B4E] to-[#174A78] text-white py-8 sm:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[#FFC928] text-xs font-bold mb-2.5">
                <Radar className="w-3.5 h-3.5" />
                {lang === "hi"
                  ? `${maxDistance} किमी लोकल दायरा • 100% OTP-सत्यापित बुकिंग`
                  : `${maxDistance} km local radius • 100% OTP-Verified Booking`}
              </span>
              <h1 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold">
                {lang === "hi"
                  ? "दिल्ली एनसीआर में कुशल निर्माण वर्कर खोजें"
                  : "Find Skilled Construction Workers Across Delhi NCR"}
              </h1>
              <p className="mt-2 text-xs sm:text-sm text-slate-200 max-w-2xl">
                {lang === "hi"
                  ? `दिल्ली, गुरुग्राम, नोएडा, गाज़ियाबाद, फरीदाबाद व हरियाणा में ${location} के पास आधार-सत्यापित मिस्त्री, इलेक्ट्रीशियन, प्लंबर और सुपरवाइज़र बुक करें।`
                  : `Browse Aadhaar-verified masons, electricians, plumbers, carpenters & supervisors across Delhi, Gurugram, Noida, Ghaziabad, Faridabad & Haryana near ${location}.`}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5 w-full lg:w-auto">
              <div className="relative flex-1 sm:w-60">
                <MapPin className="w-4 h-4 text-[#F58220] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  aria-label="Project Location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white text-[#172B45] text-xs sm:text-sm font-semibold outline-none"
                >
                  {ALL_NCR_LOCATIONS.map((loc) => (
                    <option key={loc.label} value={loc.label}>
                      {loc.label}
                    </option>
                  ))}
                </select>
              </div>
              <button
                type="button"
                onClick={detectMyLocation}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold text-white transition cursor-pointer shrink-0"
              >
                <Crosshair className="w-4 h-4 text-[#FFC928]" />
                {detectingLocation ? "Detecting..." : "Detect GPS"}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Scrollable 14 Category Filter Pills */}
      <div className="sticky top-16 z-30 bg-white border-b border-slate-200 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2 overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition cursor-pointer ${
              selectedCategory === "all"
                ? "bg-[#F58220] text-white shadow-xs"
                : "bg-[#F5F7FA] text-slate-700 hover:bg-slate-200"
            }`}
          >
            {lang === "hi"
              ? `सभी 14 श्रेणियाँ (${WORKERS.length})`
              : `All 14 Trades (${WORKERS.length})`}
          </button>
          {WORKER_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setSelectedCategory(cat.slug)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                  active
                    ? "bg-[#102B4E] text-white shadow-xs"
                    : "bg-[#F5F7FA] text-slate-700 hover:bg-slate-200"
                }`}
              >
                {lang === "hi" ? cat.nameHi : cat.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        {/* Search + City + Radius Toolbar */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-2xs space-y-3.5">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
            <div className="md:col-span-4 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search worker, skill or sector..."
                className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-slate-200 bg-[#F5F7FA] text-xs sm:text-sm outline-none focus:border-[#F58220] focus:bg-white"
              />
            </div>

            <div className="md:col-span-3">
              <select
                aria-label="Filter by Delhi NCR City"
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-[#F5F7FA] text-xs font-bold text-[#102B4E] outline-none"
              >
                <option value="all">All Delhi NCR Cities</option>
                {NCR_CITIES.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3 flex items-center gap-3 px-3 py-2 rounded-xl bg-[#F5F7FA] border border-slate-200">
              <span className="text-xs font-bold text-[#102B4E] whitespace-nowrap">
                Radius: {maxDistance} km
              </span>
              <input
                type="range"
                min={1}
                max={10}
                step={1}
                value={maxDistance}
                onChange={(e) => setMaxDistance(Number(e.target.value))}
                className="w-full accent-[#F58220] cursor-pointer"
              />
            </div>

            <div className="md:col-span-2 flex items-center gap-1.5">
              <SlidersHorizontal className="w-4 h-4 text-slate-400 shrink-0" />
              <select
                aria-label="Sort workers"
                value={sortBy}
                onChange={(e) =>
                  setSortBy(
                    e.target.value as "distance" | "rating" | "experience"
                  )
                }
                className="w-full px-2.5 py-2.5 rounded-xl border border-slate-200 bg-[#F5F7FA] text-xs font-bold text-[#172B45] outline-none"
              >
                <option value="distance">Nearest</option>
                <option value="rating">Top Rated</option>
                <option value="experience">Experience</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
            <div className="flex flex-wrap items-center gap-2">
              <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F5F7FA] border border-slate-200 text-xs font-semibold cursor-pointer">
                <input
                  type="checkbox"
                  checked={onlyVerified}
                  onChange={(e) => setOnlyVerified(e.target.checked)}
                  className="accent-[#16864A]"
                />
                <ShieldCheck className="w-3.5 h-3.5 text-[#16864A]" />
                Aadhaar + OTP Verified
              </label>

              <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F5F7FA] border border-slate-200 text-xs font-semibold cursor-pointer">
                <input
                  type="checkbox"
                  checked={onlyAvailableToday}
                  onChange={(e) => setOnlyAvailableToday(e.target.checked)}
                  className="accent-[#F58220]"
                />
                <Clock className="w-3.5 h-3.5 text-[#F58220]" />
                Available Today
              </label>
            </div>

            <div className="flex items-center gap-3 text-xs">
              <span className="font-bold text-[#102B4E]">
                Showing {filteredWorkers.length} NCR workers
              </span>
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 font-bold text-[#174A78] hover:text-[#F58220] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            </div>
          </div>
        </div>

        {/* Results */}
        {filteredWorkers.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">
            <h3 className="font-heading font-bold text-lg text-[#102B4E]">
              No workers matched these filters
            </h3>
            <p className="text-sm text-slate-500 mt-1.5">
              Try selecting &ldquo;All Delhi NCR Cities&rdquo; or widening your
              distance radius.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 px-5 py-2.5 rounded-xl bg-[#F58220] text-white text-xs font-bold cursor-pointer"
            >
              Show All Delhi NCR Workers
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {filteredWorkers.map((worker) => (
              <WorkerCard key={worker.id} worker={worker} />
            ))}
          </div>
        )}

        {/* All 14 Categories */}
        <div className="pt-6 border-t border-slate-200">
          <div className="flex items-center justify-between gap-3 mb-5">
            <div>
              <h2 className="font-heading font-extrabold text-xl text-[#102B4E]">
                Browse All 14 Construction Worker Categories
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                Available across Delhi, Gurugram, Noida, Ghaziabad, Faridabad &amp; Haryana NCR
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowAllCategories((prev) => !prev)}
              className="px-3.5 py-2 rounded-xl bg-white border border-slate-300 text-xs font-bold text-[#102B4E] cursor-pointer"
            >
              {showAllCategories ? "Show Less" : "Expand All 14"}
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
            {(showAllCategories
              ? WORKER_CATEGORIES
              : WORKER_CATEGORIES.slice(0, 5)
            ).map((cat) => (
              <CategoryCard key={cat.slug} category={cat} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function WorkersPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-16 text-center text-sm text-slate-500">
          Loading Delhi NCR workers directory...
        </div>
      }
    >
      <WorkersMarketplaceContent />
    </Suspense>
  );
}
