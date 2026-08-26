"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import ScrollFade from "@/components/shared/ScrollFade";
import { track } from "@/lib/analytics";

// Contained device-loop video (architecture doc §4.5/§6.2) — not full-bleed,
// lazy-mounted, muted. The state badge cycling Scheduled/Delivered/Played is
// our own overlay on top of the footage (the video itself doesn't encode
// those states), same as the CSS-placeholder version this replaced — the
// architecture doc §7 requirement that state-label text exist as real DOM
// text, not baked into the video, still holds.
const states = [
  { label: "Scheduled", description: "The creative was queued to play." },
  { label: "Delivered", description: "The file reached the screen's media player." },
  { label: "Played", description: "The screen actually displayed it, confirmed by device logs." },
];

export default function DeviceMockupVideo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [animate, setAnimate] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      // Settle on the completed end-state rather than an arbitrary frozen frame.
      queueMicrotask(() => setActiveIndex(states.length - 1));
      return;
    }

    const node = containerRef.current;
    if (!node) return;

    // Lazy-start: nothing plays off-screen (architecture doc §6.5).
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimate(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!animate) return;

    const video = videoRef.current;
    video?.play().catch(() => {
      track("video_autoplay_blocked");
    });

    const interval = setInterval(() => {
      setActiveIndex((i) => (i + 1) % states.length);
    }, 1800);
    return () => clearInterval(interval);
  }, [animate]);

  return (
    <section
      id="digital-infrastructure"
      className="border-t border-hairline bg-ink px-4 py-24 md:px-12"
    >
      <ScrollFade
        className="mx-auto grid max-w-[1300px] grid-cols-1 gap-12 md:grid-cols-2 md:items-center"
      >
        <div className="flex flex-col gap-6">
          <h2 className="font-display text-4xl text-white md:text-5xl">
            DOOH advertising with real proof of display
          </h2>
          <p className="text-base text-gray">
            Digital out-of-home (DOOH) advertising — ads shown on digital hoarding screens —
            needs its own kind of trust: an advertiser can&apos;t visually verify a screen ran
            their content the way they can drive past a static billboard. SEEABLE Hoardings
            addresses this with device-level proof of display, distinguishing three separate
            events that are often wrongly treated as one:
          </p>
          <ul className="flex flex-col gap-4">
            {states.map((state, i) => (
              <li key={state.label} className="flex gap-3 text-base">
                <span
                  aria-hidden="true"
                  className={`mt-1 h-2 w-2 shrink-0 rounded-full ${i === activeIndex ? "bg-gold" : "bg-hairline"}`}
                />
                <span>
                  <span className={i === activeIndex ? "text-white" : "text-gray"}>
                    Content {state.label.toLowerCase()}
                  </span>
                  <span className="text-gray"> — {state.description}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div
          ref={containerRef}
          className="relative aspect-video overflow-hidden rounded-lg border border-hairline bg-elevated p-3 md:p-4"
        >
          <div className="relative h-full w-full overflow-hidden rounded border border-hairline bg-charcoal">
            <Image
              src="/videos/digital-infrastructure-poster.jpg"
              alt="A digital hoarding screen displaying the SEEABLE Hoardings brand on a city street at night."
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className={`object-cover transition-opacity duration-700 ${videoReady ? "opacity-0" : "opacity-100"}`}
            />
            {animate && (
              <video
                ref={videoRef}
                muted
                loop
                playsInline
                preload="auto"
                onCanPlay={() => setVideoReady(true)}
                onEnded={(e) => {
                  e.currentTarget.currentTime = 0;
                  e.currentTarget.play().catch(() => {});
                }}
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                  videoReady ? "opacity-100" : "opacity-0"
                }`}
              >
                <source src="/videos/digital-infrastructure-loop.mp4" type="video/mp4" />
              </video>
            )}
            <div className="absolute inset-0 flex items-center justify-center">
              <span
                aria-live="polite"
                className="border border-gold/60 bg-ink/70 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-gold backdrop-blur-sm"
              >
                {states[activeIndex].label}
              </span>
            </div>
          </div>
        </div>
      </ScrollFade>
    </section>
  );
}
