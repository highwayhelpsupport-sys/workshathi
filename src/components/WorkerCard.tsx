"use client";

import React from "react";
import Image from "next/image";
import {
  Star,
  MapPin,
  ShieldCheck,
  Briefcase,
  Clock,
  PhoneCall,
} from "lucide-react";
import { WorkerProfile, WORKER_CATEGORIES } from "@/data/marketplace";
import { useMarketplace } from "@/context/MarketplaceContext";
import { LangLink } from "./LangLink";

interface WorkerCardProps {
  worker: WorkerProfile;
}

export function WorkerCard({ worker }: WorkerCardProps) {
  const { lang, t, openBookingModal } = useMarketplace();

  const catObj = WORKER_CATEGORIES.find((c) => c.slug === worker.categorySlug);
  const categoryDisplay =
    lang === "hi" && catObj ? catObj.nameHi : worker.categoryName;

  const availabilityLabel =
    worker.availability === "today"
      ? t.workerCard.availableToday
      : worker.availability === "tomorrow"
      ? t.workerCard.availableTomorrow
      : t.workerCard.busy;

  return (
    <article className="bg-white rounded-2xl border border-slate-200 p-3.5 sm:p-4 shadow-2xs hover:shadow-md hover:border-[#F58220]/70 transition-all flex flex-col justify-between">
      <div>
        <div className="flex items-start gap-3">
          <div className="relative w-13 h-13 rounded-xl overflow-hidden shrink-0 border border-slate-200 bg-[#102B4E]">
            <Image
              src={worker.photo}
              alt={worker.name}
              fill
              sizes="52px"
              className="object-cover"
            />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-1.5">
              <div className="min-w-0">
                <h3 className="font-heading font-bold text-sm sm:text-[15px] text-[#102B4E] truncate">
                  {worker.name}
                </h3>
                <p className="text-xs font-bold text-[#F58220]">
                  {categoryDisplay}
                </p>
              </div>
              <div className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-amber-50 border border-amber-200/80 text-[11px] font-bold text-amber-800 shrink-0">
                <Star className="w-3 h-3 fill-[#FFC928] text-[#F58220]" />
                <span>{worker.rating.toFixed(1)}</span>
              </div>
            </div>

            <div className="mt-1.5 flex flex-wrap items-center gap-1">
              {worker.verified && (
                <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-emerald-50 text-[#16864A] text-[10px] font-bold">
                  <ShieldCheck className="w-3 h-3" />
                  {t.workerCard.verified}
                </span>
              )}
              <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-blue-50 text-[#174A78] text-[10px] font-semibold">
                <Clock className="w-2.5 h-2.5" />
                {availabilityLabel}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-2.5 flex items-center justify-between gap-2 text-[11px] px-2.5 py-1.5 rounded-lg bg-[#F5F7FA]">
          <span className="inline-flex items-center gap-1 font-semibold text-slate-700">
            <Briefcase className="w-3 h-3 text-[#174A78]" />
            {worker.experienceYears} {t.workerCard.yrsExp}
          </span>
          <span className="font-bold text-[#102B4E]">{worker.dailyRate}</span>
        </div>

        <div className="mt-2 flex items-center justify-between gap-2 text-[11px] px-2.5 py-1.5 rounded-lg bg-blue-50/50 border border-blue-100">
          <span className="inline-flex items-center gap-1 text-slate-700 font-medium truncate">
            <MapPin className="w-3 h-3 text-[#F58220] shrink-0" />
            <span className="truncate">{worker.location}</span>
          </span>
          <span className="font-bold text-[#16864A] shrink-0">
            {worker.distanceKm} {t.workerCard.kmAway}
          </span>
        </div>
      </div>

      <div className="mt-3 pt-2.5 border-t border-slate-100 grid grid-cols-2 gap-2">
        <LangLink
          href={`/workers/${worker.id}`}
          className="py-2 px-2.5 rounded-xl border border-slate-300 text-[#102B4E] hover:bg-slate-50 text-[11.5px] font-bold text-center transition"
        >
          {t.workerCard.viewProfile}
        </LangLink>
        <button
          type="button"
          onClick={() => openBookingModal(worker)}
          className="py-2 px-2.5 rounded-xl bg-[#F58220] hover:bg-[#E07010] text-white text-[11.5px] font-bold transition inline-flex items-center justify-center gap-1 cursor-pointer"
        >
          <PhoneCall className="w-3 h-3" />
          <span>{t.workerCard.contactBook}</span>
        </button>
      </div>
    </article>
  );
}
