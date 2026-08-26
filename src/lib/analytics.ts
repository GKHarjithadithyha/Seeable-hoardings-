type EventProps = Record<string, string | number | boolean>;

declare global {
  interface Window {
    plausible?: (event: string, options?: { props?: EventProps }) => void;
  }
}

/**
 * Provider-agnostic tracking call — architecture doc §8 defines the event
 * names/props; Tech Stack doc §3 recommends Plausible or Fathom. Currently
 * targets Plausible's `window.plausible` convention. Safe no-op when the
 * script isn't loaded (no `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` set yet — no domain
 * exists, see IMPLEMENTATION_PLAN.md — an ad blocker, or plain dev/SSR).
 */
export function track(event: string, props?: EventProps) {
  if (typeof window === "undefined") return;
  window.plausible?.(event, props ? { props } : undefined);
}

/** Percentage of the page scrolled at the moment of the call (architecture doc §8 `section_scroll_depth`). */
export function scrollDepthPercent(): number {
  if (typeof window === "undefined") return 0;
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  if (scrollable <= 0) return 100;
  return Math.round(((window.scrollY + window.innerHeight) / document.documentElement.scrollHeight) * 100);
}
