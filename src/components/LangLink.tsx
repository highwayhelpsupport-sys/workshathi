"use client";

import React from "react";
import Link, { LinkProps } from "next/link";
import { useMarketplace } from "@/context/MarketplaceContext";

interface LangLinkProps extends Omit<LinkProps, "href"> {
  href: string;
  className?: string;
  children: React.ReactNode;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
  title?: string;
}

/**
 * Automatic Language-Preserving Internal Link.
 * When user is browsing in Hindi (lang === "hi"), every internal link
 * interlinks directly to the Hindi page (?lang=hi).
 */
export function LangLink({ href, children, ...rest }: LangLinkProps) {
  const { localizeHref } = useMarketplace();
  return (
    <Link href={localizeHref(href)} {...rest}>
      {children}
    </Link>
  );
}
