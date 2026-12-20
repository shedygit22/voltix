import Link from "next/link";
import type { Product } from "@/lib/types";
import { formatPrice, productChips } from "@/lib/format";
import { affiliate, sponsoredRel, withAffiliateTracking } from "@/lib/site";
import { ProductMedia } from "./product-media";
import { Icon } from "./icons";

export function ProductCta({ product, style = "primary" }: { product: Product; style?: "primary" | "secondary" }) {
  if (product.affiliateUrl) {
    return (
      <a
        href={withAffiliateTracking(product.affiliateUrl, product.slug)}
        target="_blank"
        rel={sponsoredRel}
        className={`btn ${style === "primary" ? "btn-primary" : "btn-secondary"} btn-sm`}
      >
        Check Latest Price
        <Icon name="arrow-up-right" size={15} />
      </a>
    );
  }
  return (
    <Link href={`/products/${product.slug}`} className={`btn ${style === "primary" ? "btn-primary" : "btn-secondary"} btn-sm`}>
      View Product
      <Icon name="arrow-right" size={15} />
    </Link>
  );
}

export function ProductCard({ product }: { product: Product }) {
  const chips = productChips(product);
  return (
    <article className="product-card card">
      <Link href={`/products/${product.slug}`} className="product-card-media" tabIndex={-1} aria-hidden="true">
        <ProductMedia product={product} />
      </Link>
      <div className="product-card-body">
        <div className="product-card-meta">
          <span className="eyebrow-sm">{product.brand}</span>
          {product.preview && <span className="tag tag-preview">Preview</span>}
        </div>
        <h3 className="product-card-title">
          <Link href={`/products/${product.slug}`}>{product.name}</Link>
        </h3>
        <p className="product-card-tagline">{product.tagline}</p>
        {chips.length > 0 && (
          <ul className="chip-row" aria-label="Key specifications">
            {chips.map((chip) => (
              <li key={chip} className="chip">
                {chip}
              </li>
            ))}
          </ul>
        )}
        <div className="product-card-footer">
          <span className="price">{formatPrice(product.price, product.currency)}</span>
          <ProductCta product={product} />
        </div>
      </div>
    </article>
  );
}

export function ProductGrid({ products, className = "" }: { products: Product[]; className?: string }) {
  return (
    <div className={`product-grid ${className}`}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

/** Small inline note used next to commercial recommendations. */
export function AffiliateNote({ compact = false }: { compact?: boolean }) {
  return (
    <p className={`affiliate-note ${compact ? "affiliate-note-compact" : ""}`}>
      <Icon name="info" size={15} />
      <span>
        {affiliate.enabled
          ? "We may earn a commission from links on this page, at no extra cost to you."
          : "Preview catalogue: no live affiliate links yet. "}
        <Link href={affiliate.disclosurePath}>How Voltix makes money</Link>
      </span>
    </p>
  );
}
