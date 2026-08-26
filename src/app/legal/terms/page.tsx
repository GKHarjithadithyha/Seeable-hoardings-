import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Terms of Service | SEEABLE Hoardings",
  description: "SEEABLE Hoardings Terms of Service.",
};

// No terms-of-service copy exists in any source doc, and drafting real legal
// terms isn't something to improvise — this needs actual legal review before
// publishing, not placeholder boilerplate presented as if it were binding.
export default function TermsPage() {
  return (
    <>
      <Header />
      <main className="flex flex-1 flex-col">
        <section className="px-4 py-24 md:px-12">
          <div className="mx-auto flex max-w-[1300px] flex-col gap-6">
            <h1 className="font-display text-5xl text-white md:text-6xl">Terms of Service</h1>
            <p className="max-w-xl text-base text-gray">
              Our Terms of Service are being finalised and will be published here before launch.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
