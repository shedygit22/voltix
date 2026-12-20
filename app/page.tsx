import Link from "next/link";
import Image from "next/image";
import { activeCategories } from "@/lib/categories";
import { featuredProducts } from "@/lib/products";
import { latestArticles } from "@/lib/comparisons";
import { getArticle } from "@/lib/comparisons";
import { allArticles } from "@/lib/comparisons";
import { pageMetadata } from "@/lib/seo";
import { ProductArt } from "@/components/product-art";
import { ProductGrid } from "@/components/product-card";
import { ArticleGrid } from "@/components/article-card";
import { CategoryCard } from "@/components/category-card";
import { SectionHeading } from "@/components/section-heading";
import { NewsletterSection } from "@/components/newsletter-section";
import { Icon } from "@/components/icons";
import { AdSlot } from "@/components/ad-slot";
import { adUnitFor } from "@/lib/ads";

export const metadata = pageMetadata({
  title: "Portable Power, Solar & Smart Energy Guides",
  description:
    "Discover portable power stations, solar generators, panels and smart energy gadgets. Independent buying guides and comparisons from Voltix.",
  path: "/",
});

const educationSlugs = ["what-does-1000wh-mean", "how-many-watts-to-power-your-home", "lifepo4-vs-lithium-ion"];

const whyVoltix = [
  {
    icon: "sliders",
    title: "Spec-first, not slogan-first",
    text: "We compare watt-hours, output, voltage and chemistry, and explain what each number actually means for you.",
  },
  {
    icon: "shield",
    title: "No paid rankings",
    text: "Brands cannot buy a place in our guides. Recommendations are based on published specifications and fit for use.",
  },
  {
    icon: "info",
    title: "Honest about limits",
    text: "Every product entry lists drawbacks as well as strengths, and we never invent prices, ratings or test results.",
  },
  {
    icon: "refresh",
    title: "Built to be updated",
    text: "Specs change and models get replaced. Our catalogue and guides are structured to be corrected quickly.",
  },
];

