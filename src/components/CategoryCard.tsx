"use client";

import React from "react";
import {
  Blocks,
  HardHat,
  Users,
  Zap,
  Wrench,
  Hammer,
  Paintbrush,
  LayoutGrid,
  Layers,
  Flame,
  Box,
  Ruler,
  ClipboardCheck,
  Settings,
} from "lucide-react";
import { WorkerCategory } from "@/data/marketplace";
import { useMarketplace } from "@/context/MarketplaceContext";
import { LangLink } from "./LangLink";

const ICON_MAP: Record<
  string,
  React.ComponentType<{ className?: string; style?: React.CSSProperties }>
> = {
  brick: Blocks,
  hardhat: HardHat,
  users: Users,
  zap: Zap,
  wrench: Wrench,
  hammer: Hammer,
  paintbrush: Paintbrush,
  grid: LayoutGrid,
  layers: Layers,
  flame: Flame,
  box: Box,
  ruler: Ruler,
  clipboard: ClipboardCheck,
  settings: Settings,
};

interface CategoryCardProps {
  category: WorkerCategory;
}

export function CategoryCard({ category }: CategoryCardProps) {
  const { lang, t } = useMarketplace();
  const Icon = ICON_MAP[category.iconKey] || HardHat;

  return (
    <LangLink
      href={`/workers?category=${category.slug}`}
      className="group bg-white rounded-xl border border-slate-200 p-2.5 sm:p-3 shadow-2xs hover:shadow-md hover:border-[#F58220] hover:-translate-y-0.5 transition-all duration-150 flex items-center gap-2.5"
    >
      <div
        className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
        style={{ backgroundColor: `${category.accentColor}16` }}
      >
        <Icon className="w-4 h-4" style={{ color: category.accentColor }} />
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="font-heading font-bold text-[12px] sm:text-[12.5px] text-[#102B4E] group-hover:text-[#F58220] transition leading-tight">
          {lang === "hi" ? category.nameHi : category.name}
        </h3>
        <div className="text-[10.5px] font-semibold text-slate-500 mt-0.5">
          {category.activeCount}+ {t.workerCard.activeLabel}
        </div>
      </div>
    </LangLink>
  );
}
