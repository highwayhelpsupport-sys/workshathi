"use client";

import React from "react";
import { Truck, MapPin, CheckCircle2, Clock } from "lucide-react";
import { MACHINERY_RENTALS } from "@/data/marketplace";
import { useMarketplace } from "@/context/MarketplaceContext";

export default function RentalsPage() {
  const { lang, location, openQuoteModal } = useMarketplace();
  const isHi = lang === "hi";

  return (
    <div className="pb-14">
      <section className="bg-[#102B4E] text-white py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFC928] text-[#102B4E] text-xs font-extrabold mb-3">
            <Truck className="w-3.5 h-3.5" />
            {isHi ? "घंटे, दैनिक व मासिक किराया" : "Hourly, Daily & Monthly Rentals"}
          </span>
          <h1 className="font-heading text-2xl sm:text-4xl font-extrabold">
            {isHi ? "कंस्ट्रक्शन मशीनरी व शटरिंग किराया" : "Construction Machinery & Shuttering Rentals"}
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-slate-300 max-w-2xl">
            {isHi
              ? `${location} के पास JCB, कंक्रीट मिक्सर, नीडल वाइब्रेटर, शटरिंग प्लेट्स और साइलेंट DG सेट तुरंत किराए पर मंगाएं।`
              : `Instant dispatch of JCB excavators, concrete mixers, needle vibrators, cuplock scaffolding, and silent DG sets near ${location}.`}
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {MACHINERY_RENTALS.map((eq) => (
            <article
              key={eq.id}
              className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs hover:shadow-lg hover:border-[#F58220] transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-amber-50 text-amber-900 text-[11px] font-bold">
                    {eq.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#16864A]">
                    <Clock className="w-3.5 h-3.5" />
                    {eq.availability}
                  </span>
                </div>

                <h2 className="font-heading font-bold text-base sm:text-lg text-[#102B4E] mt-3">
                  {eq.name}
                </h2>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {eq.description}
                </p>

                <div className="mt-3.5 p-3 rounded-xl bg-[#F5F7FA] border border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-500">
                    Rental Rate
                  </span>
                  <span className="font-heading text-lg font-extrabold text-[#F58220]">
                    {eq.rate}
                  </span>
                </div>

                <ul className="mt-3 space-y-1.5">
                  {eq.specs.map((spec) => (
                    <li
                      key={spec}
                      className="flex items-center gap-2 text-xs text-slate-600 font-medium"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#16864A] shrink-0" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1 truncate font-medium">
                    <MapPin className="w-3.5 h-3.5 text-[#F58220] shrink-0" />
                    <span className="truncate">{eq.supplier}</span>
                  </span>
                  <span className="font-bold text-[#16864A] shrink-0 ml-2">
                    {eq.distanceKm} km
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => openQuoteModal({ subject: eq.name })}
                className="mt-4 w-full py-2.5 rounded-xl bg-[#102B4E] hover:bg-[#174A78] text-white text-xs sm:text-sm font-bold transition cursor-pointer"
              >
                {isHi ? "मशीनरी बुक करें" : "Book Equipment Now"}
              </button>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
