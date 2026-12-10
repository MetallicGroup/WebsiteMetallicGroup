// Configuratorul de gard: modele, prețuri, limite și calculul suprafeței.
// Tot ce se schimbă des (prețuri, culori, limite) stă aici, într-un singur loc.

export type Familie = {
  id: "mx15" | "mx25" | "mx60" | "mc75" | "mc105";
  nume: string;
  tip: "jaluzea" | "casetat";
  /** Seria MX are și varianta DUO, finisată pe ambele fețe. */
  areDuo: boolean;
  descriere: string;
  foto: string;
  alt: string;
  /** Pasul dintre lamele în schiță, în metri. Doar pentru desen. */
  pas: number;
};

export const FAMILII: Familie[] = [
  {
    id: "mx15", nume: "MX 15", tip: "jaluzea", areDuo: true, pas: 0.09,
    descriere: "Gard orizontal tip jaluzea",
    foto: "/images/portfolio-mx15-2.png", alt: "Gard MX 15 antracit pe soclu bej",
  },
  {
    id: "mx25", nume: "MX 25", tip: "jaluzea", areDuo: true, pas: 0.11,
    descriere: "Gard orizontal tip jaluzea",
    foto: "/images/portfolio-mx25-2.png", alt: "Gard și porți MX 25 gri antracit",
  },
  {
    id: "mx60", nume: "MX 60", tip: "jaluzea", areDuo: true, pas: 0.13,
    descriere: "Gard orizontal tip jaluzea",
    foto: "/images/portfolio-mx60-2.png", alt: "Gard MX 60 antracit pe soclu alb",
  },
  {
    id: "mc75", nume: "MC 75 casetat", tip: "casetat", areDuo: false, pas: 0.1,
    descriere: "Gard orizontal casetat",
    foto: "/images/portfolio-mc75-1.png", alt: "Gard casetat MC 75 gri",
  },
  {
    id: "mc105", nume: "MC 105 casetat", tip: "casetat", areDuo: false, pas: 0.135,
    descriere: "Gard orizontal casetat",
    foto: "/images/portfolio-mc105-1.png", alt: "Gard MC 105 antracit pe zid alb",
  },
];

export const GROSIMI = [
  { id: "0.45", nume: "0,45 mm", scurt: "Standard" },
  { id: "0.5", nume: "0,50 mm", scurt: "Tablă mai groasă și mai rigidă" },
] as const;
export type Grosime = (typeof GROSIMI)[number]["id"];

/** Modelul complet: familia, plus „-duo” pentru varianta pe ambele fețe. */
export const idModel = (familie: string, duo: boolean) => (duo ? `${familie}-duo` : familie);
export const numeModel = (familie: string, duo: boolean) => {
  const f = FAMILII.find((x) => x.id === familie);
  return f ? `${f.nume}${duo && f.areDuo ? " DUO" : ""}` : familie;
};

/**
 * Lei pe mp, prețuri de listă din tabelul Metallic Group (10 decembrie 2026).
 * Primul preț e pentru tabla de 0,45 mm, al doilea pentru 0,50 mm.
 */
export const PRETURI: Record<string, Record<Grosime, number>> = {
  mx15: { "0.45": 320, "0.5": 350 },
  "mx15-duo": { "0.45": 450, "0.5": 520 },
  mx25: { "0.45": 250, "0.5": 300 },
  "mx25-duo": { "0.45": 400, "0.5": 460 },
  mx60: { "0.45": 265, "0.5": 320 },
  "mx60-duo": { "0.45": 425, "0.5": 480 },
  mc75: { "0.45": 380, "0.5": 420 },
  mc105: { "0.45": 360, "0.5": 400 },
};

/** Toate cele 8 modele, în ordinea din ofertă. */
export const MODELE = FAMILII.flatMap((f) =>
  f.areDuo
    ? [{ id: f.id, nume: f.nume, familie: f.id, duo: false }, { id: `${f.id}-duo`, nume: `${f.nume} DUO`, familie: f.id, duo: true }]
    : [{ id: f.id, nume: f.nume, familie: f.id, duo: false }],
);

export const FINISAJE = [
  { id: "mat", nume: "Mat" },
  { id: "lucios", nume: "Lucios" },
  { id: "briliant", nume: "Briliant" },
  { id: "neo", nume: "Neo" },
  { id: "lemn", nume: "Lemn" },
] as const;
export type Finisaj = (typeof FINISAJE)[number]["id"];

