// Visible text here must stay byte-identical to the JSON-LD `text` fields below —
// SEO/AEO content doc §6 flags mismatches as a search-engine trust-signal issue.
const faqs = [
  {
    question: "What is OOH marketing?",
    answer:
      "OOH (out-of-home) marketing is advertising placed in public spaces — billboards, digital hoardings, transit ads, and street furniture — that reaches people while they're outside the home. It's one of the oldest advertising formats and remains highly effective for local and brand-awareness campaigns.",
  },
  {
    question: "What is the difference between OOH and DOOH?",
    answer:
      "OOH is the broad category of outdoor advertising, including static billboards. DOOH (digital out-of-home) refers specifically to advertising shown on digital screens, which can display multiple campaigns on rotation and be updated remotely — unlike a printed static hoarding.",
  },
  {
    question: "How does booking a hoarding online work on SEEABLE Hoardings?",
    answer:
      "Search available hoardings by location and dates, select inventory, upload your creative, and complete payment — SEEABLE Hoardings handles availability holds, creative approval, and booking confirmation in one workflow instead of manual back-and-forth with an owner.",
  },
  {
    question: "What is proof of display in outdoor advertising?",
    answer:
      "Proof of display is evidence that a campaign's creative actually appeared on a hoarding or screen — for digital inventory, this means device playback logs distinguishing scheduled, delivered, and played content, rather than simply assuming a booking equals a broadcast.",
  },
  {
    question: "How much does OOH advertising cost?",
    answer:
      "OOH advertising cost depends on location, hoarding size, static vs. digital format, duration, and demand. SEEABLE Hoardings shows transparent, comparable pricing per hoarding upfront, so advertisers can compare cost across locations before booking.",
  },
  {
    question: "How do I list my hoarding or digital screen as an owner?",
    answer:
      "Register as a hoarding owner, submit your inventory details for verification, set pricing and availability, and your listing becomes bookable to advertisers and agencies once approved.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function Faq() {
  return (
    <section id="faq" className="border-t border-hairline bg-ink px-4 py-24 md:px-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="mx-auto flex max-w-[1300px] flex-col gap-12">
        <h2 className="font-display max-w-2xl text-4xl text-white md:text-5xl">
          Frequently asked questions about OOH marketing and SEEABLE Hoardings
        </h2>

        <div className="flex flex-col divide-y divide-hairline border-t border-hairline">
          {faqs.map((faq) => (
            <details key={faq.question} className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-white marker:content-none">
                {faq.question}
                <span
                  aria-hidden="true"
                  className="shrink-0 text-xl text-gold transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-4 max-w-2xl text-sm text-gray">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
