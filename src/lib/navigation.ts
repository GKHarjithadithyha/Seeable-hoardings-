// Shared nav config for Header + Footer — single source so the two never drift.
// On-page anchors resolve once their sections land (Phase 2+); secondary page
// routes resolve once their stubs land (Phase 7). See IMPLEMENTATION_PLAN.md.

export interface NavLink {
  label: string;
  href: string;
}

export const sectionLinks: NavLink[] = [
  { label: "How it works", href: "#solution" },
  { label: "Audiences", href: "#audiences" },
  { label: "Technology", href: "#digital-infrastructure" },
  { label: "Trust", href: "#trust" },
];

export const audienceLinks: NavLink[] = [
  { label: "For advertisers", href: "/advertisers" },
  { label: "For agencies", href: "/agencies" },
  { label: "For owners", href: "/owners" },
];

export const companyLinks: NavLink[] = [
  { label: "About", href: "/about" },
  { label: "Founders", href: "/founders" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];

export const legalLinks: NavLink[] = [
  { label: "Terms", href: "/legal/terms" },
  { label: "Privacy", href: "/legal/privacy" },
];
