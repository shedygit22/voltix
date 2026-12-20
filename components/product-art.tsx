import type { ArtVariant } from "@/lib/types";

/**
 * Illustrated product art.
 *
 * These are deliberately stylised illustrations, not photographs, and are
 * never presented as images of a specific product. Each product can carry a
 * real photo in lib/products.ts (`image`), which ProductMedia renders instead.
 */

const labels: Record<ArtVariant, string> = {
  "station-large": "Illustration of a large portable power station",
  "station-small": "Illustration of a compact portable power station",
  "panel-foldable": "Illustration of a foldable solar panel",
  "panel-rigid": "Illustration of a rigid solar panel",
  powerbank: "Illustration of a power bank and charging cable",
  charger: "Illustration of a compact wall charger",
  hero: "Illustration of a home solar and portable power setup",
  camping: "Illustration of a campsite powered by a portable power station",
  home: "Illustration of a home with solar panels and a power station",
};

const C = {
  bgTop: "#f3f4ee",
  bgBottom: "#e6ebe2",
  ink: "#16242c",
  inkSoft: "#2a3a43",
  inkDeep: "#0d171d",
  line: "#c9d2cb",
  green: "#177a4c",
  greenSoft: "#cfe8d8",
  lime: "#c9f0a8",
  amber: "#e2ac4a",
  amberSoft: "#f6e3bd",
  sand: "#eae5d8",
  cream: "#f6f3ea",
  metal: "#c7cfcd",
  metalDark: "#9aa6a4",
  cell: "#1b2a36",
  cellLine: "#3d5261",
};

function Cells({
  x,
  y,
  w,
  h,
  cols,
  rows,
  fill = C.cell,
  stroke = C.cellLine,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  cols: number;
  rows: number;
  fill?: string;
  stroke?: string;
}) {
  const gap = 3;
  const cw = (w - gap * (cols - 1)) / cols;
  const ch = (h - gap * (rows - 1)) / rows;
  return (
    <g>
      {Array.from({ length: rows }).map((_, r) =>
        Array.from({ length: cols }).map((__, c) => (
          <rect
            key={`${r}-${c}`}
            x={x + c * (cw + gap)}
            y={y + r * (ch + gap)}
            width={cw}
            height={ch}
            rx={2}
            fill={fill}
            stroke={stroke}
            strokeWidth={0.6}
          />
        )),
      )}
    </g>
  );
}

function Shadow({ cx = 400, cy = 508, rx = 200 }: { cx?: number; cy?: number; rx?: number }) {
  return <ellipse cx={cx} cy={cy} rx={rx} ry={22} fill={C.inkDeep} opacity={0.1} />;
}

function Sun({ cx = 640, cy = 120, r = 64 }: { cx?: number; cy?: number; r?: number }) {
  return (
    <g opacity={0.85}>
      <circle cx={cx} cy={cy} r={r + 34} fill={C.amber} opacity={0.08} />
      <circle cx={cx} cy={cy} r={r} fill={C.amberSoft} />
      <circle cx={cx} cy={cy} r={r * 0.55} fill={C.amber} opacity={0.55} />
    </g>
  );
}