export type Culoare = {
  id: string;
  /** Codul RAL, gol la imprimeuri. */
  ral: string;
  /** Numele scurt, fără finisaj: „Gri închis”. */
  scurt: string;
  /** Numele complet, pentru ofertă: „RAL 7016 gri închis, mat”. */
  nume: string;
  finisaj: Finisaj;
  hex: string;
  lemn?: boolean;
};

// Aproximări pentru ecran ale culorilor RAL. Numele vin din lista Metallic Group.
const NUANTE: Record<string, [string, string]> = {
  "1015": ["Bej", "#e6d690"],
  "3000": ["Roșu aprins", "#a72920"],
  "3005": ["Vișiniu", "#5e2129"],
  "3011": ["Roșu", "#781f19"],
  "3018": ["Roz", "#d36e70"],
  "5008": ["Albastru gri", "#2b3a44"],
  "5010": ["Albastru", "#0e4c8a"],
  "5024": ["Albastru pastel", "#5d9b9b"],
  "6005": ["Verde", "#114232"],
  "6019": ["Verde pastel", "#b9ceac"],
  "6020": ["Verde închis", "#2e3a23"],
  "6027": ["Verde deschis", "#84c3be"],
  "7001": ["Gri silver", "#8a9597"],
  "7016": ["Gri închis", "#383e42"],
  "7024": ["Gri grafit", "#474a51"],
  "8004": ["Cărămiziu", "#8e402a"],
  "8017": ["Maro", "#45322e"],
  "8019": ["Maro brun", "#403a3a"],
  "9002": ["Alb", "#e7ebda"],
  "9005": ["Negru", "#0e0e10"],
  "9006": ["Argintiu", "#a5a8a6"],
};

const PE_FINISAJ: Record<Exclude<Finisaj, "lemn">, string[]> = {
  lucios: ["9002", "9006", "3005", "3011", "7016", "8017", "5010"],
  mat: ["1015", "3000", "3018", "6019", "3005", "3011", "5010", "7001", "6020", "7016", "7024", "8004", "8017", "8019", "9005"],
  briliant: ["3005", "3011", "5008", "6005", "6020", "7024", "7016", "8004", "8017", "8019", "9005", "6019", "6027", "5024"],
  neo: ["3005", "3011", "5008", "6005", "6020", "7024", "8004", "8017", "8019", "9005"],
};

const NUME_FINISAJ: Record<Finisaj, string> = { mat: "mat", lucios: "lucios", briliant: "briliant", neo: "Neo", lemn: "" };

export const CULORI: Culoare[] = [
  ...(Object.entries(PE_FINISAJ) as [Exclude<Finisaj, "lemn">, string[]][]).flatMap(([finisaj, coduri]) =>
    coduri.map((ral) => {
      const [scurt, hex] = NUANTE[ral]!;
      return { id: `ral-${ral}-${finisaj}`, ral, scurt, nume: `RAL ${ral} ${scurt.toLowerCase()}, ${NUME_FINISAJ[finisaj]}`, finisaj, hex };
    }),
  ),
  { id: "mahon", ral: "", scurt: "Mahon", nume: "Imprimeu lemn mahon", finisaj: "lemn", hex: "#6a2f1f", lemn: true },
  { id: "stejar-auriu", ral: "", scurt: "Stejar auriu", nume: "Imprimeu lemn stejar auriu", finisaj: "lemn", hex: "#a8692e", lemn: true },
  { id: "mesteacan", ral: "", scurt: "Mesteacăn", nume: "Imprimeu lemn mesteacăn", finisaj: "lemn", hex: "#c9a574", lemn: true },
  { id: "graphite", ral: "", scurt: "Graphite", nume: "Imprimeu Graphite", finisaj: "lemn", hex: "#3a3c3f", lemn: true },
];

export const CULOARE_IMPLICITA = "ral-7016-mat";
export const culoare = (id: string) => CULORI.find((c) => c.id === id) ?? CULORI.find((c) => c.id === CULOARE_IMPLICITA)!;

