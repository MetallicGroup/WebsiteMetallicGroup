import { useRef, useState, type ReactNode } from "react";
import { ArrowDown, ArrowUp, Check, FileDown, Loader2, MessageCircle, Phone, Plus, X } from "lucide-react";
import { MetalButton } from "@/components/ui/metal-button";
import { MAX_DESENATE } from "@/components/configurator/DesenGard";
import { Gard3D } from "@/components/configurator/Gard3D";
import {
  CULOARE_IMPLICITA,
  CULORI,
  FAMILII,
  FINISAJE,
  culoare as culoareDupaId,
  type Culoare,
  type Finisaj,
  GROSIMI,
  LIMITE,
  citesteNumar,
  eroareBucati,
  eroareCota,
  eroareLocalitate,
  eroareNume,
  eroareTelefon,
  formatNr,
  nrPanouri,
  suprafata,
  type Grosime,
  type Panou,
} from "@/lib/gard";
import { calculeazaPreturi } from "@/lib/oferta.functions";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

// Omul scrie cotele în centimetri; în calcul le trecem în metri.
type Rand = { key: number; lungime: string; inaltime: string; bucati: string };
type Camp = "lungime" | "inaltime" | "bucati";

const citeste = (r: Rand): Panou => ({
  lungime: citesteNumar(r.lungime) / 100,
  inaltime: citesteNumar(r.inaltime) / 100,
  bucati: citesteNumar(r.bucati),
});

const eroriRand = (r: Rand): Record<Camp, string | null> => ({
  lungime: eroareCota("lungime", citesteNumar(r.lungime)),
  inaltime: eroareCota("inaltime", citesteNumar(r.inaltime)),
  bucati: eroareBucati(citesteNumar(r.bucati)),
});
const eBun = (r: Rand) => !Object.values(eroriRand(r)).some(Boolean);
const gol = (r: Rand) => !r.lungime.trim() && !r.inaltime.trim();

// Nimic completat dinainte: omul își scrie singur cotele.
const START: Rand[] = [{ key: 1, lungime: "", inaltime: "", bucati: "" }];

const telefonWa = SITE.phoneHref.replace(/\D/g, "");

function Pas({ nr, titlu, ajutor, children }: { nr: string; titlu: string; ajutor?: string; children: ReactNode }) {
  return (
    <fieldset className="min-w-0 border-t border-border pt-8">
      <legend className="sr-only">{titlu}</legend>
      <div className="flex items-baseline gap-4">
        <span aria-hidden className="font-display text-2xl text-gold">{nr}</span>
        <h2 className="text-3xl sm:text-4xl">{titlu}</h2>
      </div>
      {ajutor && <p className="mt-2 text-[0.9375rem] text-muted-foreground">{ajutor}</p>}
      <div className="mt-6">{children}</div>
    </fieldset>
  );
}

/**
 * Imaginile 3D pentru ofertă: gardul omului în modelul ales și câte un panou de-al lui în fiecare model.
 * DUO arată la fel din față, așa că folosește imaginea modelului cu o față. Dacă 3D-ul nu merge pe
 * telefonul omului, oferta iese cu schița și cu pozele.
 */
async function imagini3D(
  d: { familie: string; culoare: string; elemente: Panou[] },
  marime: { gard: { w: number; h: number }; model: { w: number; h: number } },
) {
  try {
    const { imagini } = await import("@/lib/gard3d");
    const culoare = culoareDupaId(d.culoare);
    const primul = d.elemente[0]!;
    const unPanou = [{ ...primul, bucati: 1 }];
    const [gard, ...modele] = await imagini([
      { familie: d.familie, culoare, elemente: d.elemente, ...marime.gard },
      ...FAMILII.map((f) => ({ familie: f.id, culoare, elemente: unPanou, ...marime.model })),
    ]);
    return { gard: gard!, modele: Object.fromEntries(FAMILII.map((f, i) => [f.id, modele[i]!])) };
  } catch (e) {
    console.error(e);
    return undefined;
  }
}

