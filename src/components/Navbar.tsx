"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import {
  MapPin,
  Menu,
  X,
  Globe,
  Crosshair,
  ChevronDown,
  ShieldCheck,
  PhoneCall,
  CreditCard,
} from "lucide-react";
import { Logo } from "./Logo";
import { LangLink } from "./LangLink";
import { useMarketplace } from "@/context/MarketplaceContext";
import { ALL_NCR_LOCATIONS, NCR_CITIES } from "@/data/ncrData";
import { WORKER_CATEGORIES } from "@/data/marketplace";
import { OFFICIAL_PHONE_DISPLAY, OFFICIAL_PHONE_RAW } from "./FloatingWhatsApp";

export function Navbar() {
  const pathname = usePathname();
  const {
    lang,
    toggleLang,
    t,
    location,
    setLocation,
    detectingLocation,
    detectMyLocation,
    verifiedPhone,
    openAuthModal,
    openQuoteModal,
    openPaymentModal,
  } = useMarketplace();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const isHi = lang === "hi";

  const isActivePath = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className="sticky top-0 z-40 bg-[#0B1E40] text-white border-b border-white/10 shadow-md"
      onMouseLeave={() => setOpenDropdown(null)}
    >
      {/* CLEAN SINGLE-ROW DARK-NAVY HEADER BAR */}
      <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-6">
        <div className="h-15 flex items-center justify-between gap-2">
          {/* Left: Compact Site Logo Icon */}
          <LangLink
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="shrink-0"
          >
            <Logo dark compact />
          </LangLink>

          {/* Center: Laptop & Desktop Navigation Bar (lg+) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center h-full"
          >
            {/* Home */}
            <LangLink
              href="/"
              className={`h-full px-2.5 xl:px-3.5 flex items-center text-[12.5px] xl:text-[13px] font-semibold transition whitespace-nowrap ${
                isActivePath("/")
                  ? "bg-black text-white"
                  : "text-slate-100 hover:bg-white/10"
              }`}
            >
              {t.nav.home}
            </LangLink>

            {/* Services */}
            <div
              className="relative h-full flex items-center"
              onMouseEnter={() => setOpenDropdown("services")}
            >
              <LangLink
                href="/services"
                className={`h-full px-2.5 xl:px-3 flex items-center gap-0.5 text-[12.5px] xl:text-[13px] font-semibold transition whitespace-nowrap ${
                  isActivePath("/services") || isActivePath("/rentals")
                    ? "bg-black text-white"
                    : "text-slate-100 hover:bg-white/10"
                }`}
              >
                <span>{t.nav.services}</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-80" />
              </LangLink>
              {openDropdown === "services" && (
                <div className="absolute top-full left-0 w-56 bg-white text-[#172B45] rounded-b-2xl shadow-2xl border border-slate-200 py-2 z-50">
                  <LangLink
                    href="/services"
                    onClick={() => setOpenDropdown(null)}
                    className="block px-4 py-2 text-xs font-bold text-[#102B4E] hover:bg-orange-50 hover:text-[#F58220]"
                  >
                    {t.nav.allServices}
                  </LangLink>
                  <LangLink
                    href="/rentals"
                    onClick={() => setOpenDropdown(null)}
                    className="block px-4 py-2 text-xs font-semibold hover:bg-slate-50 hover:text-[#F58220]"
                  >
                    {t.nav.rentals}
                  </LangLink>
                  <LangLink
                    href="/services"
                    onClick={() => setOpenDropdown(null)}
                    className="block px-4 py-2 text-xs font-semibold hover:bg-slate-50 hover:text-[#F58220]"
                  >
                    {t.nav.turnkey}
                  </LangLink>
                  <LangLink
                    href="/services"
                    onClick={() => setOpenDropdown(null)}
                    className="block px-4 py-2 text-xs font-semibold hover:bg-slate-50 hover:text-[#F58220]"
                  >
                    {t.nav.renovation} &amp; {t.nav.waterproofing}
                  </LangLink>
                </div>
              )}
            </div>

            {/* Workers */}
            <div
              className="relative h-full flex items-center"
              onMouseEnter={() => setOpenDropdown("workers")}
            >
              <LangLink
                href="/workers"
                className={`h-full px-2.5 xl:px-3 flex items-center gap-0.5 text-[12.5px] xl:text-[13px] font-semibold transition whitespace-nowrap ${
                  isActivePath("/workers")
                    ? "bg-black text-white"
                    : "text-slate-100 hover:bg-white/10"
                }`}
              >
                <span>{isHi ? "वर्कर" : "Workers"}</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-80" />
              </LangLink>
              {openDropdown === "workers" && (
                <div className="absolute top-full left-0 w-60 bg-white text-[#172B45] rounded-b-2xl shadow-2xl border border-slate-200 py-2 z-50">
                  <LangLink
                    href="/workers"
                    onClick={() => setOpenDropdown(null)}
                    className="block px-4 py-2 text-xs font-bold text-[#102B4E] hover:bg-orange-50 hover:text-[#F58220] border-b border-slate-100"
                  >
                    {t.nav.allWorkers}
                  </LangLink>
                  {WORKER_CATEGORIES.slice(0, 7).map((cat) => (
                    <LangLink
                      key={cat.slug}
                      href={`/workers?category=${cat.slug}`}
                      onClick={() => setOpenDropdown(null)}
                      className="block px-4 py-1.5 text-xs font-semibold hover:bg-slate-50 hover:text-[#F58220]"
                    >
                      {isHi ? cat.nameHi : cat.name}
                    </LangLink>
                  ))}
                </div>
              )}
            </div>

            {/* Areas */}
            <div
              className="relative h-full flex items-center"
              onMouseEnter={() => setOpenDropdown("areas")}
            >
              <LangLink
                href="/ncr/delhi"
                className={`h-full px-2.5 xl:px-3 flex items-center gap-0.5 text-[12.5px] xl:text-[13px] font-semibold transition whitespace-nowrap ${
                  isActivePath("/ncr")
                    ? "bg-black text-white"
                    : "text-slate-100 hover:bg-white/10"
                }`}
              >
                <span>{isHi ? "क्षेत्र" : "Areas"}</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-80" />
              </LangLink>
              {openDropdown === "areas" && (
                <div className="absolute top-full left-0 w-64 bg-white text-[#172B45] rounded-b-2xl shadow-2xl border border-slate-200 py-2 z-50">
                  <div className="px-4 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-slate-400 border-b border-slate-100">
                    {isHi ? "दिल्ली एनसीआर व हरियाणा क्षेत्र" : "Delhi NCR & Haryana Areas"}
                  </div>
                  {NCR_CITIES.map((city) => (
                    <LangLink
                      key={city.slug}
                      href={`/ncr/${city.slug}`}
                      onClick={() => setOpenDropdown(null)}
                      className="block px-4 py-1.5 text-xs font-semibold hover:bg-orange-50 hover:text-[#F58220]"
                    >
                      {isHi ? city.nameHi : city.name}
                    </LangLink>
                  ))}
                </div>
              )}
            </div>

            {/* Materials */}
            <div
              className="relative h-full flex items-center"
              onMouseEnter={() => setOpenDropdown("materials")}
            >
              <LangLink
                href="/materials"
                className={`h-full px-2.5 xl:px-3 flex items-center gap-0.5 text-[12.5px] xl:text-[13px] font-semibold transition whitespace-nowrap ${
                  isActivePath("/materials")
                    ? "bg-black text-white"
                    : "text-slate-100 hover:bg-white/10"
                }`}
              >
                <span>{t.nav.materials}</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-80" />
              </LangLink>
              {openDropdown === "materials" && (
                <div className="absolute top-full left-0 w-56 bg-white text-[#172B45] rounded-b-2xl shadow-2xl border border-slate-200 py-2 z-50">
                  <LangLink
                    href="/materials"
                    onClick={() => setOpenDropdown(null)}
                    className="block px-4 py-2 text-xs font-bold text-[#102B4E] hover:bg-orange-50 hover:text-[#F58220]"
                  >
                    {t.nav.allMaterials}
                  </LangLink>
                  <LangLink
                    href="/for-dealers"
                    onClick={() => setOpenDropdown(null)}
                    className="block px-4 py-2 text-xs font-semibold hover:bg-slate-50 hover:text-[#F58220]"
                  >
                    {t.nav.forDealers}
                  </LangLink>
                </div>
              )}
            </div>

            {/* Blogs */}
            <LangLink
              href="/blogs"
              className={`h-full px-2.5 xl:px-3 flex items-center text-[12.5px] xl:text-[13px] font-semibold transition whitespace-nowrap ${
                isActivePath("/blogs")
                  ? "bg-black text-white"
                  : "text-slate-100 hover:bg-white/10"
              }`}
            >
              {t.nav.blogs}
            </LangLink>

            {/* Golden-Bordered Post Requirement CTA */}
            <button
              type="button"
              onClick={() =>
                openQuoteModal({
                  subject: isHi
                    ? "निर्माण रिक्वायरमेंट (वर्कर / मटेरियल / सेवा)"
                    : "Construction Requirement (Workers / Materials / Service)",
                })
              }
              className="mx-1 px-2.5 xl:px-3 py-1.5 border border-[#FFC928] text-[#FFC928] hover:bg-[#FFC928] hover:text-[#0B1E40] text-[12px] xl:text-[12.5px] font-bold transition whitespace-nowrap cursor-pointer"
            >
              {t.nav.postRequirement}
            </button>

            {/* Contact Us */}
            <div
              className="relative h-full flex items-center"
              onMouseEnter={() => setOpenDropdown("contact")}
            >
              <LangLink
                href="/contact"
                className={`h-full px-2.5 xl:px-3 flex items-center gap-0.5 text-[12.5px] xl:text-[13px] font-semibold transition whitespace-nowrap ${
                  isActivePath("/contact") || isActivePath("/privacy-policy")
                    ? "bg-black text-white"
                    : "text-slate-100 hover:bg-white/10"
                }`}
              >
                <span>{isHi ? "संपर्क" : "Contact Us"}</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-80" />
              </LangLink>
              {openDropdown === "contact" && (
                <div className="absolute top-full right-0 w-60 bg-white text-[#172B45] rounded-b-2xl shadow-2xl border border-slate-200 py-2 z-50">
                  <LangLink
                    href="/contact"
                    onClick={() => setOpenDropdown(null)}
                    className="block px-4 py-2 text-xs font-bold text-[#102B4E] hover:bg-orange-50 hover:text-[#F58220]"
                  >
                    {isHi ? "संपर्क करें (Contact Us)" : "Contact Us"}
                  </LangLink>
                  <a
                    href={`tel:+91${OFFICIAL_PHONE_RAW}`}
                    className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-[#16864A] hover:bg-emerald-50 border-b border-slate-100"
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                    {OFFICIAL_PHONE_DISPLAY}
                  </a>
                  <LangLink
                    href="/how-it-works"
                    onClick={() => setOpenDropdown(null)}
                    className="block px-4 py-2 text-xs font-semibold hover:bg-slate-50 hover:text-[#F58220]"
                  >
                    {t.nav.howItWorks}
                  </LangLink>
                  <LangLink
                    href="/for-dealers"
                    onClick={() => setOpenDropdown(null)}
                    className="block px-4 py-2 text-xs font-semibold hover:bg-slate-50 hover:text-[#F58220]"
                  >
                    {t.nav.forDealers}
                  </LangLink>
                  <LangLink
                    href="/privacy-policy"
                    onClick={() => setOpenDropdown(null)}
                    className="block px-4 py-2 text-xs font-semibold hover:bg-slate-50 hover:text-[#F58220]"
                  >
                    {isHi ? "गोपनीयता नीति" : "Privacy Policy"}
                  </LangLink>
                </div>
              )}
            </div>
          </nav>

          {/* Right: Payment Icon + EN/हिंदी + SIGN IN + SIGN UP */}
          <div className="flex items-center gap-1.5 shrink-0">
            {/* Compact Payment Icon Button */}
            <button
              type="button"
              onClick={openPaymentModal}
              aria-label={isHi ? "ऑनलाइन भुगतान करें" : "Online Payment"}
              title={isHi ? "पेमेंट करें (UPI / कार्ड)" : "Pay Now (UPI / Cards)"}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#16864A] hover:bg-emerald-600 text-white text-xs font-extrabold transition cursor-pointer shadow-xs"
            >
              <CreditCard className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{isHi ? "पेमेंट" : "Pay"}</span>
            </button>

            <button
              type="button"
              onClick={toggleLang}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full border border-white/25 bg-white/10 hover:bg-white/20 text-xs font-bold text-white transition cursor-pointer"
              title="Switch English / Hindi"
            >
              <Globe className="w-3.5 h-3.5 text-[#FFC928]" />
              <span>{lang === "en" ? "हिंदी" : "EN"}</span>
            </button>

            {verifiedPhone ? (
              <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-emerald-600/30 border border-emerald-400/50 text-xs font-bold text-emerald-200">
                <ShieldCheck className="w-3.5 h-3.5" />
                +91 {verifiedPhone.slice(0, 2)}••••{verifiedPhone.slice(-4)}
              </span>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => openAuthModal("login")}
                  className="hidden sm:inline-flex items-center px-3 py-1.5 rounded-xl bg-[#07152E] hover:bg-[#174A78] border border-white/15 text-[11.5px] xl:text-xs font-extrabold tracking-wide text-white transition cursor-pointer"
                >
                  {t.nav.signIn}
                </button>
                <button
                  type="button"
                  onClick={() => openAuthModal("register")}
                  className="hidden sm:inline-flex items-center px-3 py-1.5 rounded-xl bg-black hover:bg-[#F58220] border border-white/15 text-[11.5px] xl:text-xs font-extrabold tracking-wide text-white transition cursor-pointer"
                >
                  {t.nav.signUp}
                </button>
              </>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-xl bg-white/10 border border-white/20 text-white hover:bg-white/20 transition cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Drawer (< lg) */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#0B1E40] shadow-2xl animate-fade-in-up">
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-3.5">
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="flex-1 flex items-center gap-2 px-3 py-2 rounded-xl bg-white/10 border border-white/15">
                <MapPin className="w-4 h-4 text-[#FFC928] shrink-0" />
                <select
                  aria-label="Select NCR Location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="bg-transparent text-xs font-bold text-white w-full outline-none"
                >
                  {ALL_NCR_LOCATIONS.map((loc) => (
                    <option key={loc.label} value={loc.label} className="text-[#102B4E]">
                      {loc.label}
                    </option>
                  ))}
                </select>
              </div>
              <button
                type="button"
                onClick={detectMyLocation}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 text-[#FFC928] text-xs font-bold border border-white/15"
              >
                <Crosshair className="w-3.5 h-3.5" />
                {detectingLocation ? t.hero.detecting : t.hero.detectLocation}
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {[
                { href: "/", label: t.nav.home },
                { href: "/services", label: t.nav.services },
                { href: "/workers", label: isHi ? "वर्कर" : "Workers" },
                { href: "/ncr/delhi", label: isHi ? "क्षेत्र / शहर" : "Areas" },
                { href: "/materials", label: t.nav.materials },
                { href: "/blogs", label: t.nav.blogs },
                { href: "/rentals", label: t.nav.rentals },
                { href: "/contact", label: isHi ? "संपर्क करें" : "Contact Us" },
                { href: "/privacy-policy", label: isHi ? "गोपनीयता नीति" : "Privacy Policy" },
              ].map((item) => (
                <LangLink
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3 py-2 rounded-xl text-xs font-bold border transition ${
                    isActivePath(item.href)
                      ? "bg-black text-[#FFC928] border-[#FFC928]/60"
                      : "bg-white/5 text-white border-white/10 hover:bg-white/15"
                  }`}
                >
                  {item.label}
                </LangLink>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openPaymentModal();
                }}
                className="w-full py-2.5 rounded-xl bg-[#16864A] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5"
              >
                <CreditCard className="w-4 h-4" />
                {isHi ? "ऑनलाइन भुगतान करें (UPI / कार्ड)" : "Pay Online (UPI / Cards)"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openQuoteModal({
                    subject: isHi
                      ? "निर्माण रिक्वायरमेंट (वर्कर / मटेरियल / सेवा)"
                      : "Construction Requirement",
                  });
                }}
                className="w-full py-2.5 rounded-xl border border-[#FFC928] text-[#FFC928] text-xs font-extrabold"
              >
                {t.nav.postRequirement}
              </button>
              {!verifiedPhone && (
                <div className="flex sm:hidden gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      openAuthModal("login");
                    }}
                    className="flex-1 py-2 rounded-xl bg-[#07152E] border border-white/20 text-xs font-bold text-white"
                  >
                    {t.nav.signIn}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      openAuthModal("register");
                    }}
                    className="flex-1 py-2 rounded-xl bg-black border border-white/20 text-xs font-bold text-white"
                  >
                    {t.nav.signUp}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
