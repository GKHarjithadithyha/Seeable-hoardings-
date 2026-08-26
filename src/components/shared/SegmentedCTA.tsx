"use client";

import Link from "next/link";
import { track, scrollDepthPercent } from "@/lib/analytics";

interface SegmentedCTAProps {
  /** Distinguishes which page section fired the click (architecture doc §8). */
  source: "hero" | "final_cta" | "secondary_page";
}

// TODO: /book and /list are placeholder destinations — the real booking/listing
// platform URL isn't decided yet (architecture doc §9 open question).
export default function SegmentedCTA({ source }: SegmentedCTAProps) {
  const handleClick = (variant: "book" | "list") => {
    if (source === "hero") {
      track("hero_cta_click", { variant });
    } else if (source === "final_cta") {
      track("final_cta_click", { variant, section_scroll_depth: scrollDepthPercent() });
    }
  };

  return (
    <div className="flex flex-col gap-4 sm:flex-row">
      <Link
        href="/book"
        onClick={() => handleClick("book")}
        data-cta-source={source}
        data-cta-variant="book"
        className="inline-flex items-center justify-center gap-2 bg-gold px-6 py-4 text-xs font-bold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-champagne"
      >
        Book a hoarding <span aria-hidden="true">→</span>
      </Link>
      <Link
        href="/list"
        onClick={() => handleClick("list")}
        data-cta-source={source}
        data-cta-variant="list"
        className="inline-flex items-center justify-center gap-2 border border-gold px-6 py-4 text-xs font-bold uppercase tracking-[0.14em] text-gold transition-colors hover:bg-gold hover:text-ink"
      >
        List your inventory <span aria-hidden="true">→</span>
      </Link>
    </div>
  );
}
