import { useEffect, useRef, useState } from "react";
import { DesenGard } from "@/components/configurator/DesenGard";
import { culoare as culoareDupaId, type Panou } from "@/lib/gard";
import type { Cota, Scena } from "@/lib/gard3d";

/**
 * Gardul în 3D, din față, din modelele Metallic Group. Nu se rotește: omul îl vede cum arată din stradă.
 * Dacă telefonul nu poate desena 3D, rămâne schița 2D.
 */
export function Gard3D({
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
  const cutie = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const scena = useRef<Scena | null>(null);
  const [stare, setStare] = useState<"incarca" | "gata" | "eroare">("incarca");
  const [cote, setCote] = useState<Cota[]>([]);
  const ultim = useRef(0);
  // Panourile vin ca listă nouă la fiecare randare a configuratorului: redesenăm doar când se schimbă cotele.
  const cheie = JSON.stringify(elemente);

  useEffect(() => {
    let viu = true;
    import("@/lib/gard3d")
      .then(({ Scena, incarca }) => incarca().then(() => Scena))
      .then((Scena) => {
        if (!viu || !canvas.current) return;
        scena.current = new Scena(canvas.current);
        setStare("gata");
      })
      .catch((e) => {
        console.error(e);
        if (viu) setStare("eroare");
      });
    return () => {
      viu = false;
      scena.current?.dispose();
      scena.current = null;
    };
  }, []);

  useEffect(() => {
    const s = scena.current;
    const el = cutie.current;
    if (stare !== "gata" || !s || !el) return;
    const tura = ++ultim.current;
    const deseneaza = () => {
      const r = el.getBoundingClientRect();
      if (r.width < 10 || r.height < 10) return;
      setCote(s.randeaza(r.width, r.height, Math.min(window.devicePixelRatio, 2)));
    };
    s.seteaza({ familie, culoare: culoareDupaId(culoare), elemente: JSON.parse(cheie) as Panou[] })
      .then((are) => {
        if (tura !== ultim.current) return;
        if (are) deseneaza();
        else setCote([]);
      })
      .catch((e) => {
        console.error(e);
        setStare("eroare");
      });
    const ro = new ResizeObserver(() => tura === ultim.current && deseneaza());
    ro.observe(el);
    return () => ro.disconnect();
  }, [stare, familie, culoare, cheie]);

  if (stare === "eroare") return <DesenGard elemente={elemente} culoare={culoare} familie={familie} eticheta={eticheta} />;

  return (
    <div ref={cutie} className="relative h-full w-full" role="img" aria-label={eticheta}>
      <canvas ref={canvas} className="absolute inset-0 h-full w-full" />
      {stare === "incarca" && (
        <p className="absolute inset-0 flex items-center justify-center text-sm text-muted-foreground">Se încarcă gardul 3D…</p>
      )}
      {cote.map((k, i) => {
        const w = k.x2 - k.x1;
        // Pe un rând îngust nu încape toată cota: rămâne doar lungimea, restul e în ofertă.
        const text = w > k.text.length * 6.2 ? k.text : w > 34 ? k.text.split(" × ").at(-2)! : "";
        return (
          <div key={i} aria-hidden className="pointer-events-none absolute" style={{ left: k.x1, width: w, top: k.y - 22 }}>
            <div className="truncate text-center text-[0.6875rem] leading-none text-foreground/75 tabular-nums">{text}</div>
            <div className="mt-1.5 h-2 border-x border-t border-foreground/35" />
          </div>
        );
      })}
    </div>
  );
}
