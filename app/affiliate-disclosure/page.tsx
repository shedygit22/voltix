import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { affiliate, site } from "@/lib/site";
import { LegalLayout } from "@/components/legal-layout";

export const metadata: Metadata = pageMetadata({
  title: "Affiliate Disclosure",
  description:
    "How Voltix may earn commissions from qualifying purchases through affiliate links, at no extra cost to readers.",
  path: "/affiliate-disclosure",
});

export default function AffiliateDisclosurePage() {
  return (
    <LegalLayout
      title="Affiliate Disclosure"
      updated="December 19, 2026"
      path="/affiliate-disclosure"
      intro={`${site.name} is reader-supported. We believe you should always know how a website makes money, especially when it recommends products.`}
    >
      <h2>The short version</h2>
      <p>
        When affiliate links are active on this site, {site.name} may earn a commission if you buy a product after
        clicking one of our links. The commission comes from the seller, never from you: you pay the same price, or
        sometimes less.
      </p>

      <h2>Where things stand right now</h2>
      <p>
        This site is preparing to apply to the {affiliate.network}. At the time of writing, <strong>no affiliate
        partnership is active</strong> and product listings carry no affiliate links, no prices and no offers. We do not
        claim a partnership with AliExpress or any brand before it is approved. When links go live, this page will say
        so and each product entry will point to the approved offer.
      </p>

      <h2>What affiliate links are</h2>
      <p>
        An affiliate link is a normal link with a tracking parameter attached. If you click it and complete a purchase
        within the attribution window, the retailer records that we referred you and pays a commission. The retailer
        (not us) handles the sale, payment, shipping, returns and warranty.
      </p>

      <h2>Does it affect our recommendations?</h2>
      <p>
        No. We do not accept payment for placement in our guides, and a product&apos;s commission rate is never a factor
        in whether we mention it. When we have nothing positive to say about a product, we say that too. Any sponsored
        content would be clearly labelled and kept separate from editorial recommendations.
      </p>

      <h2>Prices and availability</h2>
      <p>
        Prices and offers belong to the seller and can change at any time. We show “check latest price” rather than
        guessing, and we never invent discounts or countdown timers. Always verify the current price on the seller&apos;s
        page.
      </p>

      <h2>Cookies</h2>
      <p>
        Retailers and affiliate networks may set cookies when you click a commercial link so that a purchase can be
        attributed. These are controlled by them; see our <a href="/privacy-policy">privacy policy</a> for more detail.
      </p>

      <h2>Questions</h2>
      <p>
        If anything here is unclear, email <a href={`mailto:${site.email}`}>{site.email}</a> or use the{" "}
        <a href="/contact">contact form</a>. We would rather over-explain than hide a commercial relationship.
      </p>
    </LegalLayout>
  );
}
