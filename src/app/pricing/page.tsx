import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SegmentedCTA from "@/components/shared/SegmentedCTA";

export const metadata: Metadata = {
  title: "OOH Advertising Pricing | SEEABLE Hoardings",
  description:
    "OOH advertising cost depends on location, hoarding size, static vs. digital format, duration, and demand. SEEABLE Hoardings shows transparent, comparable pricing per hoarding upfront.",
};

export default function PricingPage() {
  return (
    <>
      <Header />
      <main className="flex flex-1 flex-col">
        <section className="px-4 py-24 md:px-12">
          <div className="mx-auto flex max-w-[1300px] flex-col gap-8">
            <h1 className="font-display max-w-2xl text-5xl text-white md:text-6xl">
              How much does OOH advertising cost?
            </h1>
            {/*
              Verbatim from the FAQ answer (SEEABLE_Hoardings_Landing_Page_SEO_AEO_Content.md
              §3) — no per-hoarding rate card exists in the source docs, so this page
              doesn't invent one. A real pricing table needs live inventory data,
              which lives behind the (not-yet-built) booking platform, not this
              marketing site.
            */}
            <p className="max-w-2xl text-base text-gray">
              OOH advertising cost depends on location, hoarding size, static vs. digital format,
              duration, and demand. SEEABLE Hoardings shows transparent, comparable pricing per
              hoarding upfront, so advertisers can compare cost across locations before booking.
            </p>
            <SegmentedCTA source="secondary_page" />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
