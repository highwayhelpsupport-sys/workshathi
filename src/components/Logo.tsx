import React from "react";

interface LogoProps {
  dark?: boolean;
  compact?: boolean;
}

/**
 * Finalized WorkerSathi.com Brand Logo (Trust Shield Helmet Mark)
 * Used consistently as the site icon in Navbar, Footer, and 404 page.
 */
export function Logo({ dark = false, compact = false }: LogoProps) {
  return (
    <div className="flex items-center gap-2.5 select-none">
      <div className="shrink-0">
        <svg
          width={compact ? 36 : 40}
          height={compact ? 36 : 40}
          viewBox="0 0 44 44"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M22 3L38 9.2V21.5C38 31.2 31.1 38.2 22 41C12.9 38.2 6 31.2 6 21.5V9.2L22 3Z"
            fill="#102B4E"
            stroke="#174A78"
            strokeWidth="1.5"
          />
          <path
            d="M12.5 22.5C12.5 17.2 16.7 13 22 13C27.3 13 31.5 17.2 31.5 22.5V24.5H12.5V22.5Z"
            fill="#F58220"
          />
          <rect x="10" y="24" width="24" height="3.2" rx="1.6" fill="#FFC928" />
          <path
            d="M22 13V21.5"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle
            cx="33"
            cy="31"
            r="6"
            fill="#16864A"
            stroke="#FFFFFF"
            strokeWidth="1.5"
          />
          <path
            d="M30.5 31L32.2 32.7L35.8 29.2"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div className="leading-none">
        <div
          className="font-heading font-extrabold text-[17px] sm:text-lg tracking-tight"
          style={{ color: dark ? "#FFFFFF" : "#102B4E" }}
        >
          Worker<span style={{ color: "#F58220" }}>Sathi</span>
          <span
            className="text-xs font-semibold"
            style={{ color: dark ? "#94A3B8" : "#64748B" }}
          >
            .com
          </span>
        </div>
        {!compact && (
          <div
            className="text-[10.5px] font-semibold tracking-wide mt-0.5"
            style={{ color: dark ? "#FFC928" : "#174A78" }}
          >
            Delhi NCR Construction Hub
          </div>
        )}
      </div>
    </div>
  );
}
