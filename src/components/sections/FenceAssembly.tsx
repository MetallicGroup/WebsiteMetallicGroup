import { useEffect, useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";
import type { Montaj } from "@/lib/montaj3d";

/**
 * Gardul MX 60 care se montează la derulare, apoi se poate roti cu degetul sau cu mouse-ul.
 * Rotirea nu blochează derularea paginii: pe telefon doar mișcarea pe orizontală întoarce gardul.
 */
export function FenceAssembly() {
  const sectiune = useRef<HTMLElement>(null);
  const cutie = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [stare, setStare] = useState<"incarca" | "gata" | "eroare">("incarca");

  useEffect(() => {
    const sec = sectiune.current!;
    const el = cutie.current!;
    const cv = canvas.current!;
    const fix = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let viu = true;
    let montaj: Montaj | null = null;
    let cadru = 0;
    let vizibil = false;
    let p = fix ? 1 : 0;
    let rot = 0;
    let rotTinta = 0;
    let rotMax = 0.75;
    let desenat = "";

    const tinta = () => {
      if (fix) return 1;
      const r = sec.getBoundingClientRect();
      // Începe când secțiunea ajunge la jumătatea ecranului și se termină puțin înainte să plece.
      const start = window.innerHeight * 0.5;
      const lung = r.height - window.innerHeight + start;
      return Math.min(1, Math.max(0, (start - r.top) / (lung * 0.88)));
    };
    const pas = () => {
      cadru = 0;
      if (!viu || !montaj || !vizibil) return;
      const t = tinta();
      p += (t - p) * 0.14;
      rot += (rotTinta - rot) * 0.16;
      if (Math.abs(t - p) < 0.0005) p = t;
      if (Math.abs(rotTinta - rot) < 0.0005) rot = rotTinta;
      const w = el.clientWidth;
      const h = el.clientHeight;
      const cheie = `${p}|${rot}|${w}|${h}`;
      if (cheie !== desenat && w > 10 && h > 10) {
        desenat = cheie;
        montaj.randeaza(w, h, p, rot);
      }
      // Când nimic nu se mai mișcă, nu mai consumăm baterie până la următoarea derulare.
      if (p !== t || rot !== rotTinta) cere();
    };
    const cere = () => {
      if (!cadru) cadru = requestAnimationFrame(pas);
    };

    const io = new IntersectionObserver(
      ([e]) => {
        vizibil = e!.isIntersecting;
        if (!vizibil) return;
        if (!montaj && !cv.dataset["pornit"]) {
          cv.dataset["pornit"] = "1";
          import("@/lib/montaj3d")
            .then(async ({ Montaj, ROTIRE_MAX }) => {
              rotMax = ROTIRE_MAX;
              const m = await Montaj.porneste(cv);
              if (!viu) return m.dispose();
              montaj = m;
              setStare("gata");
              cere();
            })
            .catch((err) => {
              console.error(err);
              if (viu) setStare("eroare");
            });
        }
        cere();
      },
      { rootMargin: "60% 0px" },
    );
    io.observe(sec);
    const ro = new ResizeObserver(cere);
    ro.observe(el);
    window.addEventListener("scroll", cere, { passive: true });

    let x0: number | null = null;
    let rot0 = 0;
    const jos = (e: PointerEvent) => {
      x0 = e.clientX;
      rot0 = rotTinta;
      el.setPointerCapture(e.pointerId);
    };
    const misca = (e: PointerEvent) => {
      if (x0 === null) return;
      rotTinta = Math.min(rotMax * 1.6, Math.max(-rotMax * 0.6, rot0 + ((e.clientX - x0) / el.clientWidth) * 2.2));
      cere();
    };
    const sus = () => (x0 = null);
    el.addEventListener("pointerdown", jos);
    el.addEventListener("pointermove", misca);
    el.addEventListener("pointerup", sus);
    el.addEventListener("pointercancel", sus);

    return () => {
      viu = false;
      delete cv.dataset["pornit"];
      cancelAnimationFrame(cadru);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("scroll", cere);
      el.removeEventListener("pointerdown", jos);
      el.removeEventListener("pointermove", misca);
      el.removeEventListener("pointerup", sus);
      el.removeEventListener("pointercancel", sus);
      montaj?.dispose();
    };
  }, []);

  return (
    <section id="asamblare" ref={sectiune} className="relative h-[210vh] bg-secondary motion-reduce:h-auto">
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden bg-[radial-gradient(120%_90%_at_50%_35%,#fbfaf7_0%,#efebe3_55%,#ddd6c9_100%)] pt-24 pb-6 sm:pt-28">
        <div className="wrap grid gap-3 lg:grid-cols-12 lg:items-end lg:gap-6">
          <div className="lg:col-span-7">
            <p className="eyebrow">Cum e făcut</p>
            <h2 className="title-lg mt-4">Lamelă cu lamelă</h2>
          </div>
          <p className="text-muted-foreground lg:col-span-5">
            Modelul MX 60, în gri închis RAL 7016 mat, montat între stâlpi, pe soclu.
          </p>
        </div>

        <div
          ref={cutie}
          role="img"
          aria-label="Gard metalic MX 60 gri închis, între stâlpi, pe soclu"
          className="relative mt-2 min-h-0 flex-1 cursor-grab touch-pan-y select-none [mask-image:linear-gradient(180deg,transparent_0,#000_9%)] active:cursor-grabbing"
        >
          <canvas ref={canvas} className="absolute inset-0 h-full w-full" />
          {stare === "eroare" && (
            <img src="/images/portfolio-mx60-2.png" alt="" className="absolute inset-0 h-full w-full object-contain p-6" />
          )}
        </div>

        {stare !== "eroare" && (
          <p className="pointer-events-none flex items-center justify-center gap-2 text-sm text-muted-foreground max-sm:pb-16">
            <MoveHorizontal className="h-4 w-4 text-gold" aria-hidden /> Trage de gard ca să-l rotești
          </p>
        )}
      </div>
    </section>
  );
}