function StationLarge({ id }: { id: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`${id}-body`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#30414b" />
          <stop offset="1" stopColor="#16242c" />
        </linearGradient>
        <linearGradient id={`${id}-screen`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1d2f28" />
          <stop offset="1" stopColor="#0e1a16" />
        </linearGradient>
      </defs>
      {/* leaning panel */}
      <g transform="rotate(-10 180 330)">
        <rect x="92" y="228" width="150" height="210" rx="8" fill="#33444e" />
        <rect x="100" y="236" width="134" height="194" rx="4" fill={C.cell} />
        <Cells x={104} y={240} w={126} h={186} cols={3} rows={5} />
      </g>
      <Shadow rx={230} />
      {/* handle */}
      <rect x="318" y="176" width="164" height="60" rx="30" fill="none" stroke="#2c3b45" strokeWidth="20" />
      {/* body */}
      <rect x="248" y="216" width="304" height="272" rx="26" fill={`url(#${id}-body)`} />
      <rect x="248" y="216" width="304" height="272" rx="26" fill="none" stroke="#41525c" strokeWidth="1.5" />
      <rect x="262" y="230" width="10" height="244" rx="5" fill="#fff" opacity={0.07} />
      {/* face */}
      <rect x="274" y="244" width="252" height="118" rx="14" fill="#101d24" />
      <rect x="288" y="258" width="110" height="58" rx="8" fill={`url(#${id}-screen)`} stroke="#2c4038" />
      <text x="302" y="286" fontFamily="ui-monospace, monospace" fontSize="22" fill={C.lime}>
        84%
      </text>
      <rect x="300" y="300" width="86" height="5" rx="2.5" fill="#2a3a33" />
      <rect x="300" y="300" width="72" height="5" rx="2.5" fill={C.lime} />
      <g fill="#213039">
        <rect x="416" y="262" width="92" height="10" rx="5" />
        <rect x="416" y="284" width="72" height="10" rx="5" />
        <rect x="416" y="306" width="92" height="10" rx="5" />
      </g>
      <circle cx="432" cy="334" r="6" fill={C.green} />
      {/* outlets */}
      <g>
        <rect x="292" y="396" width="76" height="56" rx="12" fill="#0f1a20" stroke="#33434c" />
        <circle cx="316" cy="424" r="9" fill="#0a1216" stroke="#3a4a53" />
        <circle cx="346" cy="424" r="9" fill="#0a1216" stroke="#3a4a53" />
        <rect x="392" y="396" width="56" height="56" rx="12" fill="#0f1a20" stroke="#33434c" />
        <rect x="408" y="416" width="24" height="8" rx="4" fill="#3a4a53" />
        <rect x="416" y="430" width="8" height="10" rx="3" fill="#3a4a53" />
        <rect x="466" y="396" width="60" height="56" rx="12" fill="#0f1a20" stroke="#33434c" />
        <rect x="482" y="420" width="26" height="10" rx="5" fill="#3a4a53" />
      </g>
      <g stroke="#3a4a53" strokeWidth="3" strokeLinecap="round">
        <path d="M292 470h70M292 480h50" />
        <path d="M466 468h60M466 478h40" />
      </g>
    </>
  );
}

function StationSmall({ id }: { id: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`${id}-body`} x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#faf7ee" />
          <stop offset="1" stopColor="#e6e0d1" />
        </linearGradient>
      </defs>
      <Shadow cx={400} cy={486} rx={150} />
      <rect x="330" y="248" width="140" height="44" rx="22" fill="none" stroke="#c9c2b1" strokeWidth="14" />
      <rect x="290" y="280" width="220" height="196" rx="24" fill={`url(#${id}-body)`} stroke="#cfc8b7" />
      <rect x="290" y="280" width="220" height="196" rx="24" fill="none" stroke="#d8d2c3" />
      <rect x="310" y="304" width="120" height="48" rx="8" fill="#15232b" />
      <text x="322" y="335" fontFamily="ui-monospace, monospace" fontSize="19" fill={C.lime}>
        62%
      </text>
      <circle cx="464" cy="328" r="7" fill={C.green} />
      <rect x="310" y="372" width="66" height="50" rx="10" fill="#e7e2d5" stroke="#c9c2b1" />
      <circle cx="330" cy="396" r="7" fill="#a9a294" />
      <circle cx="356" cy="396" r="7" fill="#a9a294" />
      <rect x="390" y="372" width="66" height="50" rx="10" fill="#e7e2d5" stroke="#c9c2b1" />
      <rect x="406" y="390" width="20" height="7" rx="3.5" fill="#a9a294" />
      <rect x="412" y="402" width="7" height="9" rx="3" fill="#a9a294" />
      <rect x="310" y="438" width="146" height="8" rx="4" fill="#d6d0c1" />
    </>
  );
}

