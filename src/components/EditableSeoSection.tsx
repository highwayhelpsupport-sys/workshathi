"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import {
  HOMEPAGE_SEO_CONTENT,
  MARKETPLACE_FAQS,
  EditableContentBlock,
  FAQItem,
} from "@/data/seoContent";
import { useMarketplace } from "@/context/MarketplaceContext";

interface EditableSeoSectionProps {
  content?: EditableContentBlock;
  faqs?: FAQItem[];
}

/**
 * Clean, Non-Grid Editorial SEO Content & FAQ Section.
 * Designed for comfortable reading without heavy card grids, and fully bilingual (EN / हिंदी).
 */
export function EditableSeoSection({
  content = HOMEPAGE_SEO_CONTENT,
  faqs = MARKETPLACE_FAQS,
}: EditableSeoSectionProps) {
  const { lang } = useMarketplace();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const isHi = lang === "hi";
  const badge = isHi ? content.badgeHi : content.badge;
  const heading = isHi ? content.headingHi : content.heading;
  const summary = isHi ? content.summaryHi : content.summary;
  const paragraphs = isHi ? content.paragraphsHi : content.paragraphs;
  const keywords = isHi ? content.keywordsHi : content.keywords;

  return (
    <section className="bg-white border-t border-slate-200 py-12 sm:py-14">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Clean Editorial Content Block (No Card Grids!) */}
        <article className="space-y-4">
          <div className="text-xs font-extrabold uppercase tracking-wider text-[#F58220]">
            {badge}
          </div>
          <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-[#102B4E] leading-snug">
            {heading}
          </h2>
          <p className="text-sm sm:text-base font-medium text-[#172B45] leading-relaxed">
            {summary}
          </p>

          <div className="space-y-3.5 pt-1 text-sm text-slate-600 leading-relaxed">
            {paragraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          {/* Simple Inline Topic Tags */}
          <div className="pt-3 flex flex-wrap items-center gap-2">
            {keywords.map((kw) => (
              <span
                key={kw}
                className="px-3 py-1 rounded-full bg-[#F5F7FA] border border-slate-200 text-xs font-medium text-slate-600"
              >
                {kw}
              </span>
            ))}
          </div>
        </article>

        {/* Clean Single-Column Compact FAQ Accordion */}
        <div className="pt-8 border-t border-slate-200">
          <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-[#102B4E] mb-4">
            {isHi ? "अक्सर पूछे जाने वाले सवाल (FAQs)" : "Frequently Asked Questions"}
          </h2>

          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              const q = isHi ? item.questionHi : item.question;
              const a = isHi ? item.answerHi : item.answer;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full py-4 flex items-center justify-between gap-4 text-left cursor-pointer hover:text-[#F58220] transition"
                  >
                    <span className="font-heading font-bold text-sm sm:text-base text-[#102B4E]">
                      {q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#F58220] shrink-0 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
