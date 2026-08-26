import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { founders } from "@/lib/founders";

export const metadata: Metadata = {
  title: "Contact | SEEABLE Hoardings",
  description: "Get in touch with the SEEABLE Hoardings team.",
};

// No support email or contact-form backend exists yet (Tech Stack doc §3 flags
// a serverless function + Resend/Postmark as the intended long-term solution,
// which needs a real decision, not a guess). Until then, this links to the one
// verified real contact channel available — the founder's LinkedIn.
const primaryContact = founders[0];

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="flex flex-1 flex-col">
        <section className="px-4 py-24 md:px-12">
          <div className="mx-auto flex max-w-[1300px] flex-col gap-8">
            <h1 className="font-display max-w-2xl text-5xl text-white md:text-6xl">Get in touch</h1>
            <p className="max-w-xl text-base text-gray">
              A dedicated contact form is on its way. In the meantime, reach the team directly.
            </p>
            {primaryContact.linkedin && (
              <a
                href={primaryContact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-2 border border-gold px-6 py-4 text-xs font-bold uppercase tracking-[0.14em] text-gold transition-colors hover:bg-gold hover:text-ink"
              >
                Message us on LinkedIn <span aria-hidden="true">→</span>
              </a>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
