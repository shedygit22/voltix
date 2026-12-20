import Link from "next/link";
import Image from "next/image";
import type { Article, Block } from "@/lib/types";
import { formatDate } from "@/lib/format";
import { editorial, site } from "@/lib/site";
import { getProductById } from "@/lib/products";
import { relatedArticles } from "@/lib/comparisons";
import { Breadcrumbs } from "./breadcrumbs";
import { AffiliateNote, ProductCard } from "./product-card";
import { Icon } from "./icons";
import { NewsletterSection } from "./newsletter-section";
import { AdSlot } from "./ad-slot";
import { adUnitFor } from "@/lib/ads";

function headingId(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "p":
      return <p>{block.text}</p>;
    case "h2":
      return (
        <h2 id={headingId(block.text)}>{block.text}</h2>
      );
    case "h3":
      return <h3>{block.text}</h3>;
    case "ul":
      return (
        <ul>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      );
    case "callout":
      return (
        <aside className="prose-callout">
          <p className="prose-callout-title">
            <Icon name="spark" size={16} /> {block.title}
          </p>
          <p>{block.text}</p>
        </aside>
      );
    case "table":
      return (
        <div className="prose-table-wrap">
          <table>
            <thead>
              <tr>
                {block.headers.map((h) => (
                  <th key={h} scope="col">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, index) => (
                <tr key={index}>
                  {row.map((cell, cellIndex) =>
                    cellIndex === 0 ? (
                      <th key={cellIndex} scope="row">
                        {cell}
                      </th>
                    ) : (
                      <td key={cellIndex}>{cell}</td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "quote":
      return (
        <blockquote>
          <p>{block.text}</p>
          {block.cite && <cite>{block.cite}</cite>}
        </blockquote>
      );
    default:
      return null;
  }
}

export function ArticleLayout({ article }: { article: Article }) {
  const sectionPath = article.kind === "guide" ? "/buying-guides" : "/comparisons";
  const sectionName = article.kind === "guide" ? "Buying guides" : "Comparisons";
  const toc = article.body.filter((b): b is Extract<Block, { type: "h2" }> => b.type === "h2");
  const related = relatedArticles(article);
  const relatedProducts = (article.relatedProductIds ?? [])
    .map((id) => getProductById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <>
      <div className="container">
        <Breadcrumbs
          items={[
            { name: sectionName, href: sectionPath },
            { name: article.title, href: `${sectionPath}/${article.slug}` },
          ]}
        />
      </div>

      <article className="article-page">
        <header className="container article-header">
          <p className="eyebrow">{article.label}</p>
          <h1>{article.title}</h1>
          <p className="article-deck">{article.excerpt}</p>
          <div className="article-meta">
            <span className="article-author">
              <span className="avatar" aria-hidden="true">
                V
              </span>
              {article.author}
            </span>
            <span className="meta-dot" aria-hidden="true" />
            <time dateTime={article.published}>Published {formatDate(article.published)}</time>
            {article.updated && (
              <>
                <span className="meta-dot" aria-hidden="true" />
                <time dateTime={article.updated}>Updated {formatDate(article.updated)}</time>
              </>
            )}
            <span className="meta-dot" aria-hidden="true" />
            <span>{article.readingMinutes} min read</span>
          </div>
        </header>

        {article.image && (
          <div className="container">
            <figure className="article-hero">
              <Image
                src={article.image}
                alt={article.imageAlt ?? article.title}
                width={1600}
                height={900}
                sizes="(min-width: 1180px) 1132px, 100vw"
                className="article-hero-img"
                priority
              />
            </figure>
          </div>
        )}

        <div className="container article-layout">
          <div className="article-main">
            <AffiliateNote />
            <div className="prose">
              {article.body.map((block, index) => (
                <BlockView key={index} block={block} />
              ))}
            </div>

            {article.faq && article.faq.length > 0 && (
              <section className="article-faq" aria-labelledby="article-faq-title">
                <h2 id="article-faq-title" className="related-title">
                  Frequently asked questions
                </h2>
                <div className="faq">
                  {article.faq.map((item) => (
                    <details key={item.question} className="faq-item">
                      <summary>{item.question}</summary>
                      <p>{item.answer}</p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            <AdSlot unit={adUnitFor("article-inline")} label="Sponsored content" minHeight={120} />

            <div className="article-author-box card">
              <span className="avatar avatar-lg" aria-hidden="true">
                V
              </span>
              <div>
                <p className="eyebrow-sm">Written by</p>
                <h2>{article.author}</h2>
                <p>
                  The {site.name} editorial team researches products from manufacturer specifications, official
                  documentation and practical energy maths. We do not claim hands-on testing. Read our{" "}
                  <Link href={editorial.methodologyAnchor}>editorial standards</Link>.
                </p>
              </div>
            </div>
          </div>

          <aside className="article-aside">
            {toc.length > 0 && (
              <nav className="toc card" aria-label="On this page">
                <p className="toc-title">On this page</p>
                <ol>
                  {toc.map((item) => (
                    <li key={item.text}>
                      <a href={`#${headingId(item.text)}`}>{item.text}</a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}
            <div className="aside-note card">
              <p className="eyebrow-sm">Editorial note</p>
              <p>
                Specs and prices change. Always confirm details on the seller&apos;s listing before buying, and check
                the warranty available in your country.
              </p>
              <Link href="/about#editorial-standards" className="text-link">
                Our standards <Icon name="arrow-right" size={14} />
              </Link>
            </div>
            <AdSlot unit={adUnitFor("article-sidebar")} label="Advertisement" minHeight={600} mobileMinHeight={250} />
          </aside>
        </div>

        {relatedProducts.length > 0 && (
          <section className="container article-related">
            <h2 className="related-title">Products mentioned in this guide</h2>
            <div className="product-grid product-grid-3">
              {relatedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        )}

        {related.length > 0 && (
          <section className="container article-related">
            <h2 className="related-title">Keep reading</h2>
            <div className="related-list">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`${item.kind === "guide" ? "/buying-guides" : "/comparisons"}/${item.slug}`}
                  className="related-item card"
                >
                  <span className="tag tag-soft">{item.label}</span>
                  <h3>{item.title}</h3>
                  <span className="read-more">
                    Read guide <Icon name="arrow-right" size={14} />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>

      <NewsletterSection />
    </>
  );
}