// Opresc greșeli de tipul 143 în loc de 1,43.
export const LIMITE = {
  inaltime: { min: 0.3, max: 2.5 },
  latime: { min: 0.3, max: 4 },
  bucati: { min: 1, max: 60 },
  randuri: 20,
} as const;

export type TipPoarta = "pietonala" | "batanta" | "culisanta";
export const PORTI: { id: TipPoarta; nume: string; scurt: string; min: number; max: number }[] = [
  { id: "pietonala", nume: "Poartă pietonală", scurt: "Pietonală", min: 0.7, max: 1.2 },
  { id: "batanta", nume: "Poartă batantă", scurt: "Batantă", min: 2, max: 5 },
  { id: "culisanta", nume: "Poartă culisantă", scurt: "Culisantă", min: 2, max: 7 },
];
export const infoPoarta = (t: string) => PORTI.find((p) => p.id === t);

export type Panou = { tip: "panou"; inaltime: number; latime: number; bucati: number };
export type Poarta = { tip: TipPoarta; inaltime: number; latime: number };
export type Element = Panou | Poarta;
export const ePoarta = (e: Element): e is Poarta => e.tip !== "panou";

/** Acceptă „1,43” și „1.43”. Orice altceva e NaN, ca să nu ghicim o dimensiune. */
export function citesteNumar(v: string): number {
  const t = v.trim().replace(",", ".");
  return /^\d+(\.\d+)?$/.test(t) ? Number(t) : NaN;
}

export const formatNr = (n: number, zecimale = 2) =>
  n.toLocaleString("ro-RO", { minimumFractionDigits: zecimale, maximumFractionDigits: zecimale });

/** Din bani: 742050 devine „7.420,50 lei”; zecimalele apar doar când există. */
export const lei = (bani: number) =>
  `${(bani / 100).toLocaleString("ro-RO", { minimumFractionDigits: bani % 100 ? 2 : 0, maximumFractionDigits: 2 })} lei`;

export function eroareDimensiune(camp: "inaltime" | "latime", n: number): string | null {
  const l = LIMITE[camp];
  if (Number.isNaN(n)) return "În metri, ex. 1,43";
  return n < l.min || n > l.max ? `Între ${formatNr(l.min)} și ${formatNr(l.max)} m` : null;
}
export function eroareLatimePoarta(tip: string, n: number): string | null {
  const p = infoPoarta(tip);
  if (!p) return "Alege tipul porții";
  if (Number.isNaN(n)) return "În metri, ex. 3,50";
  return n < p.min || n > p.max ? `Între ${formatNr(p.min)} și ${formatNr(p.max)} m` : null;
}
export function eroareBucati(n: number): string | null {
  const l = LIMITE.bucati;
  return Number.isInteger(n) && n >= l.min && n <= l.max ? null : `Între ${l.min} și ${l.max}`;
}

const mm2 = (e: Element) =>
  Math.round(e.inaltime * 1000) * Math.round(e.latime * 1000) * (ePoarta(e) ? 1 : e.bucati);
/** În mm întregi, rotunjit la două zecimale: 2 × 1,43 dă exact 2,86. */
const mp = (l: Element[]) => Math.round(l.reduce((s, e) => s + mm2(e), 0) / 10_000) / 100;

export const suprafete = (l: Element[]) => {
  const panouri = mp(l.filter((e) => !ePoarta(e)));
  const porti = mp(l.filter(ePoarta));
  return { panouri, porti, total: Math.round((panouri + porti) * 100) / 100 };
};

/** Prețul în bani pentru o suprafață și un preț pe mp. */
export const pretBani = (suprafata: number, pretMp: number) => Math.round(suprafata * pretMp * 100);

export const pretModel = (model: string, grosime: Grosime, suprafata: number) => {
  const p = PRETURI[model]?.[grosime];
  return p === undefined ? null : { pretMp: p, total: pretBani(suprafata, p) };
};

export const numeElement = (e: Element) =>
  ePoarta(e) ? infoPoarta(e.tip)!.nume : e.bucati === 1 ? "Panou" : `${e.bucati} panouri`;
export const dimensiuni = (e: Element) => `${formatNr(e.inaltime)} × ${formatNr(e.latime)} m`;
export const bucatiElement = (e: Element) => (ePoarta(e) ? 1 : e.bucati);
export const mpElement = (e: Element) => mp([e]);
