// Oferta PDF, făcută în browser din cotele omului și din prețurile primite de la server
// abia la generare. pdf-lib se încarcă doar când omul apasă pe buton.

import {
  culoare as culoareDupaId,
  cote,
  FAMILII,
  GROSIMI,
  MODELE,
  formatNr,
  lei,
  mpPanou,
  nrPanouri,
  suprafata,
  type Grosime,
  type Panou,
} from "@/lib/gard";
import type { Preturi } from "@/lib/oferta.functions";
import { SITE } from "@/lib/site";

export type DateOferta = {
  numar: string;
  data: Date;
  familie: string;
  grosime: Grosime;
  culoare: string;
  elemente: Panou[];
  nume: string;
  telefon: string;
  localitate: string;
};

const dataRo = (d: Date) =>
  new Intl.DateTimeFormat("ro-RO", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Bucharest" }).format(d);

const hex = (h: string) => {
  const n = parseInt(h.replace("#", ""), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255] as const;
};

/** Imaginile 3D, făcute în browser din modelele Metallic Group; fără ele rămân schița și pozele. */
export type Imagini3D = { gard: Uint8Array; modele: Record<string, Uint8Array> };
/** Mărimea în pixeli la care se randează imaginile 3D (de câteva ori mărimea din PDF, ca să fie clare la tipar). */
export const MARIME_3D = { gard: { w: 1497, h: 390 }, model: { w: 450, h: 336 } };

export async function genereazaOferta(o: DateOferta & { preturi: Preturi; imagini?: Imagini3D | undefined }): Promise<Uint8Array> {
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
  const fotoUrl = [...new Set(MODELE.map((m) => m.foto))];
  const fotoBytes = await Promise.all(fotoUrl.map(ia));

  const doc = await PDFDocument.create();
  doc.registerFontkit(fontkit);
  const serif = await doc.embedFont(bSerif, { subset: true });
  const italic = await doc.embedFont(bItalic, { subset: true });
  const sans = await doc.embedFont(bSans, { subset: true });
  const sansB = await doc.embedFont(bSansB, { subset: true });
  const logo = await doc.embedPng(bLogo);
  const poze = new Map(await Promise.all(fotoUrl.map(async (u, i) => [u, await doc.embedJpg(fotoBytes[i]!)] as const)));
  const gard3d = o.imagini ? await doc.embedJpg(o.imagini.gard) : null;
  const modele3d = new Map(
    o.imagini ? await Promise.all(Object.entries(o.imagini.modele).map(async ([f, b]) => [f, await doc.embedJpg(b)] as const)) : [],
  );

  const model = FAMILII.find((f) => f.id === o.familie)!.nume;
  const culoare = culoareDupaId(o.culoare);
  const fam = FAMILII.find((f) => f.id === o.familie)!;
  const mp = suprafata(o.elemente);
  // Omul alege doar familia; în ofertă primește și varianta cu o față, și DUO.
  const variante = MODELE.filter((m) => m.familie === o.familie).map((m) => ({ m, p: o.preturi.modele.find((x) => x.id === m.id)! }));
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
  const n = nrPanouri(o.elemente);
  scrie(`${n} ${n === 1 ? "panou" : "panouri"}  ·  ${formatNr(mp)} mp  ·  ${culoare.nume}`, M, y, 10.5, sans, MUT);
  y += 18;
  const pentru = [o.nume.trim(), o.localitate.trim()].filter(Boolean).join(", ");
  if (pentru) {
    scrie(`Pregătită pentru ${pentru}${o.telefon.trim() ? `  ·  tel. ${o.telefon.trim()}` : ""}`, M, y, 10.5, sans, MUT);
    y += 18;
  }

  // Gardul în 3D, în modelul și culoarea alese; dacă browserul n-a putut face 3D, schița la scară.
  y += 10;
  if (gard3d) {
    const ih = (LAT * MARIME_3D.gard.h) / MARIME_3D.gard.w;
    pagina.drawImage(gard3d, { x: M, y: H - y - ih, width: LAT, height: ih });
    y += ih;
  } else {
    const bucati: { x: number; w: number; h: number }[] = [];
    let x = 0.1;
    for (const e of o.elemente) {
      for (let k = 0; k < e.bucati && bucati.length < 30; k++) {
        bucati.push({ x, w: e.lungime, h: e.inaltime });
        x += e.lungime + 0.1;
      }
    }
    const latM = x;
    const inaltM = Math.max(...bucati.map((b) => b.h));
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
      // Aliniate sus, ca la montaj; diferența de înălțime rămâne jos, în soclu.
      const jos = sol + (inaltM - bc.h) * sc;
      if (jos > sol) pagina.drawRectangle({ x: bx, y: sol, width: bw, height: jos - sol, color: rgb(0.62, 0.6, 0.56) });
      pagina.drawRectangle({ x: bx, y: jos, width: bw, height: bh, color: vopsea });
      const pas = fam.pas * sc;
      for (let ly = jos + bh - pas; ly > jos; ly -= pas) {
        pagina.drawRectangle({ x: bx, y: ly, width: bw, height: Math.max(0.4, pas * 0.16), color: umbra });
        pagina.drawRectangle({ x: bx, y: ly + pas * 0.16, width: bw, height: Math.max(0.25, pas * 0.06), color: lumina, opacity: 0.6 });
      }
    }
    for (const px of [...bucati.map((bc) => bc.x - 0.1), latM - 0.1]) {
      const h = inaltM * sc + 3;
      pagina.drawRectangle({ x: x0 + px * sc, y: sol - 2, width: Math.max(1.5, 0.1 * sc), height: h, color: stalp });
    }
    pagina.drawLine({ start: { x: M + 16, y: sol - 2 }, end: { x: W - M - 16, y: sol - 2 }, thickness: 0.6, color: rgb(0.45, 0.44, 0.42) });
    y += cutieH;
  }
  if (n > 30) {
    y += 8;
    scrie(`În ${gard3d ? "imagine" : "schiță"} apar primele 30 de panouri. Toate sunt în lista de mai jos.`, M, y, 8, sans, MUT);
    y += 4;
  }

  // Cotele.
  titlu("Cotele gardului");
  const col = { nr: M, el: M + 26, dim: M + 210, buc: M + 360, mp: M + LAT - 70 };
  scrie("Nr.", col.nr, y, 8, sans, MUT);
  scrie("Element", col.el, y, 8, sans, MUT);
  scrie("Lungime × înălțime", col.dim, y, 8, sans, MUT);
  scrie("Panouri", col.buc, y, 8, sans, MUT);
  scrie("Suprafață", col.mp, y, 8, sans, MUT, { latime: 70, aliniere: "dreapta" });
  y += 16;
  linie(y);
  o.elemente.forEach((e, i) => {
    loc(26);
    y += 9;
    scrie(String(i + 1), col.nr, y, 10, sans, MUT);
    scrie("Panou", col.el, y, 10, sans);
    scrie(cote(e), col.dim, y, 10, sans);
    scrie(String(e.bucati), col.buc, y, 10, sans);
    scrie(`${formatNr(mpPanou(e))} mp`, col.mp, y, 10, sans, INK, { latime: 70, aliniere: "dreapta" });
    y += 17;
    linie(y);
  });
  y += 9;
  scrie("Total", col.el, y, 10, sansB);
  scrie(String(n), col.buc, y, 10, sansB);
  scrie(`${formatNr(mp)} mp`, col.mp, y, 10, sansB, INK, { latime: 70, aliniere: "dreapta" });
  y += 12;

  // Modelul ales, pe scurt; toate modelele sunt pe pagina următoare.
  loc(130);
  y += 24;
  const pH = 104;
  pagina.drawRectangle({ x: M, y: H - y - pH, width: LAT, height: pH, color: PIATRA });
  pagina.drawRectangle({ x: M, y: H - y - pH, width: 3, height: pH, color: AUR });
  scrie("MODELUL ALES DE TINE", M + 24, y + 20, 7.5, sansB, AUR);
  scrie(`${model}, tablă de ${grosime}`, M + 24, y + 40, 10.5, sans, MUT);
  scrie(`${formatNr(mp)} mp`, M + 24, y + 58, 10.5, sans, MUT);
  scrie("Toate modelele, la 0,5 și 0,6 mm, pe pagina următoare", M + 24, y + 80, 8.5, sans, MUT);
  // O coloană de preț pe variantă: o față și DUO, sau doar una la casetate.
  variante.forEach(({ m, p }, i) => {
    const cx = M + LAT - 24 - (variante.length - i) * 130;
    const eticheta = m.duo ? "DUO, ambele fețe" : variante.length > 1 ? "O față finisată" : "Preț";
    scrie(eticheta, cx, y + 24, 8.5, sans, MUT, { latime: 130, aliniere: "dreapta" });
    scrie(lei(p.total[o.grosime]), cx, y + 42, 26, serif, INK, { latime: 130, aliniere: "dreapta" });
    scrie(`${p.pretMp[o.grosime]} lei / mp`, cx, y + 78, 8.5, sans, MUT, { latime: 130, aliniere: "dreapta" });
  });
  y += pH;

  // Ce urmează: trei coloane, ținute împreună, ca oferta cu câteva dimensiuni să rămână pe două pagini.
  // Blocul are vreo 71 pt și are voie până aproape de subsol.
  if (y + 71 > H - 72) pagNoua();
  y += 18;
  scrie("CE URMEAZĂ", M, y, 7.5, sansB, AUR);
  y += 16;
  const pasi = [
    "Ne trimiți oferta sau ne suni, iar un consultant Metallic Group verifică cotele împreună cu tine.",
    "Gardul se produce în fabrica noastră, la dimensiunile confirmate, în culoarea aleasă.",
    "Îl livrăm la adresa ta. Montajul îl fac colaboratorii noștri certificați, la cerere.",
  ];
  const latCol = (LAT - 36) / 3;
  y += Math.max(
    ...pasi.map((t, i) => {
      const cx = M + i * (latCol + 18);
      scrie(String(i + 1).padStart(2, "0"), cx, y - 1, 14, serif, AUR);
      return paragraf(t, cx + 22, y, latCol - 22, 8.5, sans);
    }),
  );
  // Gardul tău, în toate modelele: poza, cu o față sau DUO, și prețul la 0,5 și la 0,6 mm.
  pagNoua();
  scrie("Gardul tău,", M, y, 30, serif);
  scrie("în toate modelele", M + serif.widthOfTextAtSize("Gardul tău, ", 30), y, 30, italic, AUR);
  y += 40;
  scrie(`Aceleași cote, ${formatNr(mp)} mp, în fiecare model Metallic Group, la ambele grosimi de tablă.`, M, y, 10, sans, MUT);
  y += 30;
  const cP = M + 92;
  const c05 = M + LAT - 210;
  const c06 = M + LAT - 100;
  scrie("Model", cP, y, 8, sans, MUT);
  scrie("Tablă 0,5 mm", c05, y, 8, sans, MUT, { latime: 100, aliniere: "dreapta" });
  scrie("Tablă 0,6 mm", c06, y, 8, sans, MUT, { latime: 100, aliniere: "dreapta" });
  y += 14;
  linie(y);
  const RH = 70;
  for (const m of MODELE) {
    const p = o.preturi.modele.find((x) => x.id === m.id)!;
    const eAles = m.familie === o.familie;
    if (eAles) {
      pagina.drawRectangle({ x: M - 8, y: H - y - RH, width: LAT + 16, height: RH, color: PIATRA });
      pagina.drawRectangle({ x: M - 8, y: H - y - RH, width: 2.5, height: RH, color: AUR });
    }
    const poza = modele3d.get(m.id) ?? poze.get(m.foto)!;
    pagina.drawImage(poza, { x: M, y: H - y - 7 - 56, width: 75, height: 56 });
    scrie(m.nume, cP, y + 12, 17, serif);
    scrie(m.duo ? "DUO, finisat pe ambele fețe" : FAMILII.find((f) => f.id === m.familie)!.areDuo ? "O față finisată" : "Gard casetat", cP, y + 35, 8.5, sans, MUT);
    if (eAles) scrie("MODELUL ALES DE TINE", cP, y + 50, 7, sansB, AUR);
    for (const [g, cx] of [["0.5", c05], ["0.6", c06]] as const) {
      const marcat = eAles && g === o.grosime;
      scrie(lei(p.total[g]), cx, y + 18, 12, marcat || eAles ? sansB : sans, marcat ? AUR : INK, { latime: 100, aliniere: "dreapta" });
      scrie(`${p.pretMp[g]} lei / mp`, cx, y + 37, 8, sans, MUT, { latime: 100, aliniere: "dreapta" });
    }
    y += RH;
    linie(y);
  }
  y += 14;
  paragraf(
    `DUO înseamnă gard finisat pe ambele fețe: arată la fel din curte și din stradă. ${gard3d ? `Imaginile arată fiecare model din profil, tăiat la capăt, în ${culoare.nume}.` : "Pozele arată modelul; culoarea gardului tău este cea aleasă în configurator."} Prețuri de listă, calculate pe suprafața din cotele tale. Oferta are caracter informativ: prețul final se confirmă după verificarea cotelor.`,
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

/** Textul pentru WhatsApp: configurația și cotele, fără prețuri; consultantul revine cu oferta. */
export function mesajWhatsApp(o: DateOferta) {
  const model = FAMILII.find((f) => f.id === o.familie)!.nume;
  const culoare = culoareDupaId(o.culoare).nume;
  return [
    `Bună ziua! Am configurat un gard pe site (${o.numar}):`,
    `• Model: ${model}, tablă de ${GROSIMI.find((g) => g.id === o.grosime)!.nume}`,
    `• Culoare: ${culoare}`,
    ...o.elemente.map((e) => `• ${e.bucati} ${e.bucati === 1 ? "panou" : "panouri"} de ${cote(e)}`),
    `• Suprafață: ${formatNr(suprafata(o.elemente))} mp`,
    [o.nume.trim(), o.telefon.trim(), o.localitate.trim()].filter(Boolean).join(", "),
  ]
    .filter(Boolean)
    .join("\n");
}
