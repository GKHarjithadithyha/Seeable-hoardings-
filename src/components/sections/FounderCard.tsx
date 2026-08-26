import type { Founder } from "@/lib/founders";

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

// Per founders-page-content.md §3: photo gets a designed placeholder (an
// initials avatar, not a broken image icon); Instagram and a blocked network
// card simply don't render when absent rather than showing dead links.
export default function FounderCard({ founder }: { founder: Founder }) {
  return (
    <div className="flex flex-col gap-6 border-t border-hairline pt-8 sm:flex-row sm:gap-8">
      <div
        aria-hidden="true"
        className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-charcoal font-display text-2xl text-gold"
      >
        {initials(founder.name)}
      </div>

      <div className="flex flex-col gap-3">
        <div>
          <p className="text-lg font-bold text-white">{founder.name}</p>
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-gold">
            {founder.title}
          </p>
        </div>

        {founder.shortBio && <p className="max-w-xl text-base text-gray">{founder.shortBio}</p>}

        {founder.longerBio && (
          <details className="group">
            <summary className="w-fit cursor-pointer text-xs font-bold uppercase tracking-[0.1em] text-white underline underline-offset-4 marker:content-none">
              Read more
            </summary>
            <p className="mt-3 max-w-xl text-sm text-gray">{founder.longerBio}</p>
          </details>
        )}

        {(founder.linkedin || founder.otherSocial) && (
          <div className="flex gap-6 pt-1">
            {founder.linkedin && (
              <a
                href={founder.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold uppercase tracking-[0.1em] text-white transition-colors hover:text-gold"
              >
                LinkedIn
              </a>
            )}
            {founder.otherSocial && (
              <a
                href={founder.otherSocial.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold uppercase tracking-[0.1em] text-white transition-colors hover:text-gold"
              >
                {founder.otherSocial.label}
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