function PanelFoldable() {
  return (
    <>
      <Shadow cx={400} cy={492} rx={240} />
      <g transform="rotate(-7 270 310)">
        <rect x="140" y="190" width="180" height="240" rx="10" fill="#34444d" />
        <rect x="149" y="199" width="162" height="222" rx="5" fill={C.cell} />
        <Cells x={153} y={203} w={154} h={214} cols={3} rows={5} />
      </g>
      <g transform="rotate(7 520 310)">
        <rect x="470" y="190" width="180" height="240" rx="10" fill="#3c4d56" />
        <rect x="479" y="199" width="162" height="222" rx="5" fill={C.cell} />
        <Cells x={483} y={203} w={154} h={214} cols={3} rows={5} />
      </g>
      <rect x="386" y="196" width="28" height="230" rx="8" fill="#2b3a43" />
      <rect x="392" y="206" width="16" height="200" rx="6" fill="#46565f" />
      <path d="M360 440h80" stroke="#2b3a43" strokeWidth="10" strokeLinecap="round" />
    </>
  );
}

function PanelRigid() {
  return (
    <>
      <Shadow cx={400} cy={480} rx={230} />
      <g transform="rotate(-5 400 320)">
        <rect x="180" y="212" width="440" height="230" rx="10" fill={C.metal} />
        <rect x="190" y="222" width="420" height="210" rx="6" fill={C.cell} />
        <Cells x={198} y={230} w={404} h={194} cols={6} rows={3} />
        <rect x="180" y="212" width="440" height="230" rx="10" fill="none" stroke={C.metalDark} />
      </g>
      <path d="M320 452l80 26 80-26" stroke="#8b9795" strokeWidth="10" strokeLinecap="round" fill="none" />
    </>
  );
}

function Powerbank() {
  return (
    <>
      <Shadow cx={400} cy={498} rx={160} />
      <path
        d="M500 330c70 8 74 78 30 96-40 16-70-10-70-44"
        stroke="#33444e"
        strokeWidth="9"
        fill="none"
        strokeLinecap="round"
      />
      <rect x="330" y="206" width="140" height="272" rx="30" fill={C.metal} />
      <rect x="330" y="206" width="140" height="272" rx="30" fill="none" stroke={C.metalDark} />
      <rect x="342" y="218" width="16" height="248" rx="8" fill="#fff" opacity={0.5} />
      <rect x="360" y="248" width="80" height="42" rx="8" fill="#15232b" />
      <text x="374" y="276" fontFamily="ui-monospace, monospace" fontSize="18" fill={C.lime}>
        71%
      </text>
      <g fill={C.green}>
        <circle cx="368" cy="330" r="4" />
        <circle cx="384" cy="330" r="4" />
        <circle cx="400" cy="330" r="4" />
        <circle cx="416" cy="330" r="4" opacity={0.3} />
      </g>
      <rect x="382" y="420" width="36" height="10" rx="5" fill="#7f8b89" />
      <rect x="390" y="440" width="20" height="8" rx="4" fill="#9aa6a4" />
    </>
  );
}

function Charger() {
  return (
    <>
      <Shadow cx={400} cy={470} rx={140} />
      <rect x="318" y="222" width="164" height="164" rx="28" fill={C.cream} stroke="#d7d1c0" />
      <rect x="318" y="222" width="164" height="164" rx="28" fill="none" stroke="#e0dbcb" />
      <rect x="350" y="182" width="14" height="48" rx="6" fill={C.metalDark} />
      <rect x="436" y="182" width="14" height="48" rx="6" fill={C.metalDark} />
      <rect x="356" y="316" width="42" height="14" rx="7" fill="#33444e" />
      <rect x="414" y="316" width="42" height="14" rx="7" fill="#33444e" />
      <circle cx="400" cy="268" r="6" fill={C.green} />
      <text x="382" y="356" fontFamily="ui-sans-serif, sans-serif" fontSize="13" fill="#8b8577">
        120W
      </text>
    </>
  );
}

