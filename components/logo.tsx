import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="logo" aria-label={`${site.name} home`}>
      <Image
        src="/images/voltix-mark.png"
        alt=""
        width={36}
        height={36}
        className="logo-mark-img"
        priority
      />
      {!compact && <span className="logo-word">{site.name}</span>}
    </Link>
  );
}
