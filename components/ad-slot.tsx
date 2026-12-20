"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import type { AdUnit } from "@/lib/ads";

interface AdSlotProps {
  unit: AdUnit | null;
  label: string;
  /** Reserved height on desktop, to limit layout shift while the ad loads. */
  minHeight?: number;
  /** Reserved height on small screens (defaults to minHeight). */
  mobileMinHeight?: number;
  className?: string;
}

/**
 * Injects an ad snippet and executes the scripts inside it.
 *
 * Scripts inserted with innerHTML do not run, so each <script> is replaced by
 * a freshly created element. Only one iframe ad unit is rendered per page,
 * because Adsterra's iframe snippets share a global `atOptions` object.
 */
export function AdSlot({ unit, label, minHeight = 250, mobileMinHeight, className = "" }: AdSlotProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [html, setHtml] = useState<string | null>(null);

  // Pick the desktop or mobile snippet once mounted.
  useEffect(() => {
    if (!unit) return;
    const isMobile = window.matchMedia("(max-width: 680px)").matches;
    setHtml(isMobile ? unit.mobileHtml ?? unit.html : unit.html);
  }, [unit]);

  useEffect(() => {
    const container = ref.current;
    if (!container || !html) return;
    container.innerHTML = "";

    const template = document.createElement("template");
    template.innerHTML = html;
    const scripts: HTMLScriptElement[] = [];

    template.content.querySelectorAll("script").forEach((old) => {
      const script = document.createElement("script");
      for (const attr of Array.from(old.attributes)) script.setAttribute(attr.name, attr.value);
      script.text = old.textContent ?? "";
      scripts.push(script);
      old.remove();
    });

    container.appendChild(template.content.cloneNode(true));
    for (const script of scripts) container.appendChild(script);

    return () => {
      container.innerHTML = "";
    };
  }, [html]);

  if (!unit) return null;

  const style = {
    "--ad-min-h": `${minHeight}px`,
    "--ad-min-h-mobile": `${mobileMinHeight ?? minHeight}px`,
  } as CSSProperties;

  return (
    <div className={`ad-slot ${className}`} style={style} aria-label={label} role="complementary">
      <span className="ad-label">Advertisement</span>
      <div ref={ref} className="ad-slot-body" />
    </div>
  );
}
