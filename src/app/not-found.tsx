import React from "react";
import Link from "next/link";
import { Home, HardHat, Wrench, Package, BookOpen, ArrowRight } from "lucide-react";
import { Logo } from "@/components/Logo";

export default function NotFoundPage() {
  return (
    <div className="min-h-[72vh] flex items-center justify-center px-4 py-14">
      <div className="max-w-2xl w-full bg-white rounded-3xl border border-slate-200 shadow-lg p-7 sm:p-10 text-center space-y-6">
        <div className="flex justify-center">
          <Logo />
        </div>

        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-[#F58220] text-xs font-extrabold">
          <span>ERROR 404 • PAGE UNDER CONSTRUCTION OR MOVED</span>
        </div>

        <div>
          <h1 className="font-heading text-5xl sm:text-6xl font-extrabold text-[#102B4E] tracking-tight">
            404
          </h1>
          <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#102B4E] mt-2">
            Oops! यह पेज उपलब्ध नहीं है (Page Not Found)
          </h2>
          <p className="mt-2.5 text-sm text-slate-600 max-w-lg mx-auto leading-relaxed">
            The construction page you are looking for might have been moved or
            removed. Explore our verified Delhi NCR workers, materials, services,
            or blogs below.
          </p>
        </div>

        {/* Primary CTA */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <Link
            href="/"
            className="px-6 py-3 rounded-xl bg-[#F58220] hover:bg-[#E07010] text-white text-sm font-extrabold shadow-md transition inline-flex items-center gap-2"
          >
            <Home className="w-4 h-4" />
            Back to Homepage
          </Link>
          <Link
            href="/services"
            className="px-6 py-3 rounded-xl bg-[#102B4E] hover:bg-[#174A78] text-white text-sm font-bold transition inline-flex items-center gap-2"
          >
            Explore All Services <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Helpful Internal Links */}
        <div className="pt-5 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs font-bold">
          <Link
            href="/workers"
            className="p-3 rounded-2xl bg-[#F5F7FA] hover:bg-orange-50 text-[#102B4E] hover:text-[#F58220] transition flex flex-col items-center gap-1.5"
          >
            <HardHat className="w-4 h-4 text-[#F58220]" />
            Find Workers
          </Link>
          <Link
            href="/materials"
            className="p-3 rounded-2xl bg-[#F5F7FA] hover:bg-orange-50 text-[#102B4E] hover:text-[#F58220] transition flex flex-col items-center gap-1.5"
          >
            <Package className="w-4 h-4 text-[#174A78]" />
            Materials
          </Link>
          <Link
            href="/services"
            className="p-3 rounded-2xl bg-[#F5F7FA] hover:bg-orange-50 text-[#102B4E] hover:text-[#F58220] transition flex flex-col items-center gap-1.5"
          >
            <Wrench className="w-4 h-4 text-[#16864A]" />
            All Services
          </Link>
          <Link
            href="/blogs"
            className="p-3 rounded-2xl bg-[#F5F7FA] hover:bg-orange-50 text-[#102B4E] hover:text-[#F58220] transition flex flex-col items-center gap-1.5"
          >
            <BookOpen className="w-4 h-4 text-[#F58220]" />
            Blogs
          </Link>
        </div>
      </div>
    </div>
  );
}
