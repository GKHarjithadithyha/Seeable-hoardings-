"use client";

import { useEffect, useState } from "react";

const EXAMPLE_PROMPT =
  "I have a budget of ₹2 lakh and want to advertise my new restaurant in Bengaluru for 30 days.";

export default function AITeaser() {
  const [visibleChars, setVisibleChars] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      queueMicrotask(() => {
        setVisibleChars(EXAMPLE_PROMPT.length);
        setDone(true);
      });
      return;
    }

    const interval = setInterval(() => {
      setVisibleChars((count) => {
        if (count >= EXAMPLE_PROMPT.length) {
          clearInterval(interval);
          setDone(true);
          return count;
        }
        return count + 1;
      });
    }, 28);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="ai" className="border-t border-hairline bg-ink px-4 py-24 md:px-12">
      <div className="mx-auto flex max-w-[1300px] flex-col gap-12">
        <h2 className="font-display max-w-2xl text-4xl text-white md:text-5xl">
          Plan an OOH campaign in seconds, not days
        </h2>

        <div className="flex flex-col gap-6 border border-hairline bg-elevated p-6 md:max-w-2xl md:p-12">
          <p className="min-h-[3lh] text-lg text-white md:text-xl" aria-live="polite">
            &ldquo;{EXAMPLE_PROMPT.slice(0, visibleChars)}
            {!done && <span className="animate-pulse text-gold">|</span>}&rdquo;
          </p>
          <p className="text-sm text-gray">
            SEEABLE&apos;s AI campaign assistant turns that into recommended locations, hoardings,
            budget allocation, expected reach, and a ready-to-book campaign plan.
          </p>
        </div>
      </div>
    </section>
  );
}
