"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { Home, HardHat, Package, Wrench, BookOpen } from "lucide-react";
import { useMarketplace } from "@/context/MarketplaceContext";
import { LangLink } from "./LangLink";

export function MobileBottomNav() {
  const pathname = usePathname();
  const { lang } = useMarketplace();
  const isHi = lang === "hi";

  const items = [
    { href: "/", label: isHi ? "होम" : "Home", icon: Home },
    { href: "/services", label: isHi ? "सेवाएं" : "Services", icon: Wrench },
    { href: "/workers", label: isHi ? "वर्कर" : "Workers", icon: HardHat },
    { href: "/materials", label: isHi ? "मटेरियल" : "Materials", icon: Package },
    { href: "/blogs", label: isHi ? "ब्लॉग्स" : "Blogs", icon: BookOpen },
  ];

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-[0_-4px_16px_rgba(16,43,78,0.08)]"
    >
      <div className="grid grid-cols-5 h-16">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);
          return (
            <LangLink
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center gap-1 text-[11px] font-semibold transition ${
                isActive ? "text-[#F58220]" : "text-slate-500"
              }`}
            >
              <Icon
                className={`w-5 h-5 ${
                  isActive ? "text-[#F58220] stroke-[2.4]" : "text-slate-500"
                }`}
              />
              <span>{item.label}</span>
            </LangLink>
          );
        })}
      </div>
    </nav>
  );
}
