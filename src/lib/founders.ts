export interface Founder {
  name: string;
  title: string;
  shortBio: string;
  longerBio?: string;
  linkedin?: string;
  otherSocial?: { label: string; href: string };
}

// Source: founders-page-content.md. Per that doc's component spec (§3): missing
// fields (photo, Instagram, a blocked network card) render as absent, not as
// broken placeholders — there is no `photo` field here for that reason, and the
// blocked network-card preview URL is intentionally left out (it currently
// redirects to a Vercel login screen, not a real page).
export const founders: Founder[] = [
  {
    name: "G K Harjith Adithyha",
    title: "Founder & CEO",
    shortBio:
      "I turn bold ideas into scalable products and ventures — driven by an entrepreneurial mindset and relentless curiosity.",
    longerBio:
      "My entrepreneurial journey started with a single question: what would it look like if the best ideas actually got built? From competing in hackathons to founding multiple ventures, every step has been about closing the gap between vision and reality. Open to co-founding opportunities, advisory roles, and strategic investments aligned with a long-term vision of building products that redefine industries.",
    linkedin: "https://www.linkedin.com/in/gkharjithadithyha",
  },
  {
    name: "Rasswanth",
    title: "Co-Founder / CEO",
    // No bio provided yet for this entry (founders-page-content.md §2.2, §4).
    shortBio: "",
    otherSocial: { label: "rasswanth.vercel.app", href: "https://rasswanth.vercel.app/" },
  },
];
