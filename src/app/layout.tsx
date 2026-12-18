import type { Metadata, Viewport } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { MarketplaceProvider } from "@/context/MarketplaceContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { GlobalModals } from "@/components/GlobalModals";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { BRAND_TAGLINES, MARKETPLACE_FAQS } from "@/data/seoContent";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#102B4E",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://workersathi.com"),
  title: {
    default: BRAND_TAGLINES.primary.seoMetaTitle,
    template: "%s | WorkerSathi.com",
  },
  description: BRAND_TAGLINES.primary.seoMetaDescription,
  keywords: [
    "WorkerSathi",
    "construction workers Delhi NCR",
    "hire mistri mason Delhi Gurugram Noida",
    "building material dealers Delhi NCR",
    "cement TMT steel rates Ghaziabad Faridabad",
    "JCB shuttering rental Haryana NCR",
    "verified construction labour near me",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://workersathi.com",
    siteName: "WorkerSathi.com",
    title: BRAND_TAGLINES.primary.seoMetaTitle,
    description: BRAND_TAGLINES.primary.seoMetaDescription,
    images: [
      {
        url: "/images/hero-construction.jpg",
        width: 1200,
        height: 630,
        alt: "WorkerSathi.com — Delhi NCR Construction Marketplace",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: BRAND_TAGLINES.primary.seoMetaTitle,
    description: BRAND_TAGLINES.primary.seoMetaDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "WorkerSathi.com",
      url: "https://workersathi.com",
      slogan: BRAND_TAGLINES.primary.en,
      areaServed: [
        "Delhi",
        "Gurugram",
        "Noida",
        "Greater Noida",
        "Ghaziabad",
        "Faridabad",
        "Sonipat",
        "Bahadurgarh",
        "Rohtak",
        "Bhiwadi",
        "Haryana NCR",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+91-85068-02741",
        contactType: "customer service",
        availableLanguage: ["English", "Hindi"],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "WorkerSathi.com",
      url: "https://workersathi.com",
      potentialAction: {
        "@type": "SearchAction",
        target: "https://workersathi.com/workers?q={search_term_string}",
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: MARKETPLACE_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ];

  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#F5F7FA] text-[#172B45]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <MarketplaceProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <MobileBottomNav />
          <FloatingWhatsApp />
          <GlobalModals />
        </MarketplaceProvider>
      </body>
    </html>
  );
}
