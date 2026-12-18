/**
 * WORKERSATHI.COM BLOGS DATABASE (EASY TO ADD NEW BLOGS ONE BY ONE)
 * -----------------------------------------------------------------
 * To publish a new blog post later, simply add a new object at the top
 * of the BLOG_POSTS array below. Next.js will automatically render it on
 * /blogs, /blogs/[slug], and include it in /sitemap.xml for Google SEO!
 */

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: "Construction Cost" | "Building Materials" | "Hiring Guides" | "NCR Tips & Rules";
  publishedAt: string;
  readTime: string;
  author: string;
  coverImage: string;
  tags: string[];
  sections: {
    heading: string;
    body: string;
  }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "house-construction-cost-delhi-ncr-2026",
    title: "House Construction Cost in Delhi NCR (2026): Per Sq.Ft Breakdown for Delhi, Gurugram & Noida",
    excerpt:
      "Planning to build a kothi or builder floor in Delhi, Gurugram, Noida, Ghaziabad, or Faridabad? Here is the exact material + labour cost breakdown per sq.ft.",
    category: "Construction Cost",
    publishedAt: "December 2026",
    readTime: "6 min read",
    author: "WorkerSathi Civil Engineering Desk",
    coverImage: "/images/hero-construction.jpg",
    tags: ["Delhi NCR Cost", "Gurugram Builder Floor", "BOQ Guide", "Noida Construction"],
    sections: [
      {
        heading: "1. Average Construction Cost Per Sq.Ft Across Delhi NCR",
        body: "In 2026, residential construction costs in Delhi, Gurugram, Noida, Ghaziabad, and Faridabad typically range from ₹1,650/sq.ft for budget core structures to ₹1,950/sq.ft for standard branded construction (UltraTech/ACC cement, Tata Tiscon TMT, Kajaria tiles) and ₹2,450+/sq.ft for luxury finishes.",
      },
      {
        heading: "2. Material vs Labour Split (70:30 Rule)",
        body: "Roughly 68% to 72% of your budget goes toward building materials (Cement, Fe 550D TMT steel, washed Badarpur sand, AAC blocks/bricks, electrical, plumbing & tiles), while 28% to 32% covers skilled workforce including Mistri, Helpers, Shuttering, Bar Benders, Electricians, Plumbers, and Painters.",
      },
      {
        heading: "3. How to Save 8–12% Without Compromising Strength",
        body: "Compare 3–5 GST-verified local NCR dealers before locking cement & TMT steel rates, hire Aadhaar-verified workers within a 5 km radius to avoid daily attendance delays, and use a clear stage-wise BOQ estimate.",
      },
    ],
  },
  {
    slug: "how-to-check-genuine-cement-tmt-steel-ncr",
    title: "How to Check Genuine Cement & Fe 550D TMT Steel Before Unloading at Your Site",
    excerpt:
      "Avoid duplicate bags and underweight steel bundles. Use this 5-point on-site inspection checklist before paying any material supplier in Delhi NCR.",
    category: "Building Materials",
    publishedAt: "December 2026",
    readTime: "5 min read",
    author: "WorkerSathi Quality Team",
    coverImage: "/images/worker-supervisor.jpg",
    tags: ["TMT Steel Fe 550D", "OPC vs PPC Cement", "GST Dealers NCR"],
    sections: [
      {
        heading: "1. Check Manufacturing Week & ISI Mark on Cement Bags",
        body: "Cement loses up to 20% strength if stored for more than 90 days. Always verify the Week/Year stamp printed on the side of every UltraTech, ACC, or Ambuja bag and ensure there are no hardened lumps inside.",
      },
      {
        heading: "2. Verify Weighbridge Slip & Brand Embossing on TMT Bars",
        body: "Always insist on a computerized dharam-kanta (weighbridge) slip along with the dealer's GST invoice. Check embossed brand markings (Tata Tiscon, JSW, Jindal) and grade 'Fe 550D' cleanly stamped every meter along the rib.",
      },
      {
        heading: "3. Test Badarpur Sand Silt Content in 2 Minutes",
        body: "Drop a handful of washed Badarpur sand into a clear glass of water, shake well, and let it settle. If clay/silt exceeds 8% at the top layer, reject the dumper to prevent future wall plaster cracks.",
      },
    ],
  },
  {
    slug: "hire-verified-mistri-vs-labour-chowk-delhi-ncr",
    title: "Verified Construction Workers vs Labour Chowk: 6 Reasons NCR Homeowners Switch",
    excerpt:
      "Why hiring Aadhaar & OTP-verified local workers within 5 km saves project timelines, eliminates dropouts, and guarantees cleaner site execution.",
    category: "Hiring Guides",
    publishedAt: "December 2026",
    readTime: "4 min read",
    author: "WorkerSathi Marketplace Experts",
    coverImage: "/images/worker-mason.jpg",
    tags: ["Hire Mistri", "Verified Labour", "5 km Search", "OTP Verification"],
    sections: [
      {
        heading: "1. Zero Early-Morning Chowk Uncertainty",
        body: "Visiting a labour chowk at 7 AM often results in unverified manpower, inconsistent skill levels, and mid-week no-shows. With WorkerSathi.com, you compare ratings, years of experience, and exact skills from your phone.",
      },
      {
        heading: "2. Safety & Accountability via Aadhaar + Mobile OTP",
        body: "Every booking and worker onboarding on WorkerSathi.com goes through Mobile OTP verification and KYC checks—essential when workers are entering occupied flats or independent kothis across Delhi NCR.",
      },
      {
        heading: "3. Faster 5 km Local Reach Across Every NCR Sector",
        body: "Local workers living within 5 km of your Dwarka, Gurugram, Noida, Indirapuram, or Faridabad site arrive on time at 9 AM and stay committed through slab casting and finishing.",
      },
    ],
  },
  {
    slug: "terrace-basement-waterproofing-guide-delhi-ncr",
    title: "Complete Waterproofing Guide for Delhi NCR Homes: Stop Terrace & Bathroom Seepage Permanently",
    excerpt:
      "Learn the right stage, chemical coating methods (Dr. Fixit / Fosroc), and per sq.ft cost to prevent wall dampness before Delhi NCR monsoons.",
    category: "NCR Tips & Rules",
    publishedAt: "December 2026",
    readTime: "5 min read",
    author: "WorkerSathi Civil Engineering Desk",
    coverImage: "/images/worker-craftsman.jpg",
    tags: ["Waterproofing", "Seepage Fix", "Home Renovation NCR"],
    sections: [
      {
        heading: "1. Why Sunken Bathroom Slabs Leak First",
        body: "Over 70% of dampness in NCR builder floors starts from poorly waterproofed sunken bathroom slabs and unsealed CPVC pipe sleeves. Always apply two coats of elastomeric cementitious coating and conduct a 48-hour ponding test before tiling.",
      },
      {
        heading: "2. Terrace Treatment: Brickbat Coba + Chemical Membrane",
        body: "Before summer heat cracks your roof slab, combine proper slope screed with fiber-mesh reinforced elastomeric waterproofing. Expect ₹45–₹75/sq.ft with a 5-year service warranty.",
      },
    ],
  },
];
