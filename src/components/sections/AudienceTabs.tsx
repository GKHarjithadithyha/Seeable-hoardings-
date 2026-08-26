"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import ScrollFade from "@/components/shared/ScrollFade";
import { audiences } from "@/lib/audiences";
import { track } from "@/lib/analytics";

export default function AudienceTabs() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = audiences[activeIndex];

  const selectTab = (index: number) => {
    setActiveIndex(index);
    track("audience_tab_view", { tab: audiences[index].id });
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const nextIndex = (activeIndex + direction + audiences.length) % audiences.length;
    selectTab(nextIndex);
    document.getElementById(`audience-tab-${audiences[nextIndex].id}`)?.focus();
  };

  return (
    <section id="audiences" className="border-t border-hairline bg-ink px-4 py-24 md:px-12">
      <ScrollFade className="mx-auto flex max-w-[1300px] flex-col gap-12">
        <h2 className="font-display max-w-2xl text-4xl text-white md:text-5xl">
          Built for every side of the outdoor advertising industry
        </h2>

        <div role="tablist" aria-label="Audience" className="flex gap-8 border-b border-hairline">
          {audiences.map((audience, index) => (
            <button
              key={audience.id}
              id={`audience-tab-${audience.id}`}
              type="button"
              role="tab"
              aria-selected={index === activeIndex}
              aria-controls={`audience-panel-${audience.id}`}
              tabIndex={index === activeIndex ? 0 : -1}
              onClick={() => selectTab(index)}
              onKeyDown={handleKeyDown}
              className={`border-b-2 pb-4 text-sm font-bold uppercase tracking-[0.08em] transition-colors ${
                index === activeIndex
                  ? "border-gold text-gold"
                  : "border-transparent text-gray hover:text-white"
              }`}
            >
              {audience.tabLabel}
            </button>
          ))}
        </div>

        <div
          id={`audience-panel-${active.id}`}
          role="tabpanel"
          aria-labelledby={`audience-tab-${active.id}`}
          className="grid grid-cols-1 gap-12 md:grid-cols-2 md:items-center"
        >
          <div className="flex flex-col gap-6">
            <h3 className="text-2xl font-bold uppercase tracking-[-0.015em] text-white">
              {active.heading}
            </h3>
            <ul className="flex flex-col gap-4">
              {active.bullets.map((bullet) => (
                <li key={bullet} className="flex gap-3 text-base text-gray">
                  <span aria-hidden="true" className="text-gold">
                    →
                  </span>
                  {bullet}
                </li>
              ))}
            </ul>
            <Link
              href={active.ctaHref}
              className="inline-flex w-fit items-center gap-2 border border-gold px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-gold transition-colors hover:bg-gold hover:text-ink"
            >
              {active.ctaLabel} <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden border border-hairline">
            <Image
              src={active.image}
              alt={active.imageAlt}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </ScrollFade>
    </section>
  );
}
