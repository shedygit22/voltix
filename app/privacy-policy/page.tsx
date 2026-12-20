import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { LegalLayout } from "@/components/legal-layout";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How Voltix handles data from contact forms, newsletter subscriptions, analytics, cookies and affiliate links.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout
      title="Privacy Policy"
      updated="December 19, 2026"
      path="/privacy-policy"
      intro={`This policy explains what information ${site.name} collects when you visit ${site.url}, how we use it, and the choices you have.`}
    >
      <h2>1. Who we are</h2>
      <p>
        {site.legalName} (“{site.name}”, “we”, “us”) operates this website. For privacy questions, contact us at{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>

      <h2>2. Information we collect</h2>
      <ul>
        <li>
          <strong>Information you give us.</strong> When you use the contact form we collect your name, email address,
          topic and message. When you subscribe to the newsletter we collect your email address.
        </li>
        <li>
          <strong>Technical information.</strong> Like most websites, our hosting provider processes standard server
          logs such as IP address, browser type, requested pages and timestamps for security and reliability.
        </li>
        <li>
          <strong>Analytics.</strong> If analytics is enabled on the site, we may collect aggregated usage data such as
          pages viewed, approximate region and referral source. Where required by law, analytics cookies are only set
          with your consent.
        </li>
        <li>
          <strong>Cookies and similar technologies.</strong> Cookies may be used for essential functionality,
          analytics, and affiliate attribution as described below.
        </li>
      </ul>

      <h2>3. How we use information</h2>
      <ul>
        <li>To reply to your messages and handle corrections or partnership enquiries.</li>
        <li>To send the newsletter you asked for (you can unsubscribe at any time).</li>
        <li>To understand which pages are useful and improve the site.</li>
        <li>To keep the site secure, prevent abuse and comply with legal obligations.</li>
      </ul>

      <h2>4. Legal bases (EEA and UK visitors)</h2>
      <p>
        Where the GDPR or UK GDPR applies, we rely on: your consent (newsletter, non-essential cookies), our legitimate
        interests in operating and improving the site, and the performance of a request you make (answering your
        message).
      </p>

      <h2>5. Cookies and analytics</h2>
      <p>
        Essential cookies keep the site working. Analytics cookies, if used, help us understand traffic in aggregate.
        Affiliate networks may set cookies when you click a commercial link (see section 6). You can block or delete
        cookies in your browser settings; some features may stop working as a result.
      </p>

      <h2>6. Affiliate links, advertising and third parties</h2>
      <p>
        When affiliate links are active, clicking one may take you to a retailer such as AliExpress, which may set
        its own cookies to attribute a purchase. Those cookies are controlled by the retailer or affiliate network, not
        by us, and their privacy policies apply. We may also use service providers for hosting (for example Vercel),
        email delivery and analytics, which process data on our behalf under their own terms.
      </p>
      <p>
        If advertising is displayed on this site (for example through an ad network such as Adsterra), the ad provider
        and its partners may use cookies, device identifiers and similar technologies to deliver, cap and measure ads.
        Where required by law, ads that rely on non-essential cookies are only shown after you consent. You can manage
        cookies in your browser and review the ad provider&apos;s own privacy policy for details of its processing.
      </p>

      <h2>7. Retention</h2>
      <p>
        Contact messages are kept only as long as needed to handle the enquiry and any follow-up, then deleted.
        Newsletter addresses are kept until you unsubscribe. Server logs are retained by our host for a limited period.
      </p>

      <h2>8. Your rights</h2>
      <p>
        Depending on where you live, you may have the right to access, correct, export or delete your personal data,
        object to processing, or withdraw consent. California residents may have additional rights under the CCPA/CPRA,
        including the right not to be discriminated against for exercising them. To make a request, email{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>. You can also complain to your local data protection authority.
      </p>

      <h2>9. International transfers</h2>
      <p>
        We serve an international audience, so data may be processed in countries outside yours, including the United
        States. Where required, service providers use appropriate safeguards such as standard contractual clauses.
      </p>

      <h2>10. Children</h2>
      <p>This site is not directed at children under 13, and we do not knowingly collect their personal data.</p>

      <h2>11. Security</h2>
      <p>
        We use reasonable technical measures to protect information, but no website or transmission is completely
        secure. Please do not send sensitive personal information through our forms.
      </p>

      <h2>12. Changes to this policy</h2>
      <p>
        We may update this policy from time to time. The date at the top of this page shows the latest revision, and
        significant changes will be highlighted on the site.
      </p>

      <h2>13. Contact</h2>
      <p>
        Questions about this policy? Email <a href={`mailto:${site.email}`}>{site.email}</a> or use our{" "}
        <a href="/contact">contact form</a>.
      </p>
    </LegalLayout>
  );
}
