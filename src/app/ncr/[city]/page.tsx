import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, ShieldCheck, ArrowRight, Building2, Radar } from "lucide-react";
import { NCR_CITIES } from "@/data/ncrData";
import { WORKERS, MATERIALS, WORKER_CATEGORIES } from "@/data/marketplace";
import { WorkerCard } from "@/components/WorkerCard";
import { CategoryCard } from "@/components/CategoryCard";
import { EditableSeoSection } from "@/components/EditableSeoSection";

export function generateStaticParams() {
  return NCR_CITIES.map((city) => ({ city: city.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}): Promise<Metadata> {
  const { city } = await params;
  const info = NCR_CITIES.find((c) => c.slug === city);
  if (!info) return { title: "Delhi NCR Construction Marketplace | WorkerSathi.com" };
  return {
    title: { absolute: info.seoTitle },
    description: info.seoDescription,
    alternates: { canonical: `https://workersathi.com/ncr/${info.slug}` },
  };
}

export default async function CityLandingPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city } = await params;
  const info = NCR_CITIES.find((c) => c.slug === city);
  if (!info) notFound();

  const cityWorkers = WORKERS.filter((w) => w.citySlug === info.slug);
  const displayWorkers =
    cityWorkers.length >= 3
      ? cityWorkers
      : [...cityWorkers, ...WORKERS.filter((w) => w.citySlug !== info.slug)].slice(0, 6);

  const citySeoContent = {
    id: `seo-${info.slug}`,
    badge: `${info.name} Local Construction Guide`,
    badgeHi: `${info.nameHi} स्थानीय निर्माण गाइड`,
    heading: `Verified Construction Workers, Material Dealers & Machinery in ${info.name}`,
    headingHi: `${info.nameHi} में सत्यापित निर्माण वर्कर, मटेरियल डीलर और मशीनरी`,
    summary: info.heroSummary,
    summaryHi: `${info.nameHi} के प्रमुख क्षेत्रों में 5 किमी के भीतर आधार व OTP सत्यापित कारीगर, GST मटेरियल डीलर और कंस्ट्रक्शन मशीनरी तुरंत उपलब्ध।`,
    paragraphs: [
      info.localInsights,
      `Every customer booking and material enquiry in ${info.name} is secured with mandatory 4-digit Mobile OTP verification. Hire Aadhaar-verified Masons, Electricians, Plumbers, Carpenters, Tile Workers, POP Teams, Welders, Shuttering & Bar Benders within 5 km of ${info.popularAreas.slice(0, 4).join(", ")}.`,
      `Need bulk Cement (UltraTech, ACC, Ambuja), TMT Steel Fe 550D, Badarpur Sand, AAC Blocks, or JCB/Mixer rentals in ${info.name}? Submit one OTP-verified quote request to receive competitive GST-billed offers from verified ${info.state} suppliers.`,
    ],
    paragraphsHi: [
      `${info.nameHi} में मकान निर्माण, फ्लोर रेनोवेशन या कमर्शियल प्रोजेक्ट के लिए अब लेबर चौक जाने की ज़रूरत नहीं। WorkerSathi.com पर 5 किमी के अंदर सत्यापित मिस्त्री, हेल्पर, इलेक्ट्रीशियन, प्लंबर, कारपेंटर, टाइल व पीओपी कारीगर तुरंत बुक करें।`,
      `हर बुकिंग और मटेरियल कोटेशन 4-अंकों के मोबाइल OTP से सत्यापित होता है, जिससे आपको सीमेंट, टीएमटी सरिया, बदरपुर रेत, ईंटें और जेसीबी/शटरिंग किराए के सही लोकल रेट मिलते हैं।`,
    ],
    keywords: [
      `Construction Workers in ${info.name}`,
      `Hire Mistri ${info.name}`,
      `Building Material Dealers ${info.name}`,
      `JCB & Shuttering Rental ${info.name}`,
    ],
    keywordsHi: [
      `${info.nameHi} निर्माण वर्कर`,
      `${info.nameHi} मिस्त्री बुक करें`,
      `${info.nameHi} बिल्डिंग मटेरियल डीलर`,
      `${info.nameHi} मशीनरी किराया`,
    ],
  };

  return (
    <div>
      {/* City Hero */}
      <section className="bg-gradient-to-r from-[#102B4E] to-[#174A78] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFC928] text-[#102B4E] font-extrabold">
              <Radar className="w-3.5 h-3.5" />
              5 km Hyperlocal Coverage • {info.zone}
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/10 text-emerald-300 font-bold">
              <ShieldCheck className="w-3.5 h-3.5" />
              100% Mobile OTP Verified
            </span>
          </div>

          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold max-w-4xl leading-tight">
            Trusted Construction Workers &amp; Material Dealers in {info.name}
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-3xl leading-relaxed">
            {info.heroSummary}
          </p>

          {/* City Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl pt-2">
            <div className="p-3.5 rounded-2xl bg-white/10 border border-white/15">
              <div className="text-xl font-heading font-extrabold text-[#FFC928]">
                {info.activeWorkers}+
              </div>
              <div className="text-xs text-slate-200">Verified Workers</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-white/10 border border-white/15">
              <div className="text-xl font-heading font-extrabold text-[#FFC928]">
                {info.verifiedDealers}+
              </div>
              <div className="text-xs text-slate-200">GST Material Dealers</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-white/10 border border-white/15">
              <div className="text-xl font-heading font-extrabold text-emerald-300">
                ~{info.avgArrivalMins} mins
              </div>
              <div className="text-xs text-slate-200">Avg. Response Time</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-white/10 border border-white/15">
              <div className="text-xl font-heading font-extrabold text-white">
                14 Trades
              </div>
              <div className="text-xs text-slate-200">All Construction Skills</div>
            </div>
          </div>

          {/* Popular Localities */}
          <div className="flex flex-wrap items-center gap-2 pt-2">
            <span className="text-xs font-bold text-slate-300 inline-flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#F58220]" />
              Active Sectors &amp; Hubs:
            </span>
            {info.popularAreas.map((area) => (
              <span
                key={area}
                className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-white"
              >
                {area}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* City Workers */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#102B4E]">
              Top Verified Construction Workers Serving {info.name}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Click Verify &amp; Book to connect via instant 4-digit Mobile OTP.
            </p>
          </div>
          <Link
            href={`/workers?city=${info.slug}`}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F58220] text-white text-xs sm:text-sm font-bold"
          >
            All {info.name} Workers <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {displayWorkers.map((worker) => (
            <WorkerCard key={worker.id} worker={worker} />
          ))}
        </div>
      </section>

      {/* Trade Categories */}
      <section className="bg-white border-y border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-extrabold text-[#102B4E] mb-6">
            Hire Any Construction Trade in {info.name}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
            {WORKER_CATEGORIES.slice(0, 10).map((cat) => (
              <CategoryCard key={cat.slug} category={cat} />
            ))}
          </div>
        </div>
      </section>

      {/* Nearby Material Dealers */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between gap-3 mb-6">
          <h2 className="font-heading text-2xl font-extrabold text-[#102B4E]">
            Verified Material Dealers Supplying {info.name}
          </h2>
          <Link
            href="/materials"
            className="text-xs sm:text-sm font-bold text-[#F58220] hover:underline"
          >
            View All Materials →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {MATERIALS.slice(0, 3).map((m) => (
            <div
              key={m.id}
              className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs"
            >
              <div className="text-xs font-bold text-[#16864A] flex items-center gap-1">
                <Building2 className="w-3.5 h-3.5" />
                {m.dealerName}
              </div>
              <h3 className="font-heading font-bold text-base text-[#102B4E] mt-2">
                {m.name}
              </h3>
              <div className="text-lg font-extrabold text-[#F58220] mt-2">
                {m.priceRange}{" "}
                <span className="text-xs font-medium text-slate-500">
                  {m.unit}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Brands: {m.brands.join(", ")}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Editable City SEO Content */}
      <EditableSeoSection content={citySeoContent} />

      {/* Explore Other NCR Cities */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h3 className="font-heading font-bold text-base text-[#102B4E] mb-3">
          Also Serving Nearby Delhi NCR Cities:
        </h3>
        <div className="flex flex-wrap gap-2">
          {NCR_CITIES.filter((c) => c.slug !== info.slug).map((other) => (
            <Link
              key={other.slug}
              href={`/ncr/${other.slug}`}
              className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:border-[#F58220] text-xs font-bold text-[#102B4E] transition"
            >
              {other.name} →
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
