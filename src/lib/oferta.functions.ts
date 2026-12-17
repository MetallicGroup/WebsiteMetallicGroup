// Calculul prețurilor pentru ofertă, făcut pe server. Pagina trimite doar cotele
// și primește înapoi prețul gardului în fiecare model, la fiecare grosime.

import { createServerFn } from "@tanstack/react-start";
import { GROSIMI, LIMITE, MODELE, panouValid, suprafata, type Grosime, type Panou } from "@/lib/gard";
import { PRETURI } from "@/lib/preturi.server";

export type PretModel = { id: string; pretMp: Record<Grosime, number>; total: Record<Grosime, number> };
export type Preturi = { suprafata: number; modele: PretModel[] };

function valideaza(d: unknown): Panou[] {
  if (!Array.isArray(d) || d.length < 1 || d.length > LIMITE.randuri) throw new Error("Cote lipsă sau prea multe rânduri");
  const l = d.map((x) => {
    const p = x as Record<string, unknown>;
    return { lungime: Number(p?.["lungime"]), inaltime: Number(p?.["inaltime"]), bucati: Number(p?.["bucati"]) };
  });
  if (!l.every(panouValid)) throw new Error("Cote în afara limitelor");
  return l;
}

export const calculeazaPreturi = createServerFn({ method: "POST" })
  .inputValidator(valideaza)
  .handler(async ({ data }): Promise<Preturi> => {
    const mp = suprafata(data);
    return {
      suprafata: mp,
      modele: MODELE.map((m) => {
        const pretMp = PRETURI[m.id]!;
        const total = Object.fromEntries(GROSIMI.map((g) => [g.id, Math.round(mp * pretMp[g.id] * 100)])) as Record<Grosime, number>;
        return { id: m.id, pretMp, total };
      }),
    };
  });
