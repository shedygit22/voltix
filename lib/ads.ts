/**
 * Advertising configuration - Adsterra.
 *
 * Ad units are pasted here exactly as supplied by the Adsterra dashboard.
 * AdSlot injects them on the client so their scripts execute.
 *
 * Important: the iframe units share a global `atOptions` object, so only ONE
 * iframe unit is shown per page. Slots use a desktop snippet plus an optional
 * mobile snippet; AdSlot picks one at mount based on screen width.
 *
 * Still to do before ads are fully compliant:
 *  - add the Adsterra publisher line to public/ads.txt
 *  - add a cookie-consent banner if you serve EU/UK visitors
 */

export interface AdUnit {
  html: string;
  mobileHtml?: string;
}

export type AdSlotName = "home-inline" | "article-inline" | "article-sidebar";

const banner160x600 = `<script>
  atOptions = {
    'key' : '0d84f6021d7bc7d310269eb90320650a',
    'format' : 'iframe',
    'height' : 600,
    'width' : 160,
    'params' : {}
  };
</script>
<script data-cfasync="false" src="https://bauval.org/22/0d84f6021d7bc7d310269eb90320650a"></script>`;

const banner300x250 = `<script>
  atOptions = {
    'key' : '833839652fe52704ae135111cca176f3',
    'format' : 'iframe',
    'height' : 250,
    'width' : 300,
    'params' : {}
  };
</script>
<script data-cfasync="false" src="https://bauval.org/22/833839652fe52704ae135111cca176f3"></script>`;

const banner728x90 = `<script>
  atOptions = {
    'key' : 'c29a43d643f9d30fcf1bd7a819092757',
    'format' : 'iframe',
    'height' : 90,
    'width' : 728,
    'params' : {}
  };
</script>
<script data-cfasync="false" src="https://bauval.org/22/c29a43d643f9d30fcf1bd7a819092757"></script>`;

const nativeBanner = `<script async fetchpriority="high" data-cfasync="false" src="https://bauval.org/21/5b9ad6ce11d99cbcf73a2b0952f10f8c"></script>
<div id="container-5b9ad6ce11d99cbcf73a2b0952f10f8c"></div>`;

export const ads = {
  enabled: true,
  provider: "Adsterra",
  slots: {
    "home-inline": { html: banner728x90, mobileHtml: banner300x250 },
    "article-inline": { html: nativeBanner },
    "article-sidebar": { html: banner160x600, mobileHtml: banner300x250 },
  } satisfies Record<AdSlotName, AdUnit | null>,
};

export function adUnitFor(slot: AdSlotName): AdUnit | null {
  if (!ads.enabled) return null;
  return ads.slots[slot] ?? null;
}
