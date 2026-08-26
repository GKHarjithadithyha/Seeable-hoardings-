import Image from "next/image";
import Link from "next/link";
import type { Audience } from "@/lib/audiences";

// Reuses the same content (and visual language) as the matching #audiences tab
// on the landing page — see src/lib/audiences.ts. This is the "learn more"
// destination those tab CTAs and the SEO doc's internal-linking anchors point to.
export default function AudienceLanding({ audience }: { audience: Audience }) {
  return (
    <section className="px-4 py-24 md:px-12">
      <div className="mx-auto grid max-w-[1300px] grid-cols-1 gap-12 md:grid-cols-2 md:items-center">
        <div className="flex flex-col gap-6">
          <h1 className="font-display text-5xl text-white md:text-6xl">{audience.heading}</h1>
          <ul className="flex flex-col gap-4">
            {audience.bullets.map((bullet) => (
              <li key={bullet} className="flex gap-3 text-base text-gray">
                <span aria-hidden="true" className="text-gold">
                  →
                </span>
                {bullet}
              </li>
            ))}
          </ul>
          <Link
            href="/book"
            className="inline-flex w-fit items-center gap-2 bg-gold px-6 py-4 text-xs font-bold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-champagne"
          >
            {audience.ctaLabel} <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden border border-hairline">
          <Image
            src={audience.image}
            alt={audience.imageAlt}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
            priority
          />
        </div>
      </div>
    </section>
  );
}
