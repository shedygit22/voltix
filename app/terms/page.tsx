import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { LegalLayout } from "@/components/legal-layout";

export const metadata: Metadata = pageMetadata({
  title: "Terms & Conditions",
  description: "The terms that apply when you use the Voltix website, including content accuracy, external links and liability.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalLayout
      title="Terms & Conditions"
      updated="December 19, 2026"
      path="/terms"
      intro={`These terms govern your use of ${site.url}. By using the site, you agree to them. If you do not agree, please stop using the site.`}
    >
      <h2>1. The service</h2>
      <p>
        {site.name} is an informational website about technology products. We publish guides, comparisons and product
        data. We do not sell products, take orders or handle shipping, returns or warranties.
      </p>

      <h2>2. No professional advice</h2>
      <p>
        Content is for general information only and is not professional electrical, engineering, legal or safety
        advice. Working with mains electricity, lithium batteries, generators or solar installations can be dangerous.
        Always follow local regulations, manufacturer instructions and the guidance of a qualified electrician. Never run
        a fuel generator indoors, and never back-feed a home&apos;s wiring through a wall outlet.
      </p>

      <h2>3. Accuracy of information</h2>
      <p>
        We work from manufacturer-published specifications and take care with our explanations, but specifications
        change and errors can happen. We make no warranty that content is complete, current or error-free. Always verify
        capacity, output, compatibility, price and warranty on the seller&apos;s current listing. See something wrong?
        Please <a href="/contact">tell us</a>.
      </p>

      <h2>4. External links and affiliate links</h2>
      <p>
        The site links to third-party websites, including retailers. Those sites have their own terms and privacy
        policies, and we are not responsible for their content or conduct. Some links may be affiliate links, as
        explained in our <a href="/affiliate-disclosure">affiliate disclosure</a>.
      </p>

      <h2>5. Intellectual property</h2>
      <p>
        The text, layout, illustrations and design of this site are owned by {site.legalName} unless stated otherwise,
        and are protected by copyright. You may share links and short quotations with attribution. You may not copy
        substantial parts of the site to train models, republish entire articles, or resell our content without written
        permission. Brand names mentioned on the site belong to their owners and are used for identification only.
      </p>

      <h2>6. Acceptable use</h2>
      <ul>
        <li>Do not use the site to break the law or infringe anyone&apos;s rights.</li>
        <li>Do not attempt to interfere with, scrape at scale, or overload the site or its infrastructure.</li>
        <li>Do not send abusive, misleading or unlawful content through our forms.</li>
        <li>Do not present our content as your own or as professional advice you gave.</li>
      </ul>

      <h2>7. User submissions</h2>
      <p>
        If you send us a message, suggestion or correction, you grant us permission to use it to improve the site. We
        will not publish your personal details without asking.
      </p>

      <h2>8. Disclaimer of warranties</h2>
      <p>
        The site is provided “as is” and “as available”, without warranties of any kind, express or implied, to the
        fullest extent permitted by law, including fitness for a particular purpose and non-infringement.
      </p>

      <h2>9. Limitation of liability</h2>
      <p>
        To the fullest extent permitted by law, {site.legalName} is not liable for indirect, incidental, special or
        consequential damages, or for losses arising from purchases, installations or decisions made based on the
        content of this site. Nothing in these terms limits liability that cannot be limited by law, such as for fraud or
        death or personal injury caused by negligence.
      </p>

      <h2>10. Governing law</h2>
      <p>
        These terms are governed by the laws applicable to the operator of the site. If you are a consumer, you also
        keep the protections of the mandatory laws of your own country of residence.
      </p>

      <h2>11. Changes</h2>
      <p>
        We may update these terms as the site evolves. The date at the top indicates the latest version, and continued
        use of the site after changes means you accept them.
      </p>

      <h2>12. Contact</h2>
      <p>
        Questions about these terms? Email <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </LegalLayout>
  );
}
