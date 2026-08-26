"use client";

import { useEffect, useRef } from "react";
import ScrollFade from "@/components/shared/ScrollFade";
import { track } from "@/lib/analytics";

const steps = [
  {
    index: "01",
    title: "Discover",
    description:
      "Search static and digital hoardings by location, dates, budget, and audience, with map-based comparison across owners.",
  },
  {
    index: "02",
    title: "Book",
    description:
      "Hold inventory, pay, and get creative approved through a transparent booking lifecycle — no back-and-forth negotiation required.",
  },
  {
    index: "03",
    title: "Measure",
    description:
      "Track campaign status live, and get proof-of-display data for digital screens, distinguishing what was scheduled, delivered, and actually played.",
  },
];

export default function SolutionSteps() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    // Fires once the section has been fully scrolled past (bottom edge exits
    // the top of the viewport) — architecture doc §8 `solution_scroll_complete`.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.boundingClientRect.bottom <= 0) {
          track("solution_scroll_complete");
          observer.disconnect();
        }
      },
      { threshold: 0 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="solution" ref={sectionRef} className="border-t border-hairline bg-ink px-4 py-24 md:px-12">
      <div className="mx-auto flex max-w-[1300px] flex-col gap-12">
        <div className="flex flex-col gap-6 md:max-w-2xl">
          <h2 className="font-display text-4xl text-white md:text-5xl">
            One platform to discover, book, and measure outdoor advertising
          </h2>
          <p className="text-base text-gray">
            SEEABLE Hoardings replaces manual OOH buying with three steps:
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {steps.map((step, i) => (
            <ScrollFade key={step.index} delayMs={i * 100}>
              <div className="flex flex-col gap-4 border-t border-gold pt-6">
                <p className="text-sm font-semibold tracking-[0.04em] text-gold">{step.index}</p>
                <p className="text-lg font-bold text-white">{step.title}</p>
                <p className="text-sm text-gray">{step.description}</p>
              </div>
            </ScrollFade>
          ))}
        </div>
      </div>
    </section>
  );
}
