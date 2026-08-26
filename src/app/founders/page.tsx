import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FounderCard from "@/components/sections/FounderCard";
import { founders } from "@/lib/founders";

export const metadata: Metadata = {
  title: "Founders | SEEABLE Hoardings",
  description: "The people behind SEEABLE Hoardings.",
};

export default function FoundersPage() {
  return (
    <>
      <Header />
      <main className="flex flex-1 flex-col">
        <section className="px-4 py-24 md:px-12">
          <div className="mx-auto flex max-w-[1300px] flex-col gap-16">
            <div className="flex flex-col gap-6 md:max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold">
                The people behind SEEABLE
              </p>
              <h1 className="font-display text-5xl text-white md:text-6xl">Founders</h1>
            </div>

            <div className="flex flex-col gap-8">
              {founders.map((founder) => (
                <FounderCard key={founder.name} founder={founder} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
