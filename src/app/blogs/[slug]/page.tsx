import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, User, ArrowRight } from "lucide-react";
import { BLOG_POSTS } from "@/data/blogs";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: "Construction Blog | WorkerSathi.com" };
  return {
    title: { absolute: `${post.title} | WorkerSathi.com` },
    description: post.excerpt,
    alternates: { canonical: `https://workersathi.com/blogs/${post.slug}` },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    author: { "@type": "Organization", name: "WorkerSathi.com" },
    publisher: { "@type": "Organization", name: "WorkerSathi.com" },
  };

  return (
    <article className="pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <div className="bg-[#102B4E] text-white py-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-4">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FFC928] hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to All Blogs
          </Link>
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-[#F58220] text-white text-xs font-bold">
              {post.category}
            </span>
          </div>
          <h1 className="font-heading text-2xl sm:text-4xl font-extrabold leading-tight">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300 font-semibold">
            <span className="inline-flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-[#FFC928]" />
              {post.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#FFC928]" />
              {post.publishedAt}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#FFC928]" />
              {post.readTime}
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 -mt-6">
        <div className="relative h-64 sm:h-80 w-full rounded-3xl overflow-hidden shadow-xl border-4 border-white bg-[#102B4E]">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            priority
            sizes="(max-width: 896px) 100vw, 896px"
            className="object-cover"
          />
        </div>

        <div className="mt-8 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-2xs space-y-6">
          <p className="text-base sm:text-lg font-semibold text-[#102B4E] leading-relaxed border-l-4 border-[#F58220] pl-4">
            {post.excerpt}
          </p>

          {post.sections.map((sec) => (
            <section key={sec.heading} className="space-y-2">
              <h2 className="font-heading text-xl font-extrabold text-[#102B4E]">
                {sec.heading}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {sec.body}
              </p>
            </section>
          ))}

          {/* Tags */}
          <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full bg-[#F5F7FA] text-xs font-semibold text-slate-600"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Conversion CTA */}
        <div className="mt-8 rounded-3xl bg-gradient-to-r from-[#102B4E] to-[#174A78] text-white p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-heading font-extrabold text-xl">
              Need Verified Workers or Material Quotes in Delhi NCR?
            </h3>
            <p className="text-xs sm:text-sm text-slate-200 mt-1">
              Book Aadhaar + OTP-verified professionals within 5 km on WorkerSathi.com.
            </p>
          </div>
          <Link
            href="/workers"
            className="px-5 py-3 rounded-xl bg-[#F58220] hover:bg-[#E07010] text-white text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 shrink-0"
          >
            Find Workers Now <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Related Articles */}
        <div className="mt-10">
          <h3 className="font-heading font-extrabold text-xl text-[#102B4E] mb-4">
            More Construction Guides
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                href={`/blogs/${rel.slug}`}
                className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-[#F58220] transition block"
              >
                <span className="text-[11px] font-bold text-[#F58220]">
                  {rel.category}
                </span>
                <h4 className="font-heading font-bold text-base text-[#102B4E] mt-1">
                  {rel.title}
                </h4>
                <p className="text-xs text-slate-500 mt-1.5 line-clamp-2">
                  {rel.excerpt}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
