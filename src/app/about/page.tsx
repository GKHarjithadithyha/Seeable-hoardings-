import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "About SEEABLE Hoardings",
  description:
    "The operating system for outdoor advertising, built from the ground up for the people who own the space — and the people building it.",
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="flex flex-1 flex-col">
        <section className="px-4 py-24 md:px-12">
          <div className="mx-auto flex max-w-[1300px] flex-col gap-16">
            <div className="flex flex-col gap-6 md:max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold">
                About SEEABLE
              </p>
              <h1 className="font-display text-5xl text-white md:text-6xl">
                The operating system for outdoor advertising
              </h1>
              {/* Source: seeable_brand_vision_mission.md, "Vision (short)" */}
              <p className="text-base text-gray">
                Built from the ground up for the people who own the space — media owners get the
                tools to list, price, and fill their inventory without guesswork or middlemen, and
                advertisers get a transparent, verified marketplace to discover and book it.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold">
                The people behind SEEABLE
              </p>
              <Link
                href="/founders"
                className="inline-flex w-fit items-center gap-2 border border-gold px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-gold transition-colors hover:bg-gold hover:text-ink"
              >
                Meet the founders <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
