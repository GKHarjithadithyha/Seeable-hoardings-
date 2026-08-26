import SegmentedCTA from "@/components/shared/SegmentedCTA";

export default function DualCTA() {
  return (
    <div className="flex flex-col items-center gap-6">
      <SegmentedCTA source="hero" />
      <a
        href="#solution"
        className="text-xs font-bold uppercase tracking-[0.14em] text-white/80 underline underline-offset-4 transition-colors hover:text-gold"
      >
        See how it works
      </a>
    </div>
  );
}