function HeroScene() {
  return (
    <>
      <Sun cx={620} cy={130} r={70} />
      <path d="M0 430c90-40 170-40 260-8s190 30 280-4 180-34 260 6v176H0Z" fill="#dfe7da" />
      <path d="M0 470c110-30 200-24 300 4s200 22 300-8 140-22 200 0v134H0Z" fill="#d3dfcc" />
      {/* house */}
      <g>
        <rect x="520" y="300" width="190" height="160" rx="4" fill={C.cream} />
        <path d="M505 305l110-70 110 70" fill="none" stroke="#b9b3a3" strokeWidth="14" strokeLinejoin="round" />
        <rect x="560" y="340" width="46" height="46" rx="2" fill="#cfd9d6" />
        <rect x="630" y="340" width="46" height="46" rx="2" fill="#cfd9d6" />
        <rect x="592" y="404" width="44" height="56" fill="#b7ae9c" />
        <g transform="rotate(-18 610 292)">
          <rect x="560" y="270" width="110" height="46" rx="3" fill={C.cell} stroke={C.metal} strokeWidth="4" />
          <Cells x={565} y={275} w={100} h={36} cols={4} rows={2} />
        </g>
      </g>
      {/* panel */}
      <g transform="rotate(-6 230 400)">
        <rect x="130" y="322" width="180" height="120" rx="6" fill={C.metal} />
        <rect x="137" y="329" width="166" height="106" rx="3" fill={C.cell} />
        <Cells x={142} y={334} w={156} h={96} cols={4} rows={3} />
        <path d="M220 442v44" stroke="#8b9795" strokeWidth="8" />
        <path d="M180 486h80" stroke="#8b9795" strokeWidth="8" strokeLinecap="round" />
      </g>
      {/* station */}
      <g transform="translate(300 366) scale(0.62)">
        <Shadow cx={400} cy={400} rx={190} />
        <rect x="318" y="12" width="164" height="60" rx="30" fill="none" stroke="#2c3b45" strokeWidth="20" />
        <rect x="248" y="52" width="304" height="272" rx="26" fill={C.inkSoft} />
        <rect x="274" y="80" width="252" height="118" rx="14" fill="#101d24" />
        <rect x="288" y="94" width="110" height="58" rx="8" fill="#1d2f28" />
        <text x="302" y="122" fontFamily="ui-monospace, monospace" fontSize="24" fill={C.lime}>
          84%
        </text>
        <rect x="292" y="232" width="76" height="56" rx="12" fill="#0f1a20" />
        <rect x="392" y="232" width="56" height="56" rx="12" fill="#0f1a20" />
      </g>
    </>
  );
}

function CampingScene() {
  return (
    <>
      <circle cx="160" cy="130" r="52" fill={C.amberSoft} />
      <circle cx="160" cy="130" r="28" fill={C.amber} opacity={0.5} />
      <path d="M0 420c120-40 240-36 340-4s260 24 460-16v200H0Z" fill="#dfe7da" />
      <path d="M0 462c140-24 260-12 380 10s240 18 420-14v142H0Z" fill="#d2dfcb" />
      {/* tent */}
      <path d="M300 470l140-190 140 190Z" fill="#f1eee3" stroke="#cbc4b2" strokeWidth="4" />
      <path d="M440 280v190" stroke="#cbc4b2" strokeWidth="4" />
      <path d="M410 470l30-120 30 120Z" fill="#33444e" />
      {/* trees */}
      <g fill="#8fa98c">
        <path d="M150 470l40-110 40 110Z" />
        <path d="M186 470l30-80 30 80Z" opacity="0.7" />
        <path d="M640 470l34-96 34 96Z" />
        <rect x="188" y="462" width="8" height="18" fill="#7d6f5a" />
        <rect x="670" y="462" width="8" height="18" fill="#7d6f5a" />
      </g>
      {/* string lights */}
      <path d="M300 330c60 40 220 40 280-6" stroke="#7d8a84" strokeWidth="3" fill="none" />
      {[330, 380, 430, 480, 530].map((x, i) => (
        <circle key={x} cx={x} cy={338 + Math.abs(i - 2) * 8} r="7" fill={i % 2 ? C.amber : C.lime} />
      ))}
      {/* station */}
      <g transform="translate(350 396)">
        <rect x="40" y="10" width="80" height="70" rx="12" fill={C.inkSoft} />
        <rect x="54" y="24" width="52" height="26" rx="4" fill="#15232b" />
        <text x="60" y="43" fontFamily="ui-monospace, monospace" fontSize="13" fill={C.lime}>
          76%
        </text>
        <rect x="54" y="58" width="22" height="12" rx="3" fill="#0f1a20" />
        <circle cx="100" cy="64" r="4" fill={C.green} />
        <Shadow cx={80} cy={86} rx={64} />
      </g>
    </>
  );
}