export function Configurator() {
  const [familie, setFamilie] = useState<string>("mx25");
  const [grosime, setGrosime] = useState<Grosime>("0.5");
  const [culoare, setCuloare] = useState(CULOARE_IMPLICITA);
  const [randuri, setRanduri] = useState<Rand[]>(START);
  const [atinse, setAtinse] = useState<Record<string, boolean>>({});
  const [nume, setNume] = useState("");
  const [telefon, setTelefon] = useState("");
  const [localitate, setLocalitate] = useState("");
  const [dateAtinse, setDateAtinse] = useState(false);
  const [stare, setStare] = useState<"gata" | "lucreaza" | "eroare">("gata");
  const cheie = useRef(START.length + 1);
  const numar = useRef<string | null>(null);

  const fam = FAMILII.find((f) => f.id === familie)!;
  const bune = randuri.filter(eBun).map(citeste);
  const toateBune = bune.length === randuri.length && bune.length > 0;
  const nimic = randuri.every(gol);
  const mp = suprafata(bune);
  const panouri = nrPanouri(bune);
  const ascunse = Math.max(0, panouri - MAX_DESENATE);
  const numeCuloare = culoareDupaId(culoare).nume;
  const eroriDate = { nume: eroareNume(nume), telefon: eroareTelefon(telefon), localitate: eroareLocalitate(localitate) };
  const dateBune = !Object.values(eroriDate).some(Boolean);
  /** Fără nume, telefon și localitate nu generăm oferta: arăt ce lipsește și duc cursorul acolo. */
  const cereDate = () => {
    if (dateBune) return false;
    setDateAtinse(true);
    const id = eroriDate.nume ? "cfg-nume" : eroriDate.telefon ? "cfg-tel" : "cfg-loc";
    const c = document.getElementById(id);
    c?.scrollIntoView({ block: "center", behavior: "smooth" });
    c?.focus({ preventScroll: true });
    return true;
  };
  const [finisaj, setFinisaj] = useState<Finisaj>(culoareDupaId(CULOARE_IMPLICITA).finisaj);
  /** La schimbarea finisajului păstrez nuanța RAL, dacă există și în noul finisaj. */
  const alegeFinisaj = (f: Finisaj) => {
    setFinisaj(f);
    const acum = culoareDupaId(culoare);
    const aceeasi = CULORI.find((c) => c.finisaj === f && c.ral && c.ral === acum.ral);
    setCuloare((aceeasi ?? CULORI.find((c) => c.finisaj === f)!).id);
  };

  const pune = (i: number, v: Partial<Rand>) => setRanduri((rs) => rs.map((r, j) => (j === i ? { ...r, ...v } : r)));
  const muta = (i: number, d: -1 | 1) =>
    setRanduri((rs) => {
      const r = [...rs];
      [r[i], r[i + d]] = [r[i + d]!, r[i]!];
      return r;
    });
  const plin = randuri.length >= LIMITE.randuri;
  const adauga = () => {
    const k = cheie.current++;
    const inaltime = randuri.at(-1)?.inaltime ?? "";
    setRanduri((rs) => [...rs, { key: k, lungime: "", inaltime, bucati: "1" }]);
    // Înălțimea e preluată de la rândul de dinainte; cursorul merge direct la lungime.
    requestAnimationFrame(() => {
      const c = document.getElementById(`g-lungime-${k}`);
      c?.focus({ preventScroll: true });
      c?.closest("li")?.scrollIntoView({ block: "center", behavior: "smooth" });
    });
  };

  const date = () => {
    numar.current ??= numarOfertaSigur();
    return { numar: numar.current, data: new Date(), familie, grosime, culoare, elemente: bune, nume, telefon, localitate };
  };

  async function pdf() {
    if (!toateBune || stare === "lucreaza" || cereDate()) return;
    setStare("lucreaza");
    try {
      const d = date();
      // Prețurile vin de pe server abia acum, pentru cotele scrise; pe pagină nu apar.
      const [preturi, { genereazaOferta, descarca, MARIME_3D }] = await Promise.all([
        calculeazaPreturi({ data: d.elemente }),
        import("@/lib/oferta-pdf"),
      ]);
      const imagini = await imagini3D(d, MARIME_3D);
      descarca(await genereazaOferta({ ...d, preturi, imagini }), `Oferta-Metallic-${d.numar}.pdf`);
      setStare("gata");
    } catch (e) {
      console.error(e);
      setStare("eroare");
    }
  }

  async function whatsapp() {
    if (!toateBune || cereDate()) return;
    const { mesajWhatsApp } = await import("@/lib/oferta-pdf");
    window.open(`https://wa.me/${telefonWa}?text=${encodeURIComponent(mesajWhatsApp(date()))}`, "_blank", "noopener");
  }

  const rezumat = `${panouri} ${panouri === 1 ? "panou" : "panouri"}`;

  const Stare = () => (
    <>
      {!toateBune && (
        <p className={cn("mt-4 text-sm", nimic ? "text-muted-foreground" : "text-destructive")} role="status">
          {nimic ? "Scrie cotele gardului ca să generezi oferta." : "Completează corect toate panourile ca să generezi oferta."}
        </p>
      )}
      {toateBune && !dateBune && (
        <p className={cn("mt-4 text-sm", dateAtinse ? "text-destructive" : "text-muted-foreground")} role="status">
          Mai trebuie numele, telefonul și localitatea, la pasul 05.
        </p>
      )}
      {stare === "eroare" && (
        <p className="mt-4 text-sm text-destructive" role="alert">
          Oferta nu s-a putut genera. Mai încearcă o dată sau sună-ne la {SITE.phone}.
        </p>
      )}
      <p className="mt-4 text-xs text-muted-foreground">
        Prețul final se confirmă după verificarea cotelor cu un consultant.
      </p>
    </>
  );

  const Actiuni = ({ compact = false }: { compact?: boolean }) => (
    <div className={cn("flex flex-col gap-3", !compact && "sm:flex-row sm:[&>*]:flex-1")}>
      <MetalButton size="lg" className="w-full" disabled={!toateBune || stare === "lucreaza"} onClick={pdf} arrow={false}>
        {stare === "lucreaza" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <FileDown className="h-4 w-4" aria-hidden />}
        {stare === "lucreaza" ? "Se pregătește oferta" : "Generează oferta PDF"}
      </MetalButton>
      {!compact && (
        <button
          type="button"
          onClick={whatsapp}
          disabled={!toateBune}
          className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-foreground/30 px-7 text-base font-medium transition-colors hover:border-foreground/70 hover:bg-foreground/[0.06] disabled:opacity-45"
        >
          <MessageCircle className="h-4 w-4" aria-hidden /> Trimite pe WhatsApp
        </button>
      )}
    </div>
  );

  return (
    <div className="wrap pb-32 lg:pb-24">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Gardul în 3D și rezumatul, mereu la vedere pe desktop. */}
        <div className="min-w-0 lg:col-span-7">
          <div className="space-y-4 lg:sticky lg:top-24">
            <div className="relative overflow-hidden rounded-[var(--radius-2xl)] border border-border bg-[radial-gradient(ellipse_at_50%_35%,#f7f5f0,#e6e1d7_75%)]">
              <div className="flex items-start justify-between gap-4 p-5 sm:p-7">
                <div>
                  <p className="text-xs font-medium tracking-[0.16em] text-gold uppercase">Gardul tău</p>
                  <p className="mt-2 font-display text-3xl sm:text-4xl">
                    {fam.nume.replace(" casetat", "")}
                    {fam.tip === "casetat" && <span className="text-muted-foreground"> casetat</span>}
                  </p>
                </div>
                <div className="flex items-center gap-2 rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground">
                  <span className="h-3 w-3 rounded-full border border-black/15" style={{ background: fundalMostra(culoareDupaId(culoare)) }} />
                  {numeCuloare}
                </div>
              </div>
              <div className="relative h-[13rem] sm:h-[18rem] lg:h-[21rem]">
                {bune.length > 0 ? (
                  <Gard3D elemente={bune} culoare={culoare} familie={familie} eticheta={`Gardul tău: ${fam.nume}, ${rezumat}, ${formatNr(mp)} metri pătrați, ${numeCuloare}`} />
                ) : (
                  <p className="flex h-full items-center justify-center px-6 text-center text-muted-foreground">
                    Scrie cotele gardului la pasul 04 și gardul apare aici.
                  </p>
                )}
              </div>
              {ascunse > 0 && (
                <p className="px-7 pb-5 text-xs text-muted-foreground">
                  În imagine nu mai încap {ascunse} panouri. Sunt toate în ofertă.
                </p>
              )}
            </div>

            <div className="hidden rounded-[var(--radius-2xl)] border border-border bg-paper p-6 sm:p-8 lg:block">
              <dl className="grid grid-cols-3 gap-x-6" aria-live="polite">
                <div>
                  <dt className="text-xs text-muted-foreground">Suprafață</dt>
                  <dd className="mt-1 font-display text-2xl">{bune.length ? `${formatNr(mp)} m²` : "—"}</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">Panouri</dt>
                  <dd className="mt-1 font-display text-2xl">{panouri || "—"}</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">Tablă</dt>
                  <dd className="mt-1 font-display text-2xl">{GROSIMI.find((g) => g.id === grosime)!.nume}</dd>
                </div>
              </dl>
              <div className="mt-6 flex flex-col gap-6 border-t border-border pt-6">
                <p className="text-[0.9375rem] text-muted-foreground">
                  Oferta PDF îți arată gardul tău în toate cele 8 modele, cu fiecare în parte la 0,5 și la 0,6 mm, cu prețul lui.
                </p>
                <div className="hidden lg:block">
                  <Actiuni />
                </div>
              </div>
              <Stare />
            </div>
          </div>
        </div>

        {/* Pașii. */}
        <div className="min-w-0 space-y-12 lg:col-span-5">
          <Pas nr="01" titlu="Modelul" ajutor="Seria MX e gard tip jaluzea; MC e gard casetat. Modelele MX vin și în varianta DUO, finisată pe ambele fețe: în ofertă le primești pe amândouă.">
            <div className="grid gap-3" role="radiogroup" aria-label="Modelul">
              {FAMILII.map((f) => {
                const ales = f.id === familie;
                return (
                  <button
                    key={f.id}
                    type="button"
                    role="radio"
                    aria-checked={ales}
                    onClick={() => setFamilie(f.id)}
                    className={cn(
                      "group flex items-center gap-4 rounded-[var(--radius-xl)] border p-3 pr-5 text-left transition-[border-color,background-color,transform] duration-200 hover:-translate-y-px",
                      ales ? "border-foreground bg-paper shadow-[var(--shadow-soft)]" : "border-border hover:border-foreground/40",
                    )}
                  >
                    <span className="h-16 w-20 shrink-0 overflow-hidden rounded-[var(--radius-lg)] bg-secondary">
                      <img src={f.foto} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-display text-2xl leading-tight">{f.nume}</span>
                      <span className="mt-0.5 block text-sm text-muted-foreground">
                        {f.descriere}
                      </span>
                    </span>
                    <span
                      aria-hidden
                      className={cn(
                        "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border",
                        ales ? "border-foreground bg-foreground text-background" : "border-input",
                      )}
                    >
                      {ales && <Check className="h-3.5 w-3.5" />}
                    </span>
                  </button>
                );
              })}
            </div>

          </Pas>

          <Pas nr="02" titlu="Grosimea tablei">
            <div className="grid grid-cols-2 gap-3" role="radiogroup" aria-label="Grosimea tablei">
              {GROSIMI.map((g) => {
                const ales = g.id === grosime;
                return (
                  <button
                    key={g.id}
                    type="button"
                    role="radio"
                    aria-checked={ales}
                    onClick={() => setGrosime(g.id)}
                    className={cn(
                      "rounded-[var(--radius-xl)] border p-5 text-left transition-[border-color,background-color,transform] duration-200 hover:-translate-y-px",
                      ales ? "border-foreground bg-paper shadow-[var(--shadow-soft)]" : "border-border hover:border-foreground/40",
                    )}
                  >
                    <span className="block font-display text-3xl">{g.nume}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">{g.scurt}</span>
                  </button>
                );
              })}
            </div>
          </Pas>

          <Pas nr="03" titlu="Culoarea" ajutor="Alege finisajul, apoi nuanța. Pe ecran culorile sunt orientative.">
            <div
              className="flex gap-1 overflow-x-auto rounded-full border border-border bg-secondary p-1 [scrollbar-width:none]"
              role="radiogroup"
              aria-label="Finisajul"
            >
              {FINISAJE.map((f) => {
                const ales = f.id === finisaj;
                return (
                  <button
                    key={f.id}
                    type="button"
                    role="radio"
                    aria-checked={ales}
                    onClick={() => alegeFinisaj(f.id)}
                    className={cn(
                      "min-h-11 shrink-0 grow rounded-full px-3 text-sm whitespace-nowrap transition-colors sm:px-4",
                      ales ? "bg-background font-medium shadow-sm" : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {f.nume}
                    <span className="ml-1.5 hidden text-xs text-muted-foreground sm:inline">{CULORI.filter((c) => c.finisaj === f.id).length}</span>
                  </button>
                );
              })}
            </div>
            <div
              className="mt-6 grid grid-cols-5 gap-x-2 gap-y-5 sm:grid-cols-7 lg:grid-cols-5 xl:grid-cols-7"
              role="radiogroup"
              aria-label={`Culori, finisaj ${FINISAJE.find((f) => f.id === finisaj)!.nume.toLowerCase()}`}
            >
              {CULORI.filter((c) => c.finisaj === finisaj).map((c) => {
                const ales = c.id === culoare;
                return (
                  <button
                    key={c.id}
                    type="button"
                    role="radio"
                    aria-checked={ales}
                    aria-label={c.nume}
                    title={c.nume}
                    onClick={() => setCuloare(c.id)}
                    className="group flex min-w-0 flex-col items-center gap-2 text-center"
                  >
                    <span
                      className={cn(
                        "flex h-12 w-12 items-center justify-center rounded-full ring-offset-2 ring-offset-background transition-[box-shadow,transform] duration-200 group-hover:-translate-y-0.5",
                        ales ? "ring-2 ring-foreground" : "ring-1 ring-black/10",
                      )}
                      style={{ background: fundalMostra(c) }}
                    >
                      {ales && <Check className={cn("h-4 w-4", deschisa(c.hex) ? "text-black" : "text-white")} aria-hidden />}
                    </span>
                    <span className="w-full text-[0.6875rem] leading-tight text-muted-foreground">
                      {c.ral && <span className="block font-medium text-foreground">{c.ral}</span>}
                      {c.scurt}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="mt-5 text-sm text-muted-foreground">
              Ai ales: <span className="font-medium text-foreground">{numeCuloare}</span>
            </p>
          </Pas>

          <Pas
            nr="04"
            titlu="Dimensiunile"
            ajutor="Introdu cotele în centimetri. Panourile la fel le treci pe un singur rând; dacă ai mai multe dimensiuni, adaugă un panou nou."
          >
            <ol className="space-y-3">
              {randuri.map((r, i) => {
                const er = eroriRand(r);
                const bun = !Object.values(er).some(Boolean);
                const e = citeste(r);
                const mpR = bun ? formatNr(suprafata([e])) : null;
                const camp = (k: Camp, eticheta: string) => {
                  const id = `g-${k}-${r.key}`;
                  const mesaj = atinse[`${r.key}${k}`] ? er[k] : null;
                  return (
                    <div className="min-w-0">
                      <label htmlFor={id} className="block text-xs text-muted-foreground">
                        {eticheta}
                        <span className="sr-only">, rândul {i + 1}</span>
                      </label>
                      <input
                        id={id}
                        value={r[k]}
                        inputMode="numeric"
                        autoComplete="off"
                        enterKeyHint="next"
                        placeholder={k === "bucati" ? "ex. 4" : `ex. ${k === "inaltime" ? "180" : "250"}`}
                        onChange={(x) => pune(i, { [k]: x.target.value })}
                        onBlur={(x) => {
                          const v = x.target.value.trim() !== "";
                          setAtinse((a) => ({ ...a, [`${r.key}${k}`]: v }));
                        }}
                        aria-invalid={Boolean(mesaj) || undefined}
                        aria-describedby={mesaj ? `${id}-e` : undefined}
                        className={cn(
                          "mt-1 min-h-12 w-full rounded-[var(--radius-lg)] border bg-background px-3 text-base tabular-nums transition-colors focus:border-foreground focus:outline-none",
                          mesaj ? "border-destructive" : "border-input",
                        )}
                      />
                      {mesaj && <span id={`${id}-e`} className="mt-1 block text-xs text-destructive">{mesaj}</span>}
                    </div>
                  );
                };
                return (
                  <li key={r.key} className="rounded-[var(--radius-xl)] border border-border bg-paper p-4">
                    <div className="flex items-center gap-3">
                      <span aria-hidden className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-medium">
                        {i + 1}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="font-medium">Panou</span>
                        {mpR && <span className="ml-2 text-sm text-muted-foreground">{mpR} m²</span>}
                      </span>
                      <span className="flex shrink-0 gap-1">
                        <button type="button" onClick={() => muta(i, -1)} disabled={i === 0} aria-label={`Mută rândul ${i + 1} mai sus`} className="flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground hover:bg-secondary hover:text-foreground disabled:opacity-30">
                          <ArrowUp className="h-4 w-4" />
                        </button>
                        <button type="button" onClick={() => muta(i, 1)} disabled={i === randuri.length - 1} aria-label={`Mută rândul ${i + 1} mai jos`} className="flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground hover:bg-secondary hover:text-foreground disabled:opacity-30">
                          <ArrowDown className="h-4 w-4" />
                        </button>
                        <button type="button" onClick={() => setRanduri((rs) => rs.filter((_, j) => j !== i))} disabled={randuri.length === 1} aria-label={`Șterge rândul ${i + 1}`} className="flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground hover:bg-secondary hover:text-destructive disabled:opacity-30">
                          <X className="h-4 w-4" />
                        </button>
                      </span>
                    </div>
                    <div className="mt-3 grid grid-cols-[1fr_1fr_5.5rem] gap-3">
                      {camp("lungime", "Lungime, cm")}
                      {camp("inaltime", "Înălțime, cm")}
                      {camp("bucati", "Panouri, buc")}
                    </div>
                  </li>
                );
              })}
            </ol>
            {plin && (
              <p className="mt-3 text-sm text-muted-foreground">
                Ai ajuns la {LIMITE.randuri} rânduri. Panourile la fel pune-le pe un singur rând.
              </p>
            )}
            <button type="button" disabled={plin} onClick={adauga} className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-dashed border-foreground/40 text-[0.9375rem] font-medium transition-colors hover:border-foreground hover:bg-foreground/[0.03] disabled:opacity-40">
              <Plus className="h-4 w-4" aria-hidden /> Adaugă altă dimensiune de panou
            </button>
          </Pas>

          <Pas nr="05" titlu="Pentru cine e oferta" ajutor="Numele, telefonul și localitatea apar pe oferta PDF.">
            <div className="grid gap-4 sm:grid-cols-2">
              {(
                [
                  { id: "cfg-nume", k: "nume", eticheta: "Nume și prenume", v: nume, set: setNume, auto: "name", tip: "text", mod: "text" },
                  { id: "cfg-tel", k: "telefon", eticheta: "Telefon", v: telefon, set: setTelefon, auto: "tel", tip: "tel", mod: "tel" },
                  { id: "cfg-loc", k: "localitate", eticheta: "Localitate", v: localitate, set: setLocalitate, auto: "address-level2", tip: "text", mod: "text" },
                ] as const
              ).map((c) => {
                const mesaj = dateAtinse ? eroriDate[c.k] : null;
                return (
                  <div key={c.id} className={c.k === "localitate" ? "sm:col-span-2" : undefined}>
                    <label htmlFor={c.id} className="block text-xs text-muted-foreground">{c.eticheta}</label>
                    <input
                      id={c.id}
                      type={c.tip}
                      inputMode={c.mod}
                      value={c.v}
                      onChange={(e) => c.set(e.target.value)}
                      maxLength={80}
                      required
                      autoComplete={c.auto}
                      aria-invalid={Boolean(mesaj) || undefined}
                      aria-describedby={mesaj ? `${c.id}-e` : undefined}
                      className={cn(
                        "mt-1 min-h-12 w-full rounded-[var(--radius-lg)] border bg-background px-3 text-base focus:border-foreground focus:outline-none",
                        mesaj ? "border-destructive" : "border-input",
                      )}
                    />
                    {mesaj && <span id={`${c.id}-e`} className="mt-1 block text-xs text-destructive">{mesaj}</span>}
                  </div>
                );
              })}
            </div>
          </Pas>

          <div className="space-y-5 border-t border-border pt-8 lg:hidden">
            <p className="text-[0.9375rem] text-muted-foreground">
              Oferta PDF îți arată gardul tău în toate cele 8 modele, cu fiecare în parte la 0,5 și la 0,6 mm, cu prețul lui.
            </p>
            <Actiuni />
            <Stare />
          </div>
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <Phone className="h-4 w-4 text-gold" aria-hidden /> Preferi să vorbești cu cineva?{" "}
            <a href={SITE.phoneHref} className="font-medium text-foreground underline-offset-4 hover:underline">{SITE.phone}</a>
          </p>
        </div>
      </div>

      {/* Pe telefon, oferta stă mereu la îndemână. */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur lg:hidden">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-xs text-muted-foreground">{fam.nume}</p>
            <p className="font-display text-2xl leading-tight">{bune.length ? `${formatNr(mp)} m²` : "Fără cote"}</p>
          </div>
          <MetalButton disabled={!toateBune || stare === "lucreaza"} onClick={pdf} arrow={false} className="shrink-0">
            {stare === "lucreaza" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <FileDown className="h-4 w-4" aria-hidden />}
            Oferta PDF
          </MetalButton>
        </div>
      </div>
    </div>
  );
}

function numarOfertaSigur() {
  const d = new Date();
  const z = (n: number) => String(n).padStart(2, "0");
  const lit = "ABCDEFGHJKLMNPRSTUVXYZ23456789";
  const v = new Uint32Array(4);
  crypto.getRandomValues(v);
  return `MG-${String(d.getFullYear()).slice(2)}${z(d.getMonth() + 1)}${z(d.getDate())}-${[...v].map((n) => lit[n % lit.length]).join("")}`;
}

/** Mostra arată și finisajul: lucios cu reflexie, briliant cu sclipire, Neo cu textură fină, lemn cu fibră. */
function fundalMostra(c: Culoare) {
  if (c.lemn)
    return `repeating-linear-gradient(170deg, ${c.hex} 0 6px, color-mix(in srgb, ${c.hex} 78%, black) 6px 9px, color-mix(in srgb, ${c.hex} 88%, white) 9px 14px)`;
  if (c.finisaj === "lucios") return `linear-gradient(145deg, rgb(255 255 255 / 0.42), transparent 48%), ${c.hex}`;
  if (c.finisaj === "briliant")
    return `radial-gradient(circle at 30% 26%, rgb(255 255 255 / 0.55), transparent 32%), radial-gradient(circle at 70% 75%, rgb(255 255 255 / 0.14), transparent 40%), ${c.hex}`;
  if (c.finisaj === "neo")
    return `repeating-radial-gradient(circle at 0 0, rgb(255 255 255 / 0.07) 0 1px, transparent 1px 3px), ${c.hex}`;
  return c.hex;
}

function deschisa(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  return (0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255 > 0.6;
}
