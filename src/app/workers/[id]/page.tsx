"use client";

import React from "react";
import Image from "next/image";
import { useParams } from "next/navigation";
import { LangLink } from "@/components/LangLink";
import {
  ArrowLeft,
  Star,
  ShieldCheck,
  MapPin,
  Briefcase,
  Clock,
  PhoneCall,
  Users,
  Languages,
  CheckCircle2,
} from "lucide-react";
import { WORKERS } from "@/data/marketplace";
import { useMarketplace } from "@/context/MarketplaceContext";
import { WorkerCard } from "@/components/WorkerCard";

export default function WorkerDetailPage() {
  const params = useParams<{ id: string }>();
  const { lang, openBookingModal } = useMarketplace();
  const isHi = lang === "hi";

  const worker = WORKERS.find((w) => w.id === params.id) || WORKERS[0];
  const similarWorkers = WORKERS.filter(
    (w) => w.id !== worker.id && w.distanceKm <= 5
  ).slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-8">
      {/* Back Breadcrumb */}
      <LangLink
        href="/workers"
        className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#174A78] hover:text-[#F58220] transition"
      >
        <ArrowLeft className="w-4 h-4" />
        {isHi ? "वर्कर सूची पर वापस जाएं" : "Back to Find Workers"}
      </LangLink>

      {/* Main Profile Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Profile Details */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-7 shadow-xs">
            <div className="flex flex-col sm:flex-row items-start gap-5">
              <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border-2 border-slate-100 shadow-sm shrink-0 bg-[#102B4E]">
                <Image
                  src={worker.photo}
                  alt={worker.name}
                  fill
                  sizes="112px"
                  className="object-cover"
                />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-orange-50 text-[#F58220] text-xs font-bold">
                    {worker.categoryName}
                  </span>
                  {worker.verified && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-[#16864A] text-xs font-bold">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Aadhaar &amp; Skill Verified
                    </span>
                  )}
                </div>

                <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#102B4E] mt-2">
                  {worker.name}
                </h1>

                <div className="mt-2.5 flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-600">
                  <span className="inline-flex items-center gap-1.5 font-semibold">
                    <MapPin className="w-4 h-4 text-[#F58220]" />
                    {worker.location} ({worker.distanceKm} km away)
                  </span>
                  <span className="inline-flex items-center gap-1 font-bold text-amber-800">
                    <Star className="w-4 h-4 fill-[#FFC928] text-[#F58220]" />
                    {worker.rating.toFixed(1)} ({worker.reviewCount} reviews)
                  </span>
                </div>
              </div>
            </div>

            {/* Key Stats Strip */}
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3.5 rounded-2xl bg-[#F5F7FA] border border-slate-100">
                <div className="text-[11px] font-semibold text-slate-500 flex items-center gap-1">
                  <Briefcase className="w-3.5 h-3.5 text-[#174A78]" /> Experience
                </div>
                <div className="font-heading font-extrabold text-base text-[#102B4E] mt-1">
                  {worker.experienceYears} Years
                </div>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#F5F7FA] border border-slate-100">
                <div className="text-[11px] font-semibold text-slate-500">
                  Sites Completed
                </div>
                <div className="font-heading font-extrabold text-base text-[#16864A] mt-1">
                  {worker.completedProjects}+ Jobs
                </div>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#F5F7FA] border border-slate-100">
                <div className="text-[11px] font-semibold text-slate-500 flex items-center gap-1">
                  <Users className="w-3.5 h-3.5 text-[#174A78]" /> Team Size
                </div>
                <div className="font-bold text-xs sm:text-sm text-[#102B4E] mt-1">
                  {worker.teamSize}
                </div>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#F5F7FA] border border-slate-100">
                <div className="text-[11px] font-semibold text-slate-500 flex items-center gap-1">
                  <Languages className="w-3.5 h-3.5 text-[#174A78]" /> Languages
                </div>
                <div className="font-bold text-xs sm:text-sm text-[#102B4E] mt-1">
                  {worker.languages.join(", ")}
                </div>
              </div>
            </div>

            {/* About */}
            <div className="mt-6">
              <h2 className="font-heading font-bold text-base text-[#102B4E]">
                About &amp; Work Specialization
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {worker.bio}
              </p>
            </div>

            {/* Skills */}
            <div className="mt-6">
              <h2 className="font-heading font-bold text-base text-[#102B4E]">
                Verified Trade Skills
              </h2>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {worker.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-50 text-[#174A78] text-xs font-bold"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#16864A]" />
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Customer Reviews */}
          <div className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-7 shadow-xs">
            <h2 className="font-heading font-bold text-lg text-[#102B4E] mb-4">
              Customer Ratings &amp; Reviews ({worker.reviewCount})
            </h2>
            {worker.reviews.length > 0 ? (
              <div className="space-y-4">
                {worker.reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="p-4 rounded-2xl bg-[#F5F7FA] border border-slate-100"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <span className="font-bold text-sm text-[#102B4E]">
                          {rev.customerName}
                        </span>
                        <span className="text-xs text-slate-500 ml-2">
                          • {rev.area}
                        </span>
                      </div>
                      <span className="text-xs font-bold text-amber-700">
                        ★ {rev.rating}.0 • {rev.date}
                      </span>
                    </div>
                    <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {rev.comment}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-500">
                Rated {worker.rating.toFixed(1)}★ across {worker.reviewCount}{" "}
                completed Gurugram construction projects.
              </p>
            )}
          </div>
        </div>

        {/* Right Sticky Booking Card */}
        <div className="lg:col-span-4">
          <div className="sticky top-24 bg-white rounded-3xl border border-slate-200 p-6 shadow-md space-y-5">
            <div className="flex items-baseline justify-between">
              <div>
                <div className="text-xs font-semibold text-slate-500">
                  Indicative Daily Rate
                </div>
                <div className="font-heading text-2xl font-extrabold text-[#102B4E] mt-0.5">
                  {worker.dailyRate}
                </div>
              </div>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-[#16864A] text-xs font-bold">
                <Clock className="w-3.5 h-3.5" />
                {worker.availability === "today"
                  ? "Available Today"
                  : "Available Tomorrow"}
              </span>
            </div>

            <div className="space-y-2.5 text-xs text-slate-600 border-y border-slate-100 py-4">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#16864A] shrink-0" />
                <span>Aadhaar ID &amp; Gurugram Local Address Checked</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#16864A] shrink-0" />
                <span>Zero brokerage fee for customers</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#F58220] shrink-0" />
                <span>
                  Located {worker.distanceKm} km from your selected Gurugram
                  site
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => openBookingModal(worker)}
              className="w-full py-3.5 px-5 rounded-xl bg-[#F58220] hover:bg-[#E07010] text-white text-sm font-extrabold shadow-md transition inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <PhoneCall className="w-4 h-4" />
              Contact / Book {worker.name.split(" ")[0]}
            </button>
          </div>
        </div>
      </div>

      {/* Similar Workers */}
      <div className="pt-4">
        <h2 className="font-heading font-extrabold text-xl text-[#102B4E] mb-4">
          Other Verified Workers Within 5 km
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {similarWorkers.map((w) => (
            <WorkerCard key={w.id} worker={w} />
          ))}
        </div>
      </div>
    </div>
  );
}
