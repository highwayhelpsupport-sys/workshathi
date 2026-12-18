"use client";

import React from "react";
import Link from "next/link";
import { MapPin, PhoneCall, Mail, ShieldCheck, CreditCard } from "lucide-react";
import { Logo } from "./Logo";
import { LangLink } from "./LangLink";
import { useMarketplace } from "@/context/MarketplaceContext";
import { NCR_CITIES } from "@/data/ncrData";
import { WORKER_CATEGORIES } from "@/data/marketplace";
import { BLOG_POSTS } from "@/data/blogs";
import { OFFICIAL_PHONE_DISPLAY, OFFICIAL_PHONE_RAW } from "./FloatingWhatsApp";

export function Footer() {
  const { lang, t, openPaymentModal } = useMarketplace();
  const isHi = lang === "hi";

  return (
    <footer className="bg-[#0B1E40] text-slate-300 pb-24 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-7">
          {/* 1. Brand Column */}
          <div className="lg:col-span-3 space-y-4">
            <Logo dark />
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {t.tagline}
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/10 text-[#FFC928] text-xs font-semibold">
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              <span>{t.footer.servingBadge}</span>
            </div>
            <div className="space-y-1.5 pt-1 text-xs">
              <a
                href={`tel:+91${OFFICIAL_PHONE_RAW}`}
                className="flex items-center gap-2 text-white font-bold hover:text-[#FFC928]"
              >
                <PhoneCall className="w-3.5 h-3.5 text-[#F58220] shrink-0" />
                <span>{OFFICIAL_PHONE_DISPLAY} (7 AM – 9 PM)</span>
              </a>
              <div className="flex items-center gap-2 text-slate-200">
                <Mail className="w-3.5 h-3.5 text-[#F58220] shrink-0" />
                <span>support@workersathi.com</span>
              </div>
              <div className="flex items-center gap-2 text-emerald-400 font-semibold pt-1">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>{t.footer.otpBadge}</span>
              </div>
              {/* Social Media Links in Footer */}
              <div className="flex items-center gap-2 pt-2">
                <a
                  href="https://www.youtube.com/@workersathi"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#FF0000] text-white flex items-center justify-center transition"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.56A3.02 3.02 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14c1.88.56 9.38.56 9.38.56s7.5 0 9.38-.56a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8zM9.6 15.6V8.4l6.27 3.6-6.27 3.6z" />
                  </svg>
                </a>
                <a
                  href="https://www.facebook.com/workersathi"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#1877F2] text-white flex items-center justify-center transition"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M22.675 0H1.325C.593 0 0 .593 0 1.325v21.351C0 23.407.593 24 1.325 24H12.82v-9.294H9.692V11.08h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.626h-3.12V24h6.116c.73 0 1.323-.593 1.323-1.325V1.325C24 .593 23.407 0 22.675 0z" />
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/workersathi"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#E4405F] text-white flex items-center justify-center transition"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* 2. Quick Links (All Core Pages + Contact & Privacy Policy) */}
          <div className="lg:col-span-2">
            <h4 className="font-heading font-bold text-white text-sm mb-3.5">
              {t.footer.quickLinks}
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li><LangLink href="/" className="hover:text-[#FFC928] transition">{t.nav.home}</LangLink></li>
              <li><LangLink href="/services" className="hover:text-[#FFC928] transition">{t.nav.allServices}</LangLink></li>
              <li><LangLink href="/workers" className="hover:text-[#FFC928] transition">{t.nav.findWorkers}</LangLink></li>
              <li><LangLink href="/materials" className="hover:text-[#FFC928] transition">{t.nav.materials}</LangLink></li>
              <li><LangLink href="/rentals" className="hover:text-[#FFC928] transition">{t.nav.rentals}</LangLink></li>
              <li><LangLink href="/blogs" className="hover:text-[#FFC928] transition">{t.nav.blogs}</LangLink></li>
              <li><LangLink href="/how-it-works" className="hover:text-[#FFC928] transition">{t.nav.howItWorks}</LangLink></li>
              <li><LangLink href="/for-dealers" className="hover:text-[#FFC928] transition">{t.nav.forDealers}</LangLink></li>
              <li><LangLink href="/founder" className="hover:text-[#FFC928] transition">{isHi ? "फाउंडर: दीक्षा दुबे" : "Founder: Diksha Dubey"}</LangLink></li>
              <li><LangLink href="/contact" className="hover:text-[#FFC928] transition">{isHi ? "संपर्क करें" : "Contact Us"}</LangLink></li>
              <li><LangLink href="/privacy-policy" className="hover:text-[#FFC928] transition">{isHi ? "गोपनीयता नीति" : "Privacy Policy"}</LangLink></li>
            </ul>
          </div>

          {/* 3. Worker Services */}
          <div className="lg:col-span-2">
            <h4 className="font-heading font-bold text-white text-sm mb-3.5">
              {t.footer.workerServices}
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              {WORKER_CATEGORIES.slice(0, 8).map((cat) => (
                <li key={cat.slug}>
                  <LangLink
                    href={`/workers?category=${cat.slug}`}
                    className="hover:text-[#FFC928] transition"
                  >
                    {isHi ? cat.nameHi : cat.name}
                  </LangLink>
                </li>
              ))}
            </ul>
          </div>

          {/* 4. All 8 Delhi NCR City Pages */}
          <div className="lg:col-span-3">
            <h4 className="font-heading font-bold text-white text-sm mb-3.5">
              {t.footer.ncrCities}
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              {NCR_CITIES.map((city) => (
                <li key={city.slug}>
                  <LangLink
                    href={`/ncr/${city.slug}`}
                    className="hover:text-[#FFC928] transition"
                  >
                    {isHi ? city.nameHi : city.name}
                  </LangLink>
                </li>
              ))}
            </ul>
          </div>

          {/* 5. Latest Blogs */}
          <div className="lg:col-span-2">
            <h4 className="font-heading font-bold text-white text-sm mb-3.5">
              {t.footer.latestBlogs}
            </h4>
            <ul className="space-y-2.5 text-xs">
              {BLOG_POSTS.map((post) => (
                <li key={post.slug}>
                  <LangLink
                    href={`/blogs/${post.slug}`}
                    className="hover:text-[#FFC928] transition line-clamp-2 leading-snug"
                  >
                    {post.title}
                  </LangLink>
                </li>
              ))}
              <li className="pt-1">
                <LangLink
                  href="/blogs"
                  className="text-[#FFC928] font-bold hover:underline"
                >
                  {t.footer.readAllBlogs}
                </LangLink>
              </li>
            </ul>
          </div>
        </div>

        {/* Accepted Payments & Bottom Bar */}
        <div className="mt-10 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-bold text-white inline-flex items-center gap-1.5">
              <CreditCard className="w-4 h-4 text-[#FFC928]" />
              {isHi ? "स्वीकृत भुगतान:" : "Secure Payments:"}
            </span>
            {["UPI", "GPay", "PhonePe", "Paytm", "Visa / RuPay", "NetBanking"].map((m) => (
              <span
                key={m}
                className="px-2.5 py-1 rounded-md bg-white/10 border border-white/10 text-[11px] font-bold text-slate-200"
              >
                {m}
              </span>
            ))}
          </div>
          <button
            type="button"
            onClick={openPaymentModal}
            className="px-3.5 py-1.5 rounded-lg bg-[#16864A] hover:bg-emerald-600 text-white text-xs font-extrabold transition cursor-pointer"
          >
            {isHi ? "ऑनलाइन पेमेंट करें →" : "Pay Online →"}
          </button>
        </div>

        <div className="mt-5 pt-5 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} {t.footer.copyright}</p>
          <div className="flex flex-wrap items-center gap-4">
            <LangLink href="/founder" className="hover:text-white transition">
              {isHi ? "फाउंडर" : "Founder"}
            </LangLink>
            <LangLink href="/contact" className="hover:text-white transition">
              {isHi ? "संपर्क करें" : "Contact Us"}
            </LangLink>
            <LangLink href="/privacy-policy" className="hover:text-white transition">
              {isHi ? "गोपनीयता नीति" : "Privacy Policy"}
            </LangLink>
            <LangLink href="/services" className="hover:text-white transition">
              {t.nav.services}
            </LangLink>
            <LangLink href="/blogs" className="hover:text-white transition">
              {t.nav.blogs}
            </LangLink>
            <Link href="/sitemap.xml" className="hover:text-white transition">
              {t.footer.sitemap}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
