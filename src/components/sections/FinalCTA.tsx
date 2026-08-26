import SegmentedCTA from "@/components/shared/SegmentedCTA";
import ScrollFade from "@/components/shared/ScrollFade";

export default function FinalCTA() {
  return (
    <section id="cta" className="border-t border-hairline bg-ink px-4 py-24 md:px-12">
      <ScrollFade className="mx-auto flex max-w-[1300px] flex-col items-center gap-8 text-center">
        <h2 className="font-display max-w-2xl text-4xl text-white md:text-5xl">
          Start your outdoor advertising campaign today
        </h2>
        <p className="max-w-xl text-base text-gray">
          Book verified hoardings and digital screens, or list your inventory to reach
          advertisers directly.
        </p>
        <SegmentedCTA source="final_cta" />
      </ScrollFade>
    </section>
  );
}
