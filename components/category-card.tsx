import Link from "next/link";
import Image from "next/image";
import type { Category } from "@/lib/types";
import { ProductArt } from "./product-art";
import { Icon } from "./icons";

export function CategoryCard({ category }: { category: Category }) {
  return (
    <Link href={category.href} className="category-card card">
      <div className="category-card-media">
        {category.cardImage ? (
          <Image
            src={category.cardImage}
            alt=""
            fill
            sizes="(min-width: 960px) 380px, 100vw"
            className="category-card-img"
          />
        ) : (
          <ProductArt variant={category.art} className="category-card-art" />
        )}
      </div>
      <div className="category-card-body">
        <div className="category-card-head">
          <h3>{category.shortName}</h3>
          <span className="category-arrow" aria-hidden="true">
            <Icon name="arrow-up-right" size={18} />
          </span>
        </div>
        <p>{category.description.split(". ")[0]}.</p>
        <ul className="category-tags">
          {category.useCases.slice(0, 3).map((useCase) => (
            <li key={useCase}>{useCase}</li>
          ))}
        </ul>
      </div>
    </Link>
  );
}