export default function HomePage() {
  const stations = featuredProducts("solar-power-stations", 3);
  const panels = featuredProducts("solar-panels", 3);
  const banks = featuredProducts("power-banks", 3);
  const latest = latestArticles(3);
  const comparisons = latestArticles(2, "comparison");
  const education = educationSlugs.map((slug) => getArticle(slug)).filter((a) => a !== undefined);

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="hero-eyebrow">
              <span className="dot">
                <Icon name="bolt" size={11} />
              </span>
              Independent power guides
            </span>
            <h1>
              Power <em>Smarter.</em>
              <br />
              Live Better.
            </h1>
            <p className="hero-lede">
              Discover portable power stations, solar generators, panels and smart energy gadgets. Explore useful
              guides and compare products before making your next purchase.
            </p>
            <div className="hero-actions">
              <Link href="/solar-power-stations" className="btn btn-primary">
                Explore Power Solutions
                <Icon name="arrow-right" size={17} />
              </Link>
              <Link href="/buying-guides" className="btn btn-secondary">
                Read Buying Guides
              </Link>
            </div>
            <div className="hero-stats">
              <div className="stat">
                <strong>{activeCategories.length}</strong>
                <span>Product categories</span>
              </div>
              <div className="stat">
                <strong>{allArticles.length}</strong>
                <span>Guides &amp; comparisons</span>
              </div>
              <div className="stat">
                <strong>0</strong>
                <span>Paid rankings</span>
              </div>
            </div>
          </div>
          <div className="hero-art">
            <div className="hero-art-card">
              <Image
                src="/images/hero-power.jpg"
                alt="Portable power station on a picnic table connected to a folding solar panel at a mountain campsite"
                fill
                priority
                sizes="(min-width: 960px) 560px, 100vw"
                className="hero-art-img"
              />
            </div>
            <div className="hero-float hero-float-a">
              <span className="hero-float-icon">
                <Icon name="sun" size={16} />
              </span>
              <span>
                Solar-ready
                <small>Panels matched to your station</small>
              </span>
            </div>
            <div className="hero-float hero-float-b">
              <span className="hero-float-icon">
                <Icon name="battery" size={16} />
              </span>
              <span>
                Wh before watts
                <small>The number that sets runtime</small>
              </span>
            </div>
          </div>
        </div>
        <div className="container">
          <div className="trust-strip">
            <div className="trust-inner">
              <span>
                <Icon name="sliders" size={15} /> Spec-first comparisons
              </span>
              <span>
                <Icon name="shield" size={15} /> Independent research
              </span>
              <span>
                <Icon name="leaf" size={15} /> Solar &amp; portable power
              </span>
              <span>
                <Icon name="refresh" size={15} /> Updated as products change
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Start here"
            title="Featured categories"
            description="Three places to start, from whole-home backup to the charger in your bag."
            href="/search"
            linkLabel="Browse everything"
          />
          <div className="category-grid">
            {activeCategories.map((category) => (
              <CategoryCard key={category.slug} category={category} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <SectionHeading
            eyebrow="Portable power"
            title="Popular portable power stations"
            description="Preview listings in the 250Wh to 2kWh range, grouped by what they do well."
            href="/solar-power-stations"
            linkLabel="All power stations"
          />
          <ProductGrid products={stations} />
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <SectionHeading
            eyebrow="Go solar"
            title="Solar panel recommendations"
            description="Folding panels for travel, rigid panels for roofs and everything you need to connect them."
            href="/solar-panels"
            linkLabel="All solar panels"
          />
          <ProductGrid products={panels} />
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <SectionHeading
            eyebrow="Everyday carry"
            title="Power banks & charging gadgets"
            description="The lighter end of portable power: laptops, phones, cameras and the bricks that keep them alive."
            href="/power-banks"
            linkLabel="All power banks"
          />
          <ProductGrid products={banks} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="The guides"
            title="Latest buying guides"
            description="Practical explanations written to help you decide, not just to fill a page."
            href="/buying-guides"
            linkLabel="All buying guides"
          />
          <ArticleGrid articles={latest} />
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <SectionHeading
            eyebrow="Head to head"
            title="Product comparisons"
            description="Two options, one decision. We compare the specs and the trade-offs."
            href="/comparisons"
            linkLabel="All comparisons"
          />
          <div className="comparison-strip">
            {comparisons.map((article) => (
              <Link key={article.slug} href={`/comparisons/${article.slug}`} className="comparison-teaser card">
                <span className="comparison-teaser-art" aria-hidden="true">
                  <ProductArt variant={article.art} />
                </span>
                <span>
                  <span className="tag tag-soft">{article.label}</span>
                  <h3>{article.title}</h3>
                  <p>{article.readingMinutes} min read</p>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Learn the basics"
            title="Technology tips & education"
            description="Short explainers that make the rest of the site easier to read."
            href="/buying-guides"
            linkLabel="All explainers"
          />
          <div className="article-grid">
            {education.map((article) =>
              article ? (
                <article key={article.slug} className="article-card card">
                  <div className="article-card-body">
                    <div className="article-card-meta">
                      <span className="tag tag-soft">{article.topic}</span>
                      <span className="meta-dot" aria-hidden="true" />
                      <span>{article.readingMinutes} min read</span>
                    </div>
                    <h3 className="article-card-title">
                      <Link href={`/buying-guides/${article.slug}`}>{article.title}</Link>
                    </h3>
                    <p className="article-card-excerpt">{article.excerpt}</p>
                    <div className="article-card-footer">
                      <span>Explainer</span>
                      <Link href={`/buying-guides/${article.slug}`} className="read-more">
                        Read <Icon name="arrow-right" size={14} />
                      </Link>
                    </div>
                  </div>
                </article>
              ) : null,
            )}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Why Voltix"
            title="Research you can check"
            description="We would rather explain a trade-off than pretend there is one perfect product."
          />
          <div className="why-grid">
            {whyVoltix.map((item) => (
              <div key={item.title} className="why-card card">
                <span className="value-icon">
                  <Icon name={item.icon} size={18} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="container">
        <AdSlot unit={adUnitFor("home-inline")} label="Advertisement" minHeight={90} mobileMinHeight={250} />
      </div>

      <NewsletterSection />
    </>
  );
}
