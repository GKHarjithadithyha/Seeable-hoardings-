import StatCard from "@/components/shared/StatCard";
import ScrollFade from "@/components/shared/ScrollFade";

// Pain points below are derived from SEEABLE_Hoardings_Landing_Page_SEO_AEO_Content.md §2.3.
// That doc gives one combined advertiser/agency bullet and one owner bullet; BRD §3.2
// (the architecture doc's cited source for "one card each for advertiser, agency, owner
// pain") isn't among the docs provided, so the agency-specific pain below is inferred
// from the Agency solution copy in §2.5 rather than lifted from a pain-point source —
// flag for review once BRD §3.2 is available.
const pains = [
  {
    index: "01",
    title: "Advertisers can't compare easily",
    description:
      "Comparing hoardings across owners or checking real-time availability still means phone calls and email quotes, not a single search.",
  },
  {
    index: "02",
    title: "Agencies juggle clients manually",
    description:
      "No single dashboard to manage campaigns across multiple clients and locations, or generate a consolidated report at the end of it.",
  },
  {
    index: "03",
    title: "Owners struggle to fill inventory",
    description:
      "Vacant hoardings, competitive pricing guesswork, and no direct line to advertisers without an intermediary taking a cut.",
  },
];

export default function ProblemCards() {
  return (
    <section id="problem" className="border-t border-hairline bg-ink px-4 py-24 md:px-12">
      <div className="mx-auto flex max-w-[1300px] flex-col gap-12">
        <div className="flex flex-col gap-6 md:max-w-2xl">
          <h2 className="font-display text-4xl text-white md:text-5xl">
            What is OOH marketing, and why is it still hard to buy?
          </h2>
          <p className="text-base text-gray">
            Out-of-home (OOH) marketing is advertising that reaches people in public spaces —
            billboards, digital hoardings, transit media, and street furniture — rather than on a
            screen at home. It remains one of the least digitised major ad channels: buying OOH
            inventory today usually still means phone calls, email quotes, and manual site
            visits, even though the audience it reaches is entirely offline.
          </p>
          <p className="text-base font-semibold text-white">
            That gap is the problem SEEABLE Hoardings exists to close:
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {pains.map((pain, i) => (
            <ScrollFade key={pain.index} delayMs={i * 100}>
              <StatCard variant="pain" {...pain} />
            </ScrollFade>
          ))}
        </div>
      </div>
    </section>
  );
}
