// Prețurile de listă Metallic Group, în lei pe mp. Stau doar pe server:
// nu ajung în codul paginii, iar omul le vede numai în oferta PDF.
// Primul preț e pentru tabla de 0,5 mm, al doilea pentru 0,6 mm.

import type { Grosime } from "@/lib/gard";

export const PRETURI: Record<string, Record<Grosime, number>> = {
  mx15: { "0.5": 320, "0.6": 350 },
  "mx15-duo": { "0.5": 450, "0.6": 520 },
  mx25: { "0.5": 250, "0.6": 300 },
  "mx25-duo": { "0.5": 400, "0.6": 460 },
  mx60: { "0.5": 265, "0.6": 320 },
  "mx60-duo": { "0.5": 425, "0.6": 480 },
  mc75: { "0.5": 380, "0.6": 420 },
  mc105: { "0.5": 360, "0.6": 400 },
};
