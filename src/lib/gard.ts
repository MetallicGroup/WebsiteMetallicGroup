// Configuratorul de gard: modele, culori, limite și calculul suprafeței.
// Prețurile NU stau aici: sunt doar pe server, în src/lib/preturi.server.ts, și ajung la om numai în oferta PDF.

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
  { id: "0.5", nume: "0,5 mm", scurt: "Standard" },
  { id: "0.6", nume: "0,6 mm", scurt: "Tablă mai groasă și mai rigidă" },
] as const;
export type Grosime = (typeof GROSIMI)[number]["id"];

/** Modelul complet: familia, plus „-duo” pentru varianta pe ambele fețe. */
export const idModel = (familie: string, duo: boolean) => (duo ? `${familie}-duo` : familie);
export const numeModel = (familie: string, duo: boolean) => {
  const f = FAMILII.find((x) => x.id === familie);
  return f ? `${f.nume}${duo && f.areDuo ? " DUO" : ""}` : familie;
};

export type Model = { id: string; nume: string; familie: Familie["id"]; duo: boolean; foto: string };

/** Cele 8 modele din ofertă. Poza din PDF e deocamdată aceeași la o față și la DUO; vin poze separate de la Metallic. */
export const MODELE: Model[] = FAMILII.flatMap((f) => {
  const foto = `/images/oferta/${f.id}.jpg`;
  return f.areDuo
    ? [
        { id: f.id, nume: f.nume, familie: f.id, duo: false, foto },
        { id: `${f.id}-duo`, nume: `${f.nume} DUO`, familie: f.id, duo: true, foto },
      ]
    : [{ id: f.id, nume: f.nume, familie: f.id, duo: false, foto }];
});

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

// Cotele se scriu în centimetri, ca în aplicația de ofertă Metallic Group.
export const LIMITE = {
  inaltime: { min: 30, max: 250 },
  lungime: { min: 30, max: 400 },
  bucati: { min: 1, max: 100 },
  randuri: 20,
} as const;

/** Un rând de panouri la fel. Lungimea și înălțimea sunt în metri; omul le scrie în centimetri. */
export type Panou = { lungime: number; inaltime: number; bucati: number };

/** Acceptă „180”, „180,5” și „180.5”. Orice altceva e NaN, ca să nu ghicim o cotă. */
export function citesteNumar(v: string): number {
  const t = v.trim().replace(",", ".");
  return /^\d+(\.\d+)?$/.test(t) ? Number(t) : NaN;
}

export const formatNr = (n: number, zecimale = 2) =>
  n.toLocaleString("ro-RO", { minimumFractionDigits: zecimale, maximumFractionDigits: zecimale });
/** Metri în centimetri, fără zecimale inutile: 1,8 devine „180”. */
export const cm = (m: number) => (Math.round(m * 1000) / 10).toLocaleString("ro-RO", { maximumFractionDigits: 1 });

/** Din bani: 742050 devine „7.420,50 lei”; zecimalele apar doar când există. */
export const lei = (bani: number) =>
  `${(bani / 100).toLocaleString("ro-RO", { minimumFractionDigits: bani % 100 ? 2 : 0, maximumFractionDigits: 2 })} lei`;

/** Verifică o cotă scrisă în centimetri. */
export function eroareCota(camp: "inaltime" | "lungime", n: number): string | null {
  const l = LIMITE[camp];
  if (Number.isNaN(n)) return `În centimetri, ex. ${camp === "inaltime" ? "180" : "250"}`;
  return n < l.min || n > l.max ? `Între ${l.min} și ${l.max} cm` : null;
}
export function eroareBucati(n: number): string | null {
  const l = LIMITE.bucati;
  return Number.isInteger(n) && n >= l.min && n <= l.max ? null : `Între ${l.min} și ${l.max}`;
}

/** Un panou trimis la server e bun doar dacă se încadrează în limite (cotele în metri). */
export const panouValid = (p: Panou) =>
  [p.lungime, p.inaltime, p.bucati].every((n) => typeof n === "number" && Number.isFinite(n)) &&
  !eroareCota("lungime", p.lungime * 100) &&
  !eroareCota("inaltime", p.inaltime * 100) &&
  !eroareBucati(p.bucati);

/** Suprafața în mp, calculată în mm întregi și rotunjită la două zecimale: 2 × 1,43 dă exact 2,86. */
export const mpPanou = (p: Panou) =>
  Math.round((Math.round(p.inaltime * 1000) * Math.round(p.lungime * 1000) * p.bucati) / 10_000) / 100;
export const suprafata = (l: Panou[]) => Math.round(l.reduce((s, p) => s + mpPanou(p) * 100, 0)) / 100;
export const nrPanouri = (l: Panou[]) => l.reduce((n, p) => n + p.bucati, 0);
/** Datele omului, obligatorii pentru ofertă. */
export const eroareNume = (v: string) => (v.trim().length >= 3 ? null : "Scrie numele și prenumele");
export const eroareLocalitate = (v: string) => (v.trim().length >= 2 ? null : "Scrie localitatea");
/** Număr de mobil sau fix din România: 07xx xxx xxx, 02xx…, cu sau fără +40. */
export function eroareTelefon(v: string): string | null {
  const c = v.replace(/[\s.\-()]/g, "");
  if (!c) return "Scrie numărul de telefon";
  return /^(\+40|0040|0)[237]\d{8}$/.test(c) ? null : "Un număr valid, ex. 0722 123 456";
}

export const cote = (p: Panou) => `${cm(p.lungime)} × ${cm(p.inaltime)} cm`;
