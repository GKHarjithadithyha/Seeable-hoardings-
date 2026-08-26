import VideoBackground from "@/components/shared/VideoBackground";
import DualCTA from "@/components/hero/DualCTA";

// Owns the full #hero section (video background + overlaid copy + CTAs) — the
// component inventory names this file for the hero's video background
// specifically, and doesn't list a separate top-level "Hero" wrapper, so the
// section markup lives here rather than inventing an unlisted component.
export default function HeroVideoBackground() {
  return (
    <section id="hero" className="relative flex min-h-screen items-center overflow-hidden">
      <VideoBackground
        desktopSources={{ webm: "/videos/hero-loop.webm", mp4: "/videos/hero-loop.mp4" }}
        mobileSources={{
          webm: "/videos/hero-loop-mobile.webm",
          mp4: "/videos/hero-loop-mobile.mp4",
        }}
        desktopPoster="/videos/hero-poster.jpg"
        mobilePoster="/videos/hero-poster-mobile.jpg"
        posterAlt="Aerial view of a city skyline at dusk with illuminated SEEABLE digital hoardings across rooftops and streets."
        desaturateOnScroll
      />

      {/* Bottom-heavy gradient overlay — architecture doc §6.1 (40-60% black), verified for WCAG AA per §7. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/60 to-ink/45"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1300px] flex-col items-center gap-8 px-4 py-24 text-center md:px-12">
        <h1 className="font-display max-w-4xl text-5xl text-white/85 md:text-7xl">
          The OOH marketing platform for booking, managing, and measuring outdoor advertising
        </h1>
        <p className="max-w-2xl text-base text-silver/85 md:text-lg">
          SEEABLE Hoardings brings billboards and digital hoardings online — search real-time
          availability, book outdoor ad inventory, and track proof of display, without the phone
          calls.
        </p>
        <DualCTA />
      </div>
    </section>
  );
}
