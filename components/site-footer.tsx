import Link from "next/link";
import { footerLinks, site } from "@/lib/site";
import { Logo } from "./logo";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <Logo />
          <p>
            A technology discovery publication for portable power, solar and the gadgets around them. We explain the
            trade-offs so you can choose for yourself.
          </p>
          <p className="footer-email">
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        </div>
        <nav className="footer-col" aria-label="Explore">
          <h2>Explore</h2>
          <ul>
            {footerLinks.explore.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav className="footer-col" aria-label="Company">
          <h2>Company</h2>
          <ul>
            {footerLinks.company.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav className="footer-col" aria-label="Legal">
          <h2>Legal</h2>
          <ul>
            {footerLinks.legal.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="container footer-bottom">
        <p>
          © {year} {site.legalName}. All rights reserved.
        </p>
        <p className="footer-disclosure">
          {site.name} may earn commissions from qualifying purchases made through links on this site. This never affects
          the price you pay. Read our <Link href="/affiliate-disclosure">affiliate disclosure</Link>.
        </p>
      </div>
    </footer>
  );
}
