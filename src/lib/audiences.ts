import type { StaticImageData } from "next/image";
import advertiserImage from "@/assets/photos/map-search-ui-mockup.webp";
import agencyImage from "@/assets/photos/phone-negotiation-flatlay.webp";
import ownerImage from "@/assets/photos/static-billboard-low-angle.webp";

export interface Audience {
  id: string;
  tabLabel: string;
  heading: string;
  bullets: string[];
  image: StaticImageData;
  imageAlt: string;
  ctaHref: string;
  // Anchor text per SEO/AEO content doc §5 internal linking recommendations.
  ctaLabel: string;
}

// Single source of truth for audience content — used by AudienceTabs (#audiences
// on the landing page) and the /advertisers, /agencies, /owners stub pages, so
// the two never drift. Bullets are the SEO/AEO content doc's §2.5 paragraphs,
// split into their natural clauses (the doc gives one paragraph per audience,
// not bullets; the architecture doc calls for "3 bullets + CTA each", §4.4).
export const audiences: Audience[] = [
  {
    id: "advertiser",
    tabLabel: "Advertiser",
    heading: "For advertisers",
    bullets: [
      "Search and book OOH advertising inventory directly.",
      "Compare hoardings by location, price, and reach, and upload your creative.",
      "Monitor your campaign from booking to completion.",
    ],
    image: advertiserImage,
    imageAlt:
      "Product screenshot of the SEEABLE Hoardings map search dashboard, showing available billboards and digital screens plotted across a city map.",
    ctaHref: "/advertisers",
    ctaLabel: "Book outdoor advertising",
  },
  {
    id: "agency",
    tabLabel: "Agency",
    heading: "For agencies",
    bullets: [
      "Manage OOH campaigns for multiple clients and locations from one dashboard.",
      "Compare inventory across owners and build media plans.",
      "Generate consolidated client reports.",
    ],
    image: agencyImage,
    imageAlt:
      "A cluttered desk with a phone mid-call, sticky notes, and printed spreadsheets — the fragmented, manual way OOH campaigns are coordinated today.",
    ctaHref: "/agencies",
    ctaLabel: "Manage OOH campaigns for clients",
  },
  {
    id: "owner",
    tabLabel: "Owner",
    heading: "For hoarding owners",
    bullets: [
      "List your billboards or digital hoardings.",
      "Manage pricing and availability, and reach advertisers directly.",
      "Reduce vacant inventory and manual negotiation.",
    ],
    image: ownerImage,
    imageAlt: "A digital billboard advertisement mounted beside a busy road at dusk.",
    ctaHref: "/owners",
    ctaLabel: "List your hoarding",
  },
];
