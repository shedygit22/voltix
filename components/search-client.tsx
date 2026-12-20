"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { SearchItem } from "@/lib/types";
import { Icon } from "./icons";

type Filter = "All" | SearchItem["kind"];

const filters: Filter[] = ["All", "Product", "Guide", "Comparison", "Category", "Page"];

function score(item: SearchItem, query: string): number {
  const q = query.toLowerCase();
  const title = item.title.toLowerCase();
  const description = item.description.toLowerCase();
  const keywords = item.keywords.toLowerCase();
  let value = 0;
  if (title === q) value += 10;
  if (title.startsWith(q)) value += 6;
  if (title.includes(q)) value += 4;
  if (keywords.includes(q)) value += 2;
  if (description.includes(q)) value += 1;
  return value;
}

export function SearchClient({ index, initialQuery = "" }: { index: SearchItem[]; initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [filter, setFilter] = useState<Filter>("All");

  const results = useMemo(() => {
    const trimmed = query.trim();
    return index
      .filter((item) => (filter === "All" ? true : item.kind === filter))
      .map((item) => ({ item, value: trimmed ? score(item, trimmed) : 0 }))
      .filter(({ value }) => (trimmed ? value > 0 : true))
      .sort((a, b) => (trimmed ? b.value - a.value : a.item.kind.localeCompare(b.item.kind)))
      .map(({ item }) => item);
  }, [index, query, filter]);

  const grouped = useMemo(() => {
    const map = new Map<string, SearchItem[]>();
    for (const item of results) {
      const list = map.get(item.kind) ?? [];
      list.push(item);
      map.set(item.kind, list);
    }
    return Array.from(map.entries());
  }, [results]);

  return (
    <div className="search-client">
      <div className="search-box">
        <Icon name="search" size={22} />
        <label htmlFor="site-search" className="sr-only">
          Search products, guides and comparisons
        </label>
        <input
          id="site-search"
          type="search"
          value={query}
          placeholder="Search products, guides, comparisons…"
          onChange={(event) => setQuery(event.target.value)}
          autoFocus
        />
        {query && (
          <button type="button" onClick={() => setQuery("")} className="search-clear" aria-label="Clear search">
            <Icon name="close" size={18} />
          </button>
        )}
      </div>

      <div className="filter-row" role="group" aria-label="Filter results by type">
        {filters.map((option) => (
          <button
            key={option}
            type="button"
            className={`filter-chip ${filter === option ? "is-active" : ""}`}
            aria-pressed={filter === option}
            onClick={() => setFilter(option)}
          >
            {option === "All" ? "Everything" : option === "Page" ? "Pages" : `${option}s`}
          </button>
        ))}
      </div>

      <p className="search-count" aria-live="polite">
        {query.trim()
          ? `${results.length} result${results.length === 1 ? "" : "s"} for “${query.trim()}”`
          : `${index.length} items on the site`}
      </p>

      {results.length === 0 ? (
        <div className="empty-state card">
          <Icon name="search" size={26} />
          <h2>No matches yet</h2>
          <p>
            Try a broader term like “solar”, “power station”, “camping” or “1000Wh”. We cover products, buying guides,
            comparisons and pages.
          </p>
        </div>
      ) : (
        <div className="search-results">
          {grouped.map(([kind, items]) => (
            <section key={kind} className="search-group" aria-label={`${kind} results`}>
              <h2 className="search-group-title">{kind === "Page" ? "Pages" : `${kind}s`}</h2>
              <ul>
                {items.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="search-result card">
                      <span className="tag tag-soft">{item.kind}</span>
                      <span className="search-result-body">
                        <span className="search-result-title">{item.title}</span>
                        <span className="search-result-desc">{item.description}</span>
                      </span>
                      <Icon name="arrow-right" size={18} />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
