import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products, relatedProducts } from "@/lib/products";
import { getCategory } from "@/lib/categories";
import { formatDate, formatMah, formatPrice, formatWatts, formatWh } from "@/lib/format";
import { productJsonLd, productMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { affiliate, sponsoredRel, withAffiliateTracking } from "@/lib/site";
import { latestArticles } from "@/lib/comparisons";
import { ProductMedia } from "@/components/product-media";
import { AffiliateNote, ProductGrid } from "@/components/product-card";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ArticleCard } from "@/components/article-card";
import { NewsletterSection } from "@/components/newsletter-section";
import { JsonLd } from "@/components/json-ld";
import { Icon } from "@/components/icons";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Product not found" };
  return productMetadata(product);
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const category = getCategory(product.category)!;
  const related = relatedProducts(product, 3);
  const reading = latestArticles(3);

  const specs: { label: string; value: string }[] = [];
  if (product.specs.capacityWh) specs.push({ label: "Battery capacity", value: formatWh(product.specs.capacityWh)! });
  if (product.specs.outputW) specs.push({ label: "AC output (continuous)", value: formatWatts(product.specs.outputW)! });
  if (product.specs.maxOutputW) specs.push({ label: "Max output", value: formatWatts(product.specs.maxOutputW)! });
  if (product.specs.chemistry) specs.push({ label: "Battery chemistry", value: product.specs.chemistry });
  if (product.specs.solarInputW) specs.push({ label: "Max solar input", value: formatWatts(product.specs.solarInputW)! });
  if (product.specs.batteryMah) specs.push({ label: "Battery capacity", value: formatMah(product.specs.batteryMah)! });
  if (product.specs.panelWatts) specs.push({ label: "Rated panel power", value: formatWatts(product.specs.panelWatts)! });

  return (
    <>
      <JsonLd
        data={[
          productJsonLd(product),
          breadcrumbJsonLd([
            { name: "Home", href: "/" },
            { name: category.shortName, href: category.href },
            { name: product.name, href: `/products/${product.slug}` },
          ]),
        ]}
      />
      <div className="container">
        <Breadcrumbs
          items={[
            { name: category.shortName, href: category.href },
            { name: product.name, href: `/products/${product.slug}` },
          ]}
        />
      </div>

      <div className="container">
        <div className="product-detail">
          <div>
            <div className="product-detail-media">
              <ProductMedia product={product} priority sizes="(min-width: 960px) 560px, 100vw" />
              {!product.image && (
                <p className="media-caption">
                  Illustrative image, not a photograph of this product. Real product photography is added when licensed.
                </p>
              )}
            </div>
          </div>

          <div>
            <p className="product-brand">{product.brand}</p>
            <h1>{product.name}</h1>
            <p className="product-tagline">{product.tagline}</p>
            <div className="badge-row">
              <span className="tag tag-soft">{product.useCase}</span>
              <span className="tag tag-soft">{category.shortName}</span>
              {product.preview && <span className="tag tag-preview">Preview listing</span>}
              {product.availability === "check" && <span className="tag tag-soft">Check availability</span>}
            </div>

            <p style={{ color: "var(--muted)", fontSize: "0.94rem" }}>{product.description}</p>

            {specs.length > 0 && (
              <table className="spec-table">
                <caption className="sr-only">Specifications for {product.name}</caption>
                <tbody>
                  {specs.map((spec) => (
                    <tr key={`${spec.label}-${spec.value}`}>
                      <th scope="row">{spec.label}</th>
                      <td>{spec.value}</td>
                    </tr>
                  ))}
                  <tr>
                    <th scope="row">Product source</th>
                    <td>{product.source}</td>
                  </tr>
                  <tr>
                    <th scope="row">Last verified</th>
                    <td>{product.lastVerified ? formatDate(product.lastVerified) : "Not yet verified"}</td>
                  </tr>
                </tbody>
              </table>
            )}

            <div className="buy-box">
              <div className="price-line">
                <span className="price-big">{formatPrice(product.price, product.currency)}</span>
                <span className="price-note">{product.price === null ? "Price is not listed until verified" : "Indicative price"}</span>
              </div>
              {product.affiliateUrl ? (
                <a
                  href={withAffiliateTracking(product.affiliateUrl, product.slug)}
                  target="_blank"
                  rel={sponsoredRel}
                  className="btn btn-primary"
                >
                  Check Latest Price
                  <Icon name="arrow-up-right" size={16} />
                </a>
              ) : (
                <>
                  <Link href="/buying-guides" className="btn btn-primary">
                    Read the buying guide
                    <Icon name="arrow-right" size={16} />
                  </Link>
                  <p className="price-note" style={{ margin: 0 }}>
                    Purchase links are added once the {affiliate.network} approves this site. Until then we link to
                    nothing we cannot stand behind.
                  </p>
                </>
              )}
              <AffiliateNote compact />
            </div>

            <p className="verify-note">
              <Icon name="info" size={15} />
              <span>
                Specifications are manufacturer-published and can change. Confirm capacity, output, connectors and
                warranty on the current product listing before buying.
              </span>
            </p>

            <div className="pros-cons">
              <div className="pros">
                <h2>Strengths</h2>
                <ul>
                  {product.advantages.map((item) => (
                    <li key={item}>
                      <Icon name="check" size={15} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="cons">
                <h2>Trade-offs</h2>
                <ul>
                  {product.limitations.map((item) => (
                    <li key={item}>
                      <Icon name="info" size={15} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="detail-block">
              <h2>Who it suits</h2>
              <ul className="best-for">
                {product.bestFor.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="detail-block">
              <h2>How we list products</h2>
              <p>
                Voltix entries are based on manufacturer-published specifications and practical energy maths. We do not
                claim hands-on testing, and we do not display ratings or reviews we cannot verify. Preview listings carry
                no price and no affiliate offer.{" "}
                <Link href="/about" style={{ color: "var(--accent-dark)", textDecoration: "underline" }}>
                  Read our methodology
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="container section-tight">
          <h2 style={{ fontSize: "1.4rem", marginBottom: 18 }}>Related products</h2>
          <ProductGrid products={related} />
        </section>
      )}

      <section className="container section-tight">
        <h2 style={{ fontSize: "1.4rem", marginBottom: 18 }}>Related reading</h2>
        <div className="article-grid">
          {reading.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </section>

      <NewsletterSection />
    </>
  );
}
