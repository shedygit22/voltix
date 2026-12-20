import Image from "next/image";
import type { Product } from "@/lib/types";
import { ProductArt } from "./product-art";

interface ProductMediaProps {
  product: Product;
  className?: string;
  sizes?: string;
  priority?: boolean;
}

/**
 * Renders a real product photo when one is configured, otherwise a clearly
 * illustrative graphic. Never presents an illustration as a product photo.
 */
export function ProductMedia({ product, className = "", sizes, priority = false }: ProductMediaProps) {
  return (
    <div className={`product-media ${className}`}>
      {product.image ? (
        <Image
          src={product.image}
          alt={`${product.brand} ${product.name}`}
          fill
          sizes={sizes ?? "(min-width: 1080px) 380px, (min-width: 680px) 50vw, 100vw"}
          className="product-media-img"
          priority={priority}
        />
      ) : (
        <ProductArt variant={product.art} className="product-media-art" />
      )}
    </div>
  );
}
