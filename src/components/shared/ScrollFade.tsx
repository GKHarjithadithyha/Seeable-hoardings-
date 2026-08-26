"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface ScrollFadeProps {
  children: ReactNode;
  className?: string;
  /** Stagger successive cards in a grid — ms delay applied once the element is in view. */
  delayMs?: number;
}

// IntersectionObserver-based reveal wrapper — architecture doc §4.2: "Cards
// fade/slide in on scroll only." Respects prefers-reduced-motion (§7): content
// renders immediately visible, no animation.
export default function ScrollFade({ children, className, delayMs = 0 }: ScrollFadeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      queueMicrotask(() => setVisible(true));
      return;
    }

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        window.setTimeout(() => setVisible(true), delayMs);
        observer.disconnect();
      },
      { threshold: 0.15 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [delayMs]);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      } ${className ?? ""}`}
    >
      {children}
    </div>
  );
}
