import { NewsletterForm } from "./newsletter-form";
import { Icon } from "./icons";

export function NewsletterSection({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <section className="newsletter-inline card">
        <div>
          <h2>
            <Icon name="mail" size={20} /> The Voltix briefing
          </h2>
          <p>New guides and comparisons, a few times a month.</p>
        </div>
        <NewsletterForm compact />
      </section>
    );
  }
  return (
    <section className="newsletter-section">
      <div className="container newsletter-inner">
        <div className="newsletter-copy">
          <p className="eyebrow eyebrow-light">The Voltix briefing</p>
          <h2>Useful power knowledge, without the hype.</h2>
          <p>
            New buying guides, comparisons and practical explainers, sent a few times a month. Written for people who
            want to understand the numbers, not just the marketing.
          </p>
        </div>
        <div className="newsletter-form-wrap">
          <NewsletterForm />
        </div>
      </div>
    </section>
  );
}
