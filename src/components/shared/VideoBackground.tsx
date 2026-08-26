"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { track } from "@/lib/analytics";

interface VideoSources {
  webm: string;
  mp4: string;
}

interface VideoBackgroundProps {
  desktopSources: VideoSources;
  mobileSources: VideoSources;
  desktopPoster: string;
  mobilePoster: string;
  posterAlt: string;
  /** Desaturates to grayscale as the container scrolls out of view (architecture doc §6.3, hero→problem). */
  desaturateOnScroll?: boolean;
}

const MOBILE_BREAKPOINT = "(max-width: 640px)";

// Reusable full-bleed video background: poster-first, autoplay only when eligible
// (no reduced-motion, no data-saver), serves a device-appropriate source set —
// dedicated mobile-cropped footage below 640px, desktop footage above — and
// falls back to the poster on autoplay failure. See architecture doc §6.1, §7.
export default function VideoBackground({
  desktopSources,
  mobileSources,
  desktopPoster,
  mobilePoster,
  posterAlt,
  desaturateOnScroll = false,
}: VideoBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldMountVideo, setShouldMountVideo] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData =
      "connection" in navigator &&
      // @ts-expect-error -- navigator.connection is not in the standard TS lib yet
      Boolean(navigator.connection?.saveData);
    const mobile = window.matchMedia(MOBILE_BREAKPOINT).matches;

    queueMicrotask(() => {
      setIsMobile(mobile);
      if (!reducedMotion && !saveData) {
        setShouldMountVideo(true);
      }
    });
  }, []);

  useEffect(() => {
    if (!shouldMountVideo) return;
    const video = videoRef.current;
    if (!video) return;

    video.play().catch(() => {
      track("video_autoplay_blocked");
      setShouldMountVideo(false);
    });
  }, [shouldMountVideo, isMobile]);

  useEffect(() => {
    if (!desaturateOnScroll) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;
    const node = containerRef.current;
    if (!node) return;

    // Direct style mutation (not React state) — scroll-linked effects fire far
    // too often for setState to be the right tool here.
    const thresholds = Array.from({ length: 21 }, (_, i) => i / 20);
    const observer = new IntersectionObserver(
      ([entry]) => {
        const amount = 1 - entry.intersectionRatio;
        node.style.filter = `grayscale(${amount})`;
      },
      { threshold: thresholds },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [desaturateOnScroll]);

  const sources = isMobile ? mobileSources : desktopSources;
  const poster = isMobile ? mobilePoster : desktopPoster;

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden bg-ink">
      <Image
        src={poster}
        alt={posterAlt}
        fill
        priority
        sizes="100vw"
        className={`object-cover transition-opacity duration-700 ${videoReady ? "opacity-0" : "opacity-100"}`}
      />
      {shouldMountVideo && (
        <video
          // Force remount on device-class change so the correct source set loads.
          key={isMobile ? "mobile" : "desktop"}
          ref={videoRef}
          muted
          loop
          playsInline
          poster={poster}
          preload="auto"
          onCanPlay={() => setVideoReady(true)}
          // Belt-and-braces: the `loop` attribute should handle this natively,
          // but some environments have historically dropped it under `muted`
          // autoplay — explicitly restart if the video ever reaches the end.
          onEnded={(e) => {
            e.currentTarget.currentTime = 0;
            e.currentTarget.play().catch(() => {});
          }}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            videoReady ? "opacity-100" : "opacity-0"
          }`}
        >
          <source src={sources.webm} type="video/webm" />
          <source src={sources.mp4} type="video/mp4" />
        </video>
      )}
    </div>
  );
}