function HomeScene() {
  return (
    <>
      <Sun cx={620} cy={140} r={58} />
      <path d="M0 460c160-34 300-24 420 6s260 18 380-10v144H0Z" fill="#dfe7da" />
      {/* house */}
      <rect x="220" y="286" width="360" height="190" rx="6" fill={C.cream} />
      <path d="M196 292l204-122 204 122" fill="none" stroke="#b9b3a3" strokeWidth="16" strokeLinejoin="round" />
      <rect x="270" y="340" width="70" height="64" rx="3" fill="#cfd9d6" />
      <rect x="360" y="340" width="70" height="64" rx="3" fill="#cfd9d6" />
      <rect x="470" y="340" width="56" height="136" fill="#b7ae9c" />
      {/* roof panel */}
      <g transform="rotate(-31 330 250)">
        <rect x="270" y="228" width="120" height="44" rx="3" fill={C.cell} stroke={C.metal} strokeWidth="4" />
        <Cells x={275} y={233} w={110} h={34} cols={4} rows={2} />
      </g>
      {/* station on ground */}
      <g transform="translate(560 400) scale(0.5)">
        <rect x="248" y="52" width="304" height="272" rx="26" fill={C.inkSoft} />
        <rect x="274" y="80" width="252" height="118" rx="14" fill="#101d24" />
        <rect x="288" y="94" width="110" height="58" rx="8" fill="#1d2f28" />
        <text x="302" y="124" fontFamily="ui-monospace, monospace" fontSize="24" fill={C.lime}>
          90%
        </text>
        <rect x="292" y="232" width="76" height="56" rx="12" fill="#0f1a20" />
      </g>
    </>
  );
}

const scenes: Record<ArtVariant, (id: string) => React.ReactNode> = {
  "station-large": (id) => <StationLarge id={id} />,
  "station-small": (id) => <StationSmall id={id} />,
  "panel-foldable": () => <PanelFoldable />,
  "panel-rigid": () => <PanelRigid />,
  powerbank: () => <Powerbank />,
  charger: () => <Charger />,
  hero: () => <HeroScene />,
  camping: () => <CampingScene />,
  home: () => <HomeScene />,
};

interface ProductArtProps {
  variant: ArtVariant;
  className?: string;
  label?: string;
  /** Show the decorative sun in simple scenes. */
  decorative?: boolean;
}

export function ProductArt({ variant, className, label }: ProductArtProps) {
  const id = `art-${variant}`;
  return (
    <svg
      viewBox="0 0 800 600"
      className={className}
      role="img"
      aria-label={label ?? labels[variant]}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor={C.bgTop} />
          <stop offset="1" stopColor={C.bgBottom} />
        </linearGradient>
      </defs>
      <rect width="800" height="600" fill={`url(#${id}-bg)`} />
      {(variant === "station-large" || variant === "station-small" || variant === "powerbank") && (
        <circle cx="650" cy="130" r="90" fill={C.amber} opacity={0.07} />
      )}
      {scenes[variant](id)}
    </svg>
  );
}
