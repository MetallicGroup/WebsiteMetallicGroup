// Oferta PDF, făcută în browser: nu are nevoie de server și merge și fără conexiune după încărcare.
// pdf-lib se încarcă doar când omul apasă pe buton.

import {
  CULORI,
  FAMILII,
  GROSIMI,
  MODELE,
  PRETURI,
  bucatiElement,
  dimensiuni,
  ePoarta,
  formatNr,
  idModel,
  infoPoarta,
  lei,
  mpElement,
  numeElement,
  numeModel,
  pretBani,
  suprafete,
  type Element,
  type Grosime,
} from "@/lib/gard";
import { SITE } from "@/lib/site";

export type DateOferta = {
  numar: string;
  data: Date;
  familie: string;
  duo: boolean;
  grosime: Grosime;
  culoare: string;
  elemente: Element[];
  nume: string;
  localitate: string;
};

const dataRo = (d: Date) =>
  new Intl.DateTimeFormat("ro-RO", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Bucharest" }).format(d);

const hex = (h: string) => {
  const n = parseInt(h.replace("#", ""), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255] as const;
};

export async function genereazaOferta(o: DateOferta): Promise<Uint8Array> {
  const { PDFDocument, rgb } = await import("pdf-lib");
  const fontkit = (await import("@pdf-lib/fontkit")).default;
  const ia = (u: string) => fetch(u).then((r) => {
    if (!r.ok) throw new Error(`Nu s-a încărcat ${u}`);
    return r.arrayBuffer();
  });
  const [bSerif, bItalic, bSans, bSansB, bLogo] = await Promise.all([
    ia("/fonts/InstrumentSerif-Regular.ttf"),
    ia("/fonts/InstrumentSerif-Italic.ttf"),
    ia("/fonts/InstrumentSans-Regular.ttf"),
    ia("/fonts/InstrumentSans-SemiBold.ttf"),
    ia("/images/metallic-logo.png"),
  ]);

  const doc = await PDFDocument.create();
  doc.registerFontkit(fontkit);
  const serif = await doc.embedFont(bSerif, { subset: true });
  const italic = await doc.embedFont(bItalic, { subset: true });
  const sans = await doc.embedFont(bSans, { subset: true });
  const sansB = await doc.embedFont(bSansB, { subset: true });
  const logo = await doc.embedPng(bLogo);

  const model = numeModel(o.familie, o.duo);
  const culoare = CULORI.find((c) => c.id === o.culoare) ?? CULORI[0]!;
  const fam = FAMILII.find((f) => f.id === o.familie)!;
  const s = suprafete(o.elemente);
  const pretMp = PRETURI[idModel(o.familie, o.duo)]![o.grosime];
  const total = pretBani(s.total, pretMp);
  const grosime = GROSIMI.find((g) => g.id === o.grosime)!.nume;

  doc.setTitle(`Oferta ${o.numar}, gard ${model}`);
  doc.setAuthor("Metallic Group");
  doc.setCreator("metallicgroup.ro");
  doc.setLanguage("ro-RO");

  const W = 595.28;
  const H = 841.89;
  const M = 48;
  const LAT = W - 2 * M;
  const JOS = H - 86;

  const INK = rgb(...hex("#15171a"));
  const MUT = rgb(...hex("#5c5f63"));
  const AUR = rgb(...hex("#8a6a12"));
  const AUR_D = rgb(...hex("#d6b45a"));
  const LINIE = rgb(...hex("#d9d2c5"));
  const PIATRA = rgb(...hex("#f3f0ea"));
  const DESCHIS = rgb(...hex("#f3f0ea"));

  type F = typeof sans;
  let pagina = doc.addPage([W, H]);
  let y = 0; // de sus în jos

  /** Text pe o linie; y e partea de sus a rândului. */
  const scrie = (t: string, x: number, sus: number, marime: number, font: F, culoare = INK, opt: { latime?: number; aliniere?: "dreapta" | "centru" } = {}) => {
    const w = font.widthOfTextAtSize(t, marime);
    let xx = x;
    if (opt.aliniere === "dreapta" && opt.latime) xx = x + opt.latime - w;
    if (opt.aliniere === "centru" && opt.latime) xx = x + (opt.latime - w) / 2;
    pagina.drawText(t, { x: xx, y: H - sus - marime * 0.8, size: marime, font, color: culoare });
  };
  /** Text pe mai multe rânduri; întoarce înălțimea folosită. */
  const paragraf = (t: string, x: number, sus: number, latime: number, marime: number, font: F, culoare = INK, spatiu = 1.45) => {
    const cuvinte = t.split(" ");
    const randuri: string[] = [];
    let r = "";
    for (const c of cuvinte) {
      const test = r ? `${r} ${c}` : c;
      if (font.widthOfTextAtSize(test, marime) > latime && r) {
        randuri.push(r);
        r = c;
      } else r = test;
    }
    if (r) randuri.push(r);
    randuri.forEach((rr, i) => scrie(rr, x, sus + i * marime * spatiu, marime, font, culoare));
    return randuri.length * marime * spatiu;
  };
  const linie = (sus: number, x1 = M, x2 = W - M, culoare = LINIE, gros = 0.6) =>
    pagina.drawLine({ start: { x: x1, y: H - sus }, end: { x: x2, y: H - sus }, thickness: gros, color: culoare });
  const pagNoua = () => {
    pagina = doc.addPage([W, H]);
    y = 56;
  };
  const loc = (h: number) => {
    if (y + h > JOS) pagNoua();
  };
  const titlu = (t: string) => {
    loc(70);
    y += 26;
    scrie(t.toUpperCase(), M, y, 7.5, sansB, AUR);
    y += 16;
  };

  // Antet: banda grafit, cu logoul auriu, cum e și pe site.
  pagina.drawRectangle({ x: 0, y: H - 132, width: W, height: 132, color: INK });
  const lw = 168;
  pagina.drawImage(logo, { x: M, y: H - 52 - (lw * logo.height) / logo.width, width: lw, height: (lw * logo.height) / logo.width });
  scrie("OFERTĂ DE PREȚ", M, 34, 7.5, sansB, AUR_D, { latime: LAT, aliniere: "dreapta" });
  scrie(o.numar, M, 50, 15, serif, DESCHIS, { latime: LAT, aliniere: "dreapta" });
  scrie(dataRo(o.data), M, 72, 9, sans, rgb(0.7, 0.69, 0.66), { latime: LAT, aliniere: "dreapta" });
  scrie("Garduri metalice · Țiglă metalică · Tablă click", M, 104, 8.5, sans, rgb(0.66, 0.65, 0.62));

  // Modelul ales.
  y = 162;
  scrie("Gard", M, y, 34, serif);
  scrie(model, M + serif.widthOfTextAtSize("Gard ", 34), y, 34, italic, AUR);
  y += 46;
  scrie(`Tablă de ${grosime}  ·  ${culoare.nume}  ·  ${formatNr(s.total)} mp`, M, y, 10.5, sans, MUT);
  y += 18;
  const pentru = [o.nume.trim(), o.localitate.trim()].filter(Boolean).join(", ");
  if (pentru) {
    scrie(`Pregătită pentru ${pentru}`, M, y, 10.5, sans, MUT);
    y += 18;
  }

  // Schița gardului, la scară.
  y += 10;
  {
    const bucati: { x: number; w: number; h: number; e: Element }[] = [];
    let x = 0.1;
    for (const e of o.elemente) {
      for (let k = 0; k < bucatiElement(e) && bucati.length < 30; k++) {
        bucati.push({ x, w: e.latime, h: e.inaltime, e });
        x += e.latime + 0.1;
      }
    }
    const latM = x;
    const inaltM = Math.max(...bucati.map((b) => b.h), 0.6);
    // Cutia se strânge pe gard: un gard lung nu lasă un gol mare deasupra.
    const sc = Math.min((LAT - 48) / latM, 150 / inaltM);
    const cutieH = Math.max(96, inaltM * sc + 52);
    pagina.drawRectangle({ x: M, y: H - y - cutieH, width: LAT, height: cutieH, color: INK });
    const x0 = M + (LAT - latM * sc) / 2;
    const sol = H - y - cutieH + (cutieH - inaltM * sc) / 2;
    const [r, g, b] = hex(culoare.hex);
    const vopsea = rgb(r, g, b);
    const umbra = rgb(r * 0.55, g * 0.55, b * 0.55);
    const lumina = rgb(Math.min(1, r * 1.35 + 0.04), Math.min(1, g * 1.35 + 0.04), Math.min(1, b * 1.35 + 0.04));
    const stalp = rgb(0.17, 0.18, 0.2);
    for (const bc of bucati) {
      const bx = x0 + bc.x * sc;
      const bw = bc.w * sc;
      const bh = bc.h * sc;
      pagina.drawRectangle({ x: bx, y: sol, width: bw, height: bh, color: vopsea });
      const pas = fam.pas * sc;
      for (let ly = sol + bh - pas; ly > sol; ly -= pas) {
        pagina.drawRectangle({ x: bx, y: ly, width: bw, height: Math.max(0.4, pas * 0.16), color: umbra });
        pagina.drawRectangle({ x: bx, y: ly + pas * 0.16, width: bw, height: Math.max(0.25, pas * 0.06), color: lumina, opacity: 0.6 });
      }
      if (ePoarta(bc.e)) {
        pagina.drawRectangle({ x: bx + 1.5, y: sol + 1.5, width: bw - 3, height: bh - 3, borderColor: AUR_D, borderWidth: 1 });
      }
    }
    for (const px of [...bucati.map((bc) => bc.x - 0.1), latM - 0.1]) {
      const h = Math.max(...bucati.map((bc) => bc.h)) * sc + 3;
      pagina.drawRectangle({ x: x0 + px * sc, y: sol - 2, width: Math.max(1.5, 0.1 * sc), height: h, color: stalp });
    }
    pagina.drawLine({ start: { x: M + 16, y: sol - 2 }, end: { x: W - M - 16, y: sol - 2 }, thickness: 0.6, color: rgb(0.45, 0.44, 0.42) });
    y += cutieH;
  }
  if (o.elemente.reduce((n, e) => n + bucatiElement(e), 0) > 30) {
    y += 8;
    scrie("În schiță apar primele 30 de bucăți. Toate sunt în lista de mai jos.", M, y, 8, sans, MUT);
    y += 4;
  }

  // Lista elementelor.
  titlu("Gardul, de la stânga la dreapta");
  const col = { nr: M, el: M + 26, dim: M + 250, buc: M + 380, mp: M + LAT - 70 };
  scrie("Nr.", col.nr, y, 8, sans, MUT);
  scrie("Element", col.el, y, 8, sans, MUT);
  scrie("Înălțime × lățime", col.dim, y, 8, sans, MUT);
  scrie("Buc.", col.buc, y, 8, sans, MUT);
  scrie("Suprafață", col.mp, y, 8, sans, MUT, { latime: 70, aliniere: "dreapta" });
  y += 16;
  linie(y);
  o.elemente.forEach((e, i) => {
    loc(26);
    y += 9;
    scrie(String(i + 1), col.nr, y, 10, sans, MUT);
    scrie(ePoarta(e) ? infoPoarta(e.tip)!.nume : "Panou", col.el, y, 10, sans);
    scrie(dimensiuni(e), col.dim, y, 10, sans);
    scrie(String(bucatiElement(e)), col.buc, y, 10, sans);
    scrie(`${formatNr(mpElement(e))} mp`, col.mp, y, 10, sans, INK, { latime: 70, aliniere: "dreapta" });
    y += 17;
    linie(y);
  });
  if (s.porti > 0) {
    y += 8;
    y += paragraf(
      `Din total, ${formatNr(s.panouri)} mp sunt panouri și ${formatNr(s.porti)} mp umplutura porților. Cadrul și accesoriile porților se stabilesc cu consultantul.`,
      M, y, LAT, 8.5, sans, MUT,
    );
  }

  // Prețul.
  loc(150);
  y += 24;
  const pH = 112;
  pagina.drawRectangle({ x: M, y: H - y - pH, width: LAT, height: pH, color: PIATRA });
  pagina.drawRectangle({ x: M, y: H - y - pH, width: 3, height: pH, color: AUR });
  scrie("PREȚUL GARDULUI", M + 24, y + 20, 7.5, sansB, AUR);
  scrie(`${formatNr(s.total)} mp × ${lei(pretMp * 100)} / mp`, M + 24, y + 40, 10.5, sans, MUT);
  scrie(`${model}, tablă de ${grosime}`, M + 24, y + 58, 10.5, sans, MUT);
  scrie("Total estimativ", M + 24, y + 82, 9, sans, MUT);
  scrie(lei(total), M, y + 46, 38, serif, INK, { latime: LAT - 24, aliniere: "dreapta" });
  y += pH;

  // Celelalte modele, ca să se poată compara pe aceeași dimensiune.
  loc(40 + MODELE.length * 24);
  titlu("Același gard, în toate modelele");
  const c1 = M;
  const c2 = M + LAT - 230;
  const c3 = M + LAT - 110;
  scrie("Model", c1, y, 8, sans, MUT);
  scrie("Tablă 0,45 mm", c2, y, 8, sans, MUT, { latime: 110, aliniere: "dreapta" });
  scrie("Tablă 0,50 mm", c3, y, 8, sans, MUT, { latime: 110, aliniere: "dreapta" });
  y += 16;
  linie(y);
  for (const m of MODELE) {
    const ales = m.id === idModel(o.familie, o.duo);
    if (ales) pagina.drawRectangle({ x: M - 8, y: H - y - 24, width: LAT + 16, height: 24, color: PIATRA });
    y += 7;
    scrie(m.nume, c1, y, 10.5, ales ? sansB : sans);
    for (const [g, cx] of [["0.45", c2], ["0.5", c3]] as const) {
      const p = pretBani(s.total, PRETURI[m.id]![g]);
      const marcat = ales && g === o.grosime;
      scrie(lei(p), cx, y, 10.5, marcat ? sansB : sans, marcat ? AUR : INK, { latime: 110, aliniere: "dreapta" });
    }
    y += 17;
    linie(y);
  }
  y += 8;
  scrie(`DUO înseamnă gard finisat pe ambele fețe: arată la fel din curte și din stradă.`, M, y, 8.5, sans, MUT);
  y += 6;

  // Ce urmează.
  titlu("Ce urmează");
  const pasi = [
    "Ne trimiți oferta sau ne suni, iar un consultant Metallic Group verifică dimensiunile împreună cu tine.",
    "Gardul se produce în fabrica noastră, la dimensiunile confirmate, în culoarea aleasă.",
    "Îl livrăm la adresa ta. Montajul îl fac colaboratorii noștri certificați, la cerere.",
  ];
  pasi.forEach((t, i) => {
    loc(34);
    scrie(String(i + 1).padStart(2, "0"), M, y - 2, 14, serif, AUR);
    y += paragraf(t, M + 30, y, LAT - 30, 10, sans) + 8;
  });
  loc(40);
  y += 4;
  paragraf(
    "Prețuri de listă, calculate pe suprafața scrisă în configurator. Oferta are caracter informativ: prețul final se confirmă după verificarea dimensiunilor. Culorile din schiță sunt orientative.",
    M, y, LAT, 8.5, sans, MUT,
  );

  // Subsolul, pe fiecare pagină.
  const pagini = doc.getPages();
  pagini.forEach((p, i) => {
    pagina = p;
    linie(H - 58, M, W - M, LINIE, 0.6);
    scrie(`Metallic Group  ·  ${SITE.phone}  ·  ${SITE.email}  ·  metallicgroup.ro`, M, H - 46, 8, sans, MUT);
    scrie(`${o.numar}  ·  ${i + 1} / ${pagini.length}`, M, H - 46, 8, sans, MUT, { latime: LAT, aliniere: "dreapta" });
  });

  return doc.save();
}

/** Descarcă oferta; pe telefoanele care nu descarcă direct, o deschide într-un tab. */
export function descarca(bytes: Uint8Array, nume: string) {
  const url = URL.createObjectURL(new Blob([bytes as BlobPart], { type: "application/pdf" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = nume;
  a.rel = "noopener";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}

/** Textul pentru WhatsApp: tot ce trebuie consultantului, fără PDF. */
export function mesajWhatsApp(o: DateOferta) {
  const s = suprafete(o.elemente);
  const model = numeModel(o.familie, o.duo);
  const pretMp = PRETURI[idModel(o.familie, o.duo)]![o.grosime];
  const culoare = CULORI.find((c) => c.id === o.culoare)?.nume ?? o.culoare;
  const randuri = o.elemente.map((e, i) => `${i + 1}. ${numeElement(e)} ${dimensiuni(e)}`);
  return [
    `Bună ziua! Am configurat un gard pe site (oferta ${o.numar}):`,
    `• Model: ${model}, tablă de ${GROSIMI.find((g) => g.id === o.grosime)!.nume}`,
    `• Culoare: ${culoare}`,
    ...randuri.map((r) => `• ${r}`),
    `• Suprafață: ${formatNr(s.total)} mp`,
    `• Preț estimativ: ${lei(pretBani(s.total, pretMp))}`,
    [o.nume.trim(), o.localitate.trim()].filter(Boolean).join(", "),
  ]
    .filter(Boolean)
    .join("\n");
}
