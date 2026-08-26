import StatCard from "@/components/shared/StatCard";
import ScrollFade from "@/components/shared/ScrollFade";

// KPI values are intentionally placeholders — architecture doc §4.6 specifies
// "utilization %, verified listings, campaign count placeholders" until real
// usage data exists. Do not fill these with invented numbers (SEO doc §6:
// "specific figures outperform vague claims" only once they're real).
const kpis = [
  { value: "—", label: "Utilization" },
  { value: "—", label: "Verified listings" },
  { value: "—", label: "Campaigns tracked" },
];

export default function TrustStrip() {
  return (
    <section id="trust" className="border-t border-hairline bg-ink px-4 py-24 md:px-12">
      <div className="mx-auto flex max-w-[1300px] flex-col gap-12">
        <div className="flex flex-col gap-6 md:max-w-2xl">
          <h2 className="font-display text-4xl text-white md:text-5xl">
            Standardised, verified outdoor advertising inventory
          </h2>
          <p className="text-base text-gray">
            Every hoarding listed on SEEABLE Hoardings goes through a verification step before
            it&apos;s bookable, so advertisers aren&apos;t comparing unverifiable listings. Owners
            get utilization, occupancy, and revenue analytics per hoarding; advertisers and
            agencies get campaign analytics that clearly separate measured data (like device
            playback logs) from estimated data (like modelled audience reach).
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          {kpis.map((kpi, i) => (
            <ScrollFade key={kpi.label} delayMs={i * 100}>
              <StatCard variant="kpi" {...kpi} />
            </ScrollFade>
          ))}
        </div>
      </div>
    </section>
  );
}
