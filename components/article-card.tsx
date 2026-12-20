import Link from "next/link";
import Image from "next/image";
import type { Article } from "@/lib/types";
import { formatDate } from "@/lib/format";
import { ProductArt } from "./product-art";
import { Icon } from "./icons";

export function ArticleCard({ article, featured = false }: { article: Article; featured?: boolean }) {
  const href = `${article.kind === "guide" ? "/buying-guides" : "/comparisons"}/${article.slug}`;
  return (
    <article className={`article-card card ${featured ? "article-card-featured" : ""}`}>
      <Link href={href} className="article-card-media" tabIndex={-1} aria-hidden="true">
        {article.image ? (
          <Image
            src={article.image}
            alt=""
            fill
            sizes="(min-width: 960px) 380px, (min-width: 680px) 50vw, 100vw"
            className="article-card-img"
          />
        ) : (
          <ProductArt variant={article.art} className="article-card-art" />
        )}
      </Link>
      <div className="article-card-body">
        <div className="article-card-meta">
          <span className="tag tag-soft">{article.label}</span>
          <span className="meta-dot" aria-hidden="true" />
          <span>{article.readingMinutes} min read</span>
        </div>
        <h3 className="article-card-title">
          <Link href={href}>{article.title}</Link>
        </h3>
        <p className="article-card-excerpt">{article.excerpt}</p>
        <div className="article-card-footer">
          <time dateTime={article.published}>{formatDate(article.published)}</time>
          <span className="read-more">
            Read <Icon name="arrow-right" size={14} />
          </span>
        </div>
      </div>
    </article>
  );
}

export function ArticleGrid({ articles, className = "" }: { articles: Article[]; className?: string }) {
  return (
    <div className={`article-grid ${className}`}>
      {articles.map((article) => (
        <ArticleCard key={article.slug} article={article} />
      ))}
    </div>
  );
}
