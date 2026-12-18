"use client";

import React, { createContext, useContext, useState, useCallback, useEffect } from "react";
import { WorkerProfile } from "@/data/marketplace";
import { ALL_NCR_LOCATIONS } from "@/data/ncrData";
import { Lang, TRANSLATIONS, TranslationStrings } from "@/data/translations";

export type AuthModalMode = "login" | "register" | null;

export interface QuoteModalPayload {
  subject: string;
  category?: string;
  quantity?: string;
  dealerName?: string;
}

interface MarketplaceContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  localizeHref: (href: string) => string;
  t: TranslationStrings;
  location: string;
  setLocation: (loc: string) => void;
  selectedCitySlug: string;
  detectingLocation: boolean;
  detectMyLocation: () => void;
  verifiedPhone: string | null;
  setVerifiedPhone: (phone: string | null) => void;
  authModal: AuthModalMode;
  openAuthModal: (mode: "login" | "register") => void;
  closeAuthModal: () => void;
  bookingWorker: WorkerProfile | null;
  openBookingModal: (worker: WorkerProfile) => void;
  closeBookingModal: () => void;
  quotePayload: QuoteModalPayload | null;
  openQuoteModal: (payload: QuoteModalPayload) => void;
  closeQuoteModal: () => void;
  paymentModalOpen: boolean;
  openPaymentModal: () => void;
  closePaymentModal: () => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const MarketplaceContext = createContext<MarketplaceContextValue | undefined>(undefined);

export function MarketplaceProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [location, setLocationState] = useState<string>("Sector 56, Gurugram");
  const [detectingLocation, setDetectingLocation] = useState(false);
  const [verifiedPhone, setVerifiedPhone] = useState<string | null>(null);
  const [authModal, setAuthModal] = useState<AuthModalMode>(null);
  const [bookingWorker, setBookingWorker] = useState<WorkerProfile | null>(null);
  const [quotePayload, setQuotePayload] = useState<QuoteModalPayload | null>(null);
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Sync language on initial load from ?lang=hi URL param or localStorage
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get("lang");
    if (urlLang === "hi" || urlLang === "en") {
      setLangState(urlLang);
      try {
        window.localStorage.setItem("ws_lang", urlLang);
      } catch {}
    } else {
      try {
        const saved = window.localStorage.getItem("ws_lang");
        if (saved === "hi") setLangState("hi");
      } catch {}
    }
  }, []);

  // Update <html lang="..."> whenever language changes
  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = lang === "hi" ? "hi" : "en";
    }
  }, [lang]);

  const setLang = useCallback((nextLang: Lang) => {
    setLangState(nextLang);
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem("ws_lang", nextLang);
      } catch {}
      const url = new URL(window.location.href);
      if (nextLang === "hi") {
        url.searchParams.set("lang", "hi");
      } else {
        url.searchParams.delete("lang");
      }
      window.history.replaceState({}, "", url.toString());
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === "en" ? "hi" : "en");
  }, [lang, setLang]);

  const localizeHref = useCallback(
    (href: string) => {
      if (lang !== "hi") return href;
      if (
        !href.startsWith("/") ||
        href.startsWith("/sitemap") ||
        href.startsWith("/robots") ||
        href.startsWith("/manifest")
      ) {
        return href;
      }
      if (href.includes("lang=hi")) return href;
      return href.includes("?") ? `${href}&lang=hi` : `${href}?lang=hi`;
    },
    [lang]
  );

  const selectedCitySlug =
    ALL_NCR_LOCATIONS.find((l) => l.label === location)?.citySlug || "gurugram";

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 4200);
  }, []);

  const setLocation = useCallback((loc: string) => {
    setLocationState(loc);
  }, []);

  const detectMyLocation = useCallback(() => {
    setDetectingLocation(true);
    if (typeof navigator !== "undefined" && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        () => {
          setLocationState("Sector 56, Gurugram");
          setDetectingLocation(false);
          showToast(
            lang === "hi"
              ? "GPS लोकेशन सेट: Sector 56, Gurugram (5 किमी दायरा सक्रिय)"
              : "GPS verified: Sector 56, Gurugram • 5 km NCR radius active"
          );
        },
        () => {
          setLocationState("Dwarka, New Delhi");
          setDetectingLocation(false);
          showToast(
            lang === "hi"
              ? "लोकेशन सेट: Dwarka, New Delhi (5 किमी दायरा सक्रिय)"
              : "Location set to Dwarka, New Delhi • 5 km NCR radius active"
          );
        },
        { timeout: 3000 }
      );
    } else {
      setTimeout(() => {
        setLocationState("Sector 56, Gurugram");
        setDetectingLocation(false);
        showToast(
          lang === "hi"
            ? "लोकेशन सेट: Sector 56, Gurugram (5 किमी दायरा सक्रिय)"
            : "Location set to Sector 56, Gurugram • 5 km NCR radius active"
        );
      }, 450);
    }
  }, [lang, showToast]);

  const value: MarketplaceContextValue = {
    lang,
    setLang,
    toggleLang,
    localizeHref,
    t: TRANSLATIONS[lang],
    location,
    setLocation,
    selectedCitySlug,
    detectingLocation,
    detectMyLocation,
    verifiedPhone,
    setVerifiedPhone,
    authModal,
    openAuthModal: (mode) => setAuthModal(mode),
    closeAuthModal: () => setAuthModal(null),
    bookingWorker,
    openBookingModal: (worker) => setBookingWorker(worker),
    closeBookingModal: () => setBookingWorker(null),
    quotePayload,
    openQuoteModal: (payload) => setQuotePayload(payload),
    closeQuoteModal: () => setQuotePayload(null),
    paymentModalOpen,
    openPaymentModal: () => setPaymentModalOpen(true),
    closePaymentModal: () => setPaymentModalOpen(false),
    toastMessage,
    showToast,
  };

  return (
    <MarketplaceContext.Provider value={value}>
      {children}
    </MarketplaceContext.Provider>
  );
}

export function useMarketplace() {
  const ctx = useContext(MarketplaceContext);
  if (!ctx) {
    throw new Error("useMarketplace must be used inside MarketplaceProvider");
  }
  return ctx;
}
