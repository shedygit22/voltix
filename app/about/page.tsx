import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ProductArt } from "@/components/product-art";
import { JsonLd } from "@/components/json-ld";
import { Icon } from "@/components/icons";

export const metadata: Metadata = pageMetadata({
  title: "About Voltix",
  description:
    "Voltix is an independent technology discovery platform for portable power and solar. Learn why we exist and how we research and recommend products.",
  path: "/about",
});

const values = [
  {
    icon: "shield",
    title: "Independence",
    text: "No brand can pay for a place in a guide. If we ever publish sponsored content, it will be labelled clearly and kept out of recommendations.",
  },
  {
    icon: "sliders",
    title: "Accuracy over volume",
    text: "We would rather publish fewer, better pages than a thousand thin ones. A null field is better than a guessed number.",
  },
  {
    icon: "leaf",
    title: "Clarity",
    text: "Watt-hours, surge loads and voltage windows are learnable. We explain them plainly, in international English, without hype.",
  },
];

const method = [
  {
    title: "Start from published specifications",
    text: "Capacity, output, chemistry, solar input and connector details come from manufacturer documentation. When a figure cannot be verified, we leave it out and say so.",
  },
  {
    title: "Translate specs into use",
    text: "A number is only useful in context. We model realistic runtimes with inverter losses and duty cycles, and explain where those estimates can break down.",
  },
  {
    title: "Weigh trade-offs, not winners",
    text: "Weight, price, charging speed, warranty and port availability matter differently to a camper and a homeowner. We describe the trade-off and who it suits.",
  },
  {
    title: "Keep it honest",
    text: "We do not claim hands-on testing unless it happened. We do not display ratings, reviews or prices we cannot verify. Affiliate relationships never change a recommendation.",
  },
  {
    title: "Correct and update",
    text: "Specifications change and mistakes happen. Corrections are welcome at any time through our contact page, and product data is kept separate from page code so it can be fixed quickly.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", href: "/" },
            { name: "About", href: "/about" },
          ]),
        ]}
      />
      <div className="container">
        <Breadcrumbs items={[{ name: "About", href: "/about" }]} />
      </div>

      <section className="about-hero container">
        <p className="eyebrow">About {site.name}</p>
        <h1>Technology discovery, explained without the hype.</h1>
        <p className="lede">
          {site.name} helps people discover smarter technology, understand their options, and make better buying
          decisions. We start with portable power, solar and the gadgets around them, and we are built to grow into
          other corners of consumer technology.
        </p>
      </section>

      <section className="container section-tight">
        <div className="split">
          <div className="page-hero-art">
            <ProductArt variant="home" />
          </div>
          <div className="prose" style={{ maxWidth: "none" }}>
            <h2>Why this site exists</h2>
            <p>
              Shopping for a power station is surprisingly hard. Listings shout about watts and watt-hours, but rarely
              explain that a fridge starts at three times its running load, that a 100W panel rarely delivers 100W, or
              that a battery can be rated for 500 cycles or 5,000 with the same marketing language.
            </p>
            <p>
              {site.name} exists to close that gap: an international technology publication that treats power products
              as engineering decisions rather than lifestyle impulses. We are independent, we are based online, and we
              write for readers in the United States, United Kingdom, Canada, Europe, Australia and anywhere else the
              products are sold.
            </p>
            <p>
              We are at the beginning of that journey. The catalogue is deliberately small and clearly marked as a
              preview while we verify products, and we would rather show you nothing than invent a price or a rating.
            </p>
          </div>
        </div>
      </section>

      <section className="container section-tight">
        <h2 style={{ fontSize: "1.5rem", marginBottom: 18 }}>What we stand for</h2>
        <div className="value-grid">
          {values.map((value) => (
            <div key={value.title} className="value-card card">
              <span className="value-icon">
                <Icon name={value.icon} size={18} />
              </span>
              <h3>{value.title}</h3>
              <p>{value.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section" id="editorial-standards" style={{ scrollMarginTop: 96 }}>
        <div className="container split">
          <div>
            <p className="eyebrow">Editorial standards</p>
            <h2 style={{ fontSize: "clamp(1.6rem, 2.8vw, 2.2rem)", marginBottom: 16 }}>How we research and recommend</h2>
            <p style={{ color: "var(--muted)" }}>
              Our recommendations come from available product information, verified specifications, intended use and
              practical buying considerations. That is a real method, and it has limits we are happy to state.
            </p>
            <p style={{ color: "var(--muted)" }}>
              We do not claim first-hand testing. We do not fabricate testimonials, awards or brand partnerships. Where
              we are unsure, we say so and leave the field empty.
            </p>
            <Link href="/contact" className="text-link">
              Suggest a correction <Icon name="arrow-right" size={14} />
            </Link>
          </div>
          <ol className="method-list">
            {method.map((step, index) => (
              <li key={step.title}>
                <span className="method-num" aria-hidden="true">
                  {index + 1}
                </span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container section-tight">
        <div className="cta-band">
          <div>
            <h2>Questions, corrections or a product to suggest?</h2>
            <p>
              We read everything. For partnership enquiries, use the contact form and choose “Partnership or
              collaboration”.
            </p>
          </div>
          <Link href="/contact" className="btn btn-primary">
            Contact us
            <Icon name="arrow-right" size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
