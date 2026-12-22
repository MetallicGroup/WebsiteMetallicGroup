import { useId } from "react";
import { culoare as culoareDupaId, cm, FAMILII, type Panou } from "@/lib/gard";

const STALP = 10; // cm
export const MAX_DESENATE = 30;

type Bucata = { rand: number; x: number; w: number; h: number };

/** Gardul văzut din față, la scară (1 unitate = 1 cm), în ordinea rândurilor. */
export function DesenGard({
  elemente,
  culoare,
  familie,
  eticheta,
}: {
  elemente: Panou[];
  culoare: string;
  familie: string;
  eticheta: string;
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const c = culoareDupaId(culoare);
  const f = FAMILII.find((x) => x.id === familie) ?? FAMILII[1]!;
  const pas = f.pas * 100;
  const casetat = f.tip === "casetat";

  const bucati: Bucata[] = [];
  let x = STALP;
  elemente.forEach((e, rand) => {
    for (let k = 0; k < e.bucati && bucati.length < MAX_DESENATE; k++) {
      bucati.push({ rand, x, w: e.lungime * 100, h: e.inaltime * 100 });
      x += e.lungime * 100 + STALP;
    }
  });
  if (!bucati.length) return null;
  const lat = x;
  // Panourile sunt aliniate sus; cel mai înalt ajunge până jos, la celelalte rămâne soclu.
  const inalt = Math.max(...bucati.map((b) => b.h));
  const scara = Math.max(lat / 900, 0.45);
  const font = 22 * scara;
  const sus = 62 * scara;

  // O cotă pe fiecare rând, peste toate bucățile lui desenate.
  const grupe = elemente.flatMap((e, rand) => {
    const ale = bucati.filter((b) => b.rand === rand);
    if (!ale.length) return [];
    const x1 = ale[0]!.x;
    const x2 = ale.at(-1)!.x + ale[0]!.w;
    const lung = `${e.bucati > 1 ? `${e.bucati} × ` : ""}${cm(e.lungime)} × ${cm(e.inaltime)} cm`;
    // Pe un panou îngust nu încape toată cota: rămâne lungimea, restul e în listă.
    const text = (x2 - x1) / (lung.length * 0.6) >= font * 0.55 ? lung : cm(e.lungime);
    return [{ x1, x2, y: sus - 14 * scara, text }];
  });

  return (
    <svg
      className="h-full w-full"
      viewBox={`-6 0 ${lat + 12} ${inalt + sus + 16}`}
      role="img"
      aria-label={eticheta}
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        {casetat ? (
          <pattern id={`l${uid}`} width="60" height={pas} patternUnits="userSpaceOnUse" y={sus}>
            <rect width="60" height={pas * 0.14} fill="#000" opacity="0.7" />
            <rect y={pas * 0.14} width="60" height={pas * 0.05} fill="#fff" opacity="0.16" />
            <rect y={pas * 0.19} width="60" height={pas * 0.62} fill="#fff" opacity="0.035" />
            <rect y={pas * 0.86} width="60" height={pas * 0.14} fill="#000" opacity="0.16" />
          </pattern>
        ) : (
          <pattern id={`l${uid}`} width="60" height={pas} patternUnits="userSpaceOnUse" y={sus}>
            <rect width="60" height={pas * 0.2} fill="#000" opacity="0.62" />
            <rect y={pas * 0.2} width="60" height={pas * 0.08} fill="#fff" opacity="0.2" />
            <rect y={pas * 0.28} width="60" height={pas * 0.34} fill="#fff" opacity="0.045" />
            <rect y={pas * 0.82} width="60" height={pas * 0.18} fill="#000" opacity="0.2" />
          </pattern>
        )}
        {c.lemn && (
          <pattern id={`w${uid}`} width="120" height="18" patternUnits="userSpaceOnUse">
            <path d="M0 5 Q30 2 60 6 T120 4" stroke="#3b1f0c" strokeOpacity="0.35" fill="none" strokeWidth="1.4" />
            <path d="M0 13 Q40 10 70 14 T120 12" stroke="#f3c48b" strokeOpacity="0.18" fill="none" strokeWidth="1" />
          </pattern>
        )}
        <linearGradient id={`s${uid}`} x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.14" />
          <stop offset="0.45" stopColor="#fff" stopOpacity="0.04" />
          <stop offset="1" stopColor="#000" stopOpacity="0.42" />
        </linearGradient>
        <linearGradient id={`g${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.1" />
          <stop offset="1" stopColor="#000" stopOpacity="0.18" />
        </linearGradient>
      </defs>
      {bucati.map((b, i) => {
        const y = sus;
        return (
          <g key={i}>
            {b.h < inalt && <rect x={b.x} y={y + b.h} width={b.w} height={inalt - b.h + 8} fill="#b9b3a8" />}
            <rect x={b.x} y={y} width={b.w} height={b.h} fill={c.hex} style={{ transition: "fill .4s ease" }} />
            {c.lemn && <rect x={b.x} y={y} width={b.w} height={b.h} fill={`url(#w${uid})`} />}
            <rect x={b.x} y={y} width={b.w} height={b.h} fill={`url(#l${uid})`} />
            <rect x={b.x} y={y} width={b.w} height={b.h} fill={`url(#g${uid})`} />
          </g>
        );
      })}
      {[...bucati.map((b) => b.x - STALP), lat - STALP].map((px, i) => {
        const h = inalt + 4;
        return (
          <g key={`s${i}`}>
            <rect x={px} y={sus + inalt - h} width={STALP} height={h + 8} fill={c.lemn ? "#2c2f33" : c.hex} />
            <rect x={px} y={sus + inalt - h} width={STALP} height={h + 8} fill={`url(#s${uid})`} />
          </g>
        );
      })}
      {grupe.map((g, i) => (
        <g key={`c${i}`} stroke="rgba(243,240,234,0.55)" strokeWidth={1.6 * scara} fill="none">
          <path d={`M${g.x1} ${g.y}H${g.x2}M${g.x1} ${g.y - 6 * scara}v${12 * scara}M${g.x2} ${g.y - 6 * scara}v${12 * scara}`} />
          <text
            x={(g.x1 + g.x2) / 2}
            y={g.y - 12 * scara}
            textAnchor="middle"
            stroke="none"
            fill="rgba(243,240,234,0.85)"
            fontFamily="Instrument Sans, system-ui, sans-serif"
            fontSize={Math.min(font, (g.x2 - g.x1) / (g.text.length * 0.6))}
          >
            {g.text}
          </text>
        </g>
      ))}
      <path d={`M-6 ${sus + inalt + 9}H${lat + 6}`} stroke="rgba(243,240,234,0.25)" strokeWidth={2 * scara} />
    </svg>
  );
}
