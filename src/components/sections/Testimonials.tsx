import { Star } from "lucide-react";
import { Reveal } from "@/components/Reveal";

// Recenzii de pe Google, păstrate așa cum le-au scris clienții.
const RECENZII = [
  {
    nume: "Marian Bajenaru",
    text: "Mulțumesc pentru ajutorul acordat de către domnul Alexandru Croitoru, de la elaborarea ofertei până la detalii în amănunt despre montaj. O firmă excelentă, o recomand la toată lumea.",
  },
  {
    nume: "Marcel Plopeanu",
    text: "Calitate, seriozitate, promptitudine și lucrare bine făcută. Recomand tuturor celor care au nevoie de un acoperiș de calitate.",
  },
  {
    nume: "Corina Stefan",
    text: "O echipă cu valori reale, oneste, puse în lucru de oameni faini. Atenți la detalii și orientați spre clienți.",
  },
  {
    nume: "Grig Adamov",
    text: "Oameni amabili, serviabili, produsele corespund descrierii. Per total o experiență foarte plăcută!",
  },
  {
    nume: "Laurențiu Urum",
    text: "Suntem foarte mulțumiți, sunt o echipă de profesioniști. Recomand.",
  },
  {
    nume: "Razvan Rosu",
    text: "Cei mai buni și calitativ de pe piață! Recomand cu toată încrederea.",
  },
];

function Stele() {
  return (
    <div className="flex gap-0.5" role="img" aria-label="5 stele din 5">
      {Array.from({ length: 5 }).map((_, s) => (
        <Star key={s} aria-hidden className="h-4 w-4 fill-gold text-gold" />
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <section id="recenzii" className="section-pad">
      <div className="wrap">
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow">Recenzii</p>
            <h2 className="title-lg mt-5">
              Ce spun clienții{" "}
              <span className="text-muted-foreground">după montaj.</span>
            </h2>
          </div>
          <p className="lead lg:col-span-5">Recenzii lăsate pe Google de clienți Metallic Group.</p>
        </Reveal>

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {RECENZII.map((r) => (
            <figure key={r.nume} className="flex h-full flex-col rounded-[var(--radius-2xl)] border border-border bg-paper p-7 sm:p-8">
              <Stele />
              <blockquote className="mt-5 flex-1 text-[1.0625rem] leading-relaxed">„{r.text}”</blockquote>
              <figcaption className="mt-7 flex items-center gap-3 border-t border-border pt-5 text-sm">
                <span aria-hidden className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary font-display text-lg">
                  {r.nume[0]}
                </span>
                <span>
                  <span className="block font-medium">{r.nume}</span>
                  <span className="text-muted-foreground">Recenzie Google</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
