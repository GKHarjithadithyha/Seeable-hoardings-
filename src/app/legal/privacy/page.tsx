import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy | SEEABLE Hoardings",
  description: "SEEABLE Hoardings Privacy Policy.",
};

// Same reasoning as /legal/terms: no source content exists, and privacy policy
// text needs real legal review, not an improvised placeholder.
export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="flex flex-1 flex-col">
        <section className="px-4 py-24 md:px-12">
          <div className="mx-auto flex max-w-[1300px] flex-col gap-6">
            <h1 className="font-display text-5xl text-white md:text-6xl">Privacy Policy</h1>
            <p className="max-w-xl text-base text-gray">
              Our Privacy Policy is being finalised and will be published here before launch.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
