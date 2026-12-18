"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Calendar, Clock, ArrowRight, Search, BookOpen, Sparkles } from "lucide-react";
import { BLOG_POSTS, BlogPost } from "@/data/blogs";
import { LangLink } from "@/components/LangLink";
import { useMarketplace } from "@/context/MarketplaceContext";

const CATEGORIES: Array<"All" | BlogPost["category"]> = [
  "All",
  "Construction Cost",
  "Building Materials",
  "Hiring Guides",
  "NCR Tips & Rules",
];

export default function BlogsPage() {
  const { lang } = useMarketplace();
  const isHi = lang === "hi";
  const [selectedCat, setSelectedCat] = useState<"All" | BlogPost["category"]>("All");
  const [query, setQuery] = useState("");

  const filtered = BLOG_POSTS.filter((post) => {
    if (selectedCat !== "All" && post.category !== selectedCat) return false;
    if (query.trim()) {
      const q = query.toLowerCase();
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    }
    return true;
  });

  return (
    <div className="pb-16">
      {/* Blogs Hero */}
      <section className="bg-gradient-to-r from-[#102B4E] to-[#174A78] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFC928] text-[#102B4E] text-xs font-extrabold mb-3">
              <BookOpen className="w-3.5 h-3.5" />
              {isHi ? "WorkerSathi नॉलेज हब • दिल्ली एनसीआर" : "WorkerSathi Knowledge Hub • Delhi NCR"}
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl font-extrabold">
              {isHi
                ? "निर्माण ब्लॉग्स, कॉस्ट गाइड और दिल्ली एनसीआर टिप्स"
                : "Construction Blogs, Cost Guides & NCR Market Insights"}
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-slate-200 max-w-2xl">
              {isHi
                ? "मकान निर्माण खर्च, असली सीमेंट व टीएमटी सरिया की पहचान, सत्यापित मिस्त्री बुकिंग और वाटरप्रूफिंग से जुड़े उपयोगी लेख पढ़ें।"
                : "Expert articles on house construction budgets, genuine cement & TMT steel selection, verified worker hiring, and waterproofing across Delhi, Gurugram, Noida, Ghaziabad & Faridabad."}
            </p>
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search construction articles..."
              className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-white text-[#172B45] text-sm outline-none"
            />
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        {/* Category Filters */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCat(cat)}
              className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                selectedCat === cat
                  ? "bg-[#F58220] text-white shadow-xs"
                  : "bg-white border border-slate-200 text-slate-700 hover:border-[#102B4E]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Blog Grid */}
        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">
            <h2 className="font-heading font-bold text-lg text-[#102B4E]">
              No blog posts matched your search
            </h2>
            <button
              type="button"
              onClick={() => {
                setSelectedCat("All");
                setQuery("");
              }}
              className="mt-3 px-4 py-2 rounded-xl bg-[#F58220] text-white text-xs font-bold cursor-pointer"
            >
              Show All Blogs
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((post) => (
              <article
                key={post.slug}
                className="group bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-2xs hover:shadow-xl hover:border-[#F58220] transition flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-52 w-full bg-[#102B4E] overflow-hidden">
                    <Image
                      src={post.coverImage}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover group-hover:scale-105 transition duration-500"
                    />
                    <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#102B4E]/90 text-[#FFC928] text-xs font-bold backdrop-blur-xs">
                      {post.category}
                    </span>
                  </div>

                  <div className="p-6">
                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 font-semibold">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-[#F58220]" />
                        {post.publishedAt}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#174A78]" />
                        {post.readTime}
                      </span>
                    </div>

                    <h2 className="font-heading font-extrabold text-lg sm:text-xl text-[#102B4E] group-hover:text-[#F58220] mt-2.5 leading-snug transition">
                      <LangLink href={`/blogs/${post.slug}`}>{post.title}</LangLink>
                    </h2>

                    <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {post.excerpt}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-lg bg-[#F5F7FA] text-slate-600 text-[11px] font-semibold"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-500">
                    By {post.author}
                  </span>
                  <LangLink
                    href={`/blogs/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#F58220] hover:text-[#102B4E] transition"
                  >
                    {isHi ? "पूरा लेख पढ़ें" : "Read Full Guide"}{" "}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </LangLink>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Future Blog Publishing Ready Banner */}
        <div className="rounded-3xl bg-white border border-dashed border-slate-300 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#F58220] flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-base text-[#102B4E]">
                Ready for Regular Blog Publishing
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                New articles added to <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">src/data/blogs.ts</code> automatically generate SEO pages, meta tags, and XML sitemap entries.
              </p>
            </div>
          </div>
          <LangLink
            href="/services"
            className="px-4 py-2.5 rounded-xl bg-[#102B4E] text-white text-xs font-bold whitespace-nowrap"
          >
            {isHi ? "सभी सेवाएं देखें →" : "Explore All Services →"}
          </LangLink>
        </div>
      </div>
    </div>
  );
}
