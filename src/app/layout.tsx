import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

// Sub-1KB Plausible script (Tech Stack doc §3), env-gated: Plausible requires
// a data-domain matching a real site, which doesn't exist yet (no production
// domain — see IMPLEMENTATION_PLAN.md). Set NEXT_PUBLIC_PLAUSIBLE_DOMAIN once
// one does; until then this simply doesn't render, and every track() call in
// the app (src/lib/analytics.ts) already no-ops safely without it.
const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;

// TODO: no production domain yet — metadataBase and absolute canonical URLs
// are intentionally left unset until one exists. Next.js resolves the relative
// OG image below against localhost in the meantime (visible as a console
// warning in dev) — cosmetic until a domain is set, not a functional bug.
export const metadata: Metadata = {
  title: "SEEABLE Hoardings — OOH & DOOH Advertising Platform | Book, Manage, Measure",
  description:
    "SEEABLE Hoardings is an OOH advertising platform for booking billboards and digital hoardings, managing outdoor campaigns, and tracking proof of display — all in one place.",
  openGraph: {
    title: "SEEABLE Hoardings — OOH & DOOH Advertising Platform",
    description:
      "Book, manage, and measure outdoor advertising — billboards and digital hoardings, in one place.",
    images: ["/og-default.jpg"],
  },
  twitter: {
    card: "summary_large_image",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "SEEABLE Hoardings",
  description:
    "SEEABLE Hoardings is an OOH advertising platform for discovering, booking, and managing outdoor and digital hoarding advertising, with proof-of-display tracking.",
  sameAs: [],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        {plausibleDomain && (
          <>
            <script
              // Queues track() calls made before the main script below has
              // loaded — Plausible's own recommended pattern for custom events.
              dangerouslySetInnerHTML={{
                __html:
                  "window.plausible = window.plausible || function(){(window.plausible.q = window.plausible.q || []).push(arguments)}",
              }}
            />
            <Script
              defer
              data-domain={plausibleDomain}
              src="https://plausible.io/js/script.js"
              strategy="afterInteractive"
            />
          </>
        )}
      </head>
      <body className="min-h-full flex flex-col font-primary">{children}</body>
    </html>
  );
}
