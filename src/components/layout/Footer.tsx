import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/logo/seeable-hoardings-lockup-dark-transparent.png";
import { sectionLinks, audienceLinks, companyLinks, legalLinks } from "@/lib/navigation";

function FooterColumn({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div className="flex flex-col gap-4">
      <p className="text-xs font-bold uppercase tracking-[0.12em] text-gray">{title}</p>
      <ul className="flex flex-col gap-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-sm text-white transition-colors hover:text-gold"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-hairline bg-ink">
      <div className="mx-auto max-w-[1300px] px-4 py-24 md:px-12">
        <div className="grid grid-cols-1 gap-24 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="flex flex-col gap-4">
            <Image src={logo} alt="SEEABLE Hoardings" className="h-16 w-auto" />
            <p className="max-w-xs text-sm text-gray">
              We help media owners fill their inventory and help advertisers book it —
              transparently, and in one place.
            </p>
          </div>

          <FooterColumn title="Product" links={[sectionLinks[0], ...audienceLinks]} />
          <FooterColumn title="Company" links={companyLinks} />
          <FooterColumn title="Legal" links={legalLinks} />
        </div>

        <div className="mt-24 flex flex-col gap-2 border-t border-hairline pt-6 text-xs text-gray md:flex-row md:items-center md:justify-between">
          <p>© {year} SEEABLE Hoardings. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
