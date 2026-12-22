import { Reveal } from "@/components/Reveal";
import { MetalButton } from "@/components/ui/metal-button";
import { useLead, type ProjectType } from "@/components/lead/LeadContext";
import { CULORI } from "@/lib/gard";
import { cn } from "@/lib/utils";

// Numărate din configurator, ca textul să rămână corect când se schimbă lista de culori.
const NR_RAL = new Set(CULORI.filter((c) => c.ral).map((c) => c.ral)).size;
const NR_LEMN = CULORI.filter((c) => c.lemn).length;

type Sistem = {
  nr: string;
  titlu: string;
  text: string;
  img: string;
  alt: string;
  varianta: { img: string; alt: string };
  puncte: string[];
  cta: string;
  tip: ProjectType;
};

const SISTEME: Sistem[] = [
  {
    nr: "01",
    titlu: "Garduri metalice",
    text: "Garduri tip jaluzea MX, varianta DUO, finisată pe ambele fețe, și garduri casetate. Profilele rigidizate țin gardul drept, iar lamelele îți dau intimitatea pe care o vrei.",
    img: "/images/produs-garduri.webp",
    alt: "Panou de gard metalic tip jaluzea, gri antracit, între stâlpi de boltari",
    varianta: { img: "/images/produs-duo.webp", alt: "Gard metalic DUO în culoarea roșu vișiniu" },
    puncte: [
      "Modele MX 15, MX 25, MX 60 și casetat",
      `${NR_RAL} culori RAL, în finisaj mat, lucios sau briliant, plus ${NR_LEMN} imprimeuri lemn`,
      "Tablă zincată și prevopsită",
      "Producție proprie, livrare în toată țara",
    ],
    cta: "Cere ofertă pentru gard",
    tip: "gard",
  },
  {
    nr: "02",
    titlu: "Țiglă metalică și tablă click",
    text: "Țiglă metalică Daily, Briliant și Nobel, sistemele Smart și tablă click Canto, pentru acoperișuri cu linii moderne. Ușoare pe șarpantă și rapide la montaj.",
    img: "/images/produs-tigla.webp",
    alt: "Foaie de țiglă metalică Briliant, roșu cărămiziu",
    varianta: { img: "/images/produs-canto.webp", alt: "Tablă click Canto, roșu cărămiziu" },
    puncte: [
      "Lucrăm cu toți producătorii de acoperișuri metalice",
      "Sisteme complete, cu accesorii originale",
      "Montaj rapid, greutate mică pe șarpantă",
      "Rezistă la intemperii și nu se decolorează",
      "Transport gratuit la adresa ta",
    ],
    cta: "Cere ofertă pentru acoperiș",
    tip: "acoperis",
  },
];

function Rand({ s, i }: { s: Sistem; i: number }) {
  const { openForm } = useLead();
  const invers = i % 2 === 1;
  return (
    <article className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
      <Reveal className={cn("lg:col-span-7", invers && "lg:order-2")}>
        <div className="photo-zoom relative aspect-[5/4] rounded-[var(--radius-2xl)] bg-paper shadow-[var(--shadow-soft)]">
          <img
            src={s.img}
            alt={s.alt}
            loading="lazy"
            width={1600}
            height={1280}
            className="h-full w-full object-contain p-[6%]"
          />
          <div className="absolute right-5 bottom-5 hidden w-[30%] overflow-hidden rounded-[var(--radius-lg)] border border-border bg-white shadow-[var(--shadow-soft)] sm:block">
            <img src={s.varianta.img} alt={s.varianta.alt} loading="lazy" width={600} height={600} className="aspect-square w-full object-contain p-3" />
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.1} className={cn("lg:col-span-5", invers && "lg:order-1")}>
        <p className="font-display text-2xl text-gold">{s.nr}</p>
        <h3 className="mt-3 text-4xl sm:text-5xl">{s.titlu}</h3>
        <p className="mt-5 text-muted-foreground">{s.text}</p>
        <ul className="mt-8 border-t border-border">
          {s.puncte.map((p) => (
            <li key={p} className="flex gap-4 border-b border-border py-3.5 text-[0.9875rem]">
              <span aria-hidden className="mt-[0.7em] h-px w-4 shrink-0 bg-gold" />
              {p}
            </li>
          ))}
        </ul>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <MetalButton onClick={() => openForm(s.tip)}>{s.cta}</MetalButton>
          {s.tip === "gard" && (
            <a
              href="/configurator"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-foreground/25 px-5 text-[0.9375rem] font-medium transition-colors hover:border-foreground/60 hover:bg-foreground/[0.04]"
            >
              Primește oferta din configurator
            </a>
          )}
        </div>
      </Reveal>
    </article>
  );
}

export function Products() {
  return (
    <section id="produse" className="section-pad">
      <div className="wrap">
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow">Produse</p>
            <h2 className="title-lg mt-5">Garduri și acoperișuri metalice, pe măsura casei tale</h2>
          </div>
          <p className="lead lg:col-span-5">
            Alegi modelul, culoarea și finisajul. Gardul îl producem noi, la dimensiunile tale, iar
            acoperișul îl alegem împreună, de la toți producătorii.
          </p>
        </Reveal>

        <div className="mt-16 space-y-24 sm:mt-20 lg:space-y-32">
          {SISTEME.map((s, i) => (
            <Rand key={s.nr} s={s} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
