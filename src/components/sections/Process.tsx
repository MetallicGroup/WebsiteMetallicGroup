import { Reveal } from "@/components/Reveal";

const PASI = [
  {
    titlu: "Consultanță gratuită",
    text: "Discutăm proiectul, dimensiunile și bugetul. Îți recomandăm modelul potrivit, fără nicio obligație.",
  },
  {
    titlu: "Ofertă personalizată",
    text: "Primești o ofertă clară, cu produsele, cantitățile, culorile RAL și termenul de livrare.",
  },
  {
    titlu: "Producție și comandă",
    text: "Gardul îl facem în fabrica noastră, la dimensiunile tale. Acoperișul îl comandăm la producătorul ales.",
  },
  {
    titlu: "Livrare și montaj",
    text: "Aducem produsele la tine, iar montajul îl fac colaboratorii noștri certificați.",
  },
];

export function Process() {
  return (
    <section id="proces" className="section-pad bg-secondary">
      <div className="wrap">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">Cum lucrăm</p>
          <h2 className="title-lg mt-5">
            De la prima discuție până la montaj{" "}
            <span className="text-muted-foreground">în patru pași.</span>
          </h2>
        </Reveal>

        <ol className="mt-16 grid gap-px overflow-hidden rounded-[var(--radius-2xl)] border border-border bg-border sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {PASI.map((p, i) => (
            <li key={p.titlu} className="flex flex-col bg-background p-7 sm:min-h-[19rem] sm:p-8">
              <span className="font-display text-6xl text-gold">{i + 1}</span>
              <h3 className="mt-6 text-3xl sm:mt-auto sm:pt-10">{p.titlu}</h3>
              <p className="mt-3 text-[0.9875rem] text-muted-foreground sm:min-h-[4.8em]">{p.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
