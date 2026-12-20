import Link from "next/link";
import { Icon } from "@/components/icons";

export default function NotFound() {
  return (
    <div className="container search-page">
      <div className="empty-state card" style={{ padding: "64px 32px" }}>
        <Icon name="bolt" size={30} />
        <h1 style={{ fontSize: "1.6rem", margin: "12px 0 6px" }}>This page is off-grid</h1>
        <p style={{ marginBottom: 20 }}>
          The page you are looking for does not exist or has moved. Try the homepage, or search the site.
        </p>
        <div className="hero-actions" style={{ justifyContent: "center" }}>
          <Link href="/" className="btn btn-primary">
            Back to home
            <Icon name="arrow-right" size={16} />
          </Link>
          <Link href="/search" className="btn btn-secondary">
            Search the site
          </Link>
        </div>
      </div>
    </div>
  );
}
