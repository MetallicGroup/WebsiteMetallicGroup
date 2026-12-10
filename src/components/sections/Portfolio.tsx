import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

const PROIECTE = [
  { img: "/images/portfolio-mx25-2.png", model: "MX 25", alt: "Gard și porți MX 25 gri antracit la o casă cu stâlpi albi", span: "col-span-2 row-span-2" },
  { img: "/images/portfolio-mx15-2.png", model: "MX 15", alt: "Gard MX 15 antracit pe soclu bej, cu gazon în față", span: "" },
  { img: "/images/portfolio-mx60-1.png", model: "MX 60", alt: "Gard MX 60 în finisaj imitație de lemn, de-a lungul unei alei", span: "" },
  { img: "/images/portfolio-mx60-2.png", model: "MX 60", alt: "Gard MX 60 antracit pe soclu alb, pe o stradă", span: "" },
  { img: "/images/portfolio-mc75-1.png", model: "MC 75", alt: "Gard casetat MC 75 gri, cu stâlpi metalici", span: "" },
  { img: "/images/portfolio-mx25-1.png", model: "MX 25", alt: "Gard MX 25 negru, cu poartă pietonală, între stâlpi de boltari", span: "col-span-2" },
  { img: "/images/portfolio-mc105-1.png", model: "MC 105", alt: "Gard MC 105 antracit pe zid alb, cu stâlpi albi", span: "" },
  { img: "/images/portfolio-mx15-1.png", model: "MX 15", alt: "Gard MX 15 antracit lângă o casă cu acoperiș închis", span: "" },
];

export function Portfolio() {
  const [activ, setActiv] = useState<number | null>(null);
  const inchide = useCallback(() => setActiv(null), []);
  const muta = useCallback(
    (d: number) => setActiv((i) => (i === null ? i : (i + d + PROIECTE.length) % PROIECTE.length)),
    [],
  );

  useEffect(() => {
    if (activ === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") inchide();
      if (e.key === "ArrowRight") muta(1);
      if (e.key === "ArrowLeft") muta(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [activ, inchide, muta]);

  const p = activ !== null ? PROIECTE[activ] : null;

  return (
    <section id="portofoliu" className="band-dark section-pad">
      <div className="wrap">
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow">Portofoliu</p>
            <h2 className="title-lg mt-5">Garduri montate la clienții noștri</h2>
          </div>
          <p className="lead lg:col-span-5">
            Câteva dintre cele peste 20.000 de proiecte. Apasă pe o fotografie ca s-o vezi mare.
          </p>
        </Reveal>

        <div className="mt-14 grid auto-rows-[10.5rem] grid-cols-2 gap-3 sm:auto-rows-[14rem] sm:gap-4 lg:mt-16 lg:auto-rows-[16rem] lg:grid-cols-4">
          {PROIECTE.map((x, i) => (
            <button
              key={x.img}
              type="button"
              onClick={() => setActiv(i)}
              aria-label={`Mărește fotografia: gard ${x.model}`}
              className={cn(
                "photo-zoom relative rounded-[var(--radius-xl)] bg-secondary transition-transform duration-300 hover:-translate-y-0.5",
                x.span,
              )}
            >
              <img src={x.img} alt={x.alt} loading="lazy" width={1024} height={768} className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {p && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Gard ${p.model}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={inchide}
            className="band-dark fixed inset-0 z-[60] flex items-center justify-center !bg-[#0d0f10]/95 p-4 backdrop-blur sm:p-10"
          >
            <motion.img
              key={p.img}
              src={p.img}
              alt={p.alt}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[80svh] max-w-full rounded-[var(--radius-lg)] object-contain"
            />
            <div className="absolute inset-x-0 bottom-5 flex items-center justify-center gap-3" onClick={(e) => e.stopPropagation()}>
              <button type="button" aria-label="Fotografia anterioară" onClick={() => muta(-1)} className="flex h-12 w-12 items-center justify-center rounded-full border border-border hover:border-foreground/60">
                <ArrowLeft className="h-5 w-5" />
              </button>
              <span className="min-w-20 text-center text-sm text-muted-foreground">
                {(activ ?? 0) + 1} / {PROIECTE.length}
              </span>
              <button type="button" aria-label="Fotografia următoare" onClick={() => muta(1)} className="flex h-12 w-12 items-center justify-center rounded-full border border-border hover:border-foreground/60">
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
            <button type="button" aria-label="Închide" onClick={inchide} className="absolute top-4 right-4 flex h-12 w-12 items-center justify-center rounded-full border border-border hover:border-foreground/60">
              <X className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
