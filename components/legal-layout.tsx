import Link from "next/link";
import { Breadcrumbs } from "./breadcrumbs";

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Affiliate Disclosure", href: "/affiliate-disclosure" },
  { label: "Terms & Conditions", href: "/terms" },
];

interface LegalLayoutProps {
  title: string;
  updated: string;
  path: string;
  intro?: string;
  children: React.ReactNode;
}

export function LegalLayout({ title, updated, path, intro, children }: LegalLayoutProps) {
  return (
    <>
      <div className="container">
        <Breadcrumbs items={[{ name: title, href: path }]} />
      </div>
      <div className="container legal-page">
        <div className="legal-layout">
          <nav className="legal-nav card" aria-label="Legal pages">
            <p>Legal</p>
            {legalLinks.map((link) => (
              <Link key={link.href} href={link.href} aria-current={link.href === path ? "page" : undefined}>
                {link.label}
              </Link>
            ))}
          </nav>
          <article className="legal-body">
            <h1>{title}</h1>
            <p className="updated">Last updated: {updated}</p>
            {intro && <p>{intro}</p>}
            {children}
          </article>
        </div>
      </div>
    </>
  );
}
