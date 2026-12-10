import { useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowDown, ArrowUp, Check, FileDown, Loader2, MessageCircle, Phone, Plus, X } from "lucide-react";
import { MetalButton } from "@/components/ui/metal-button";
import { DesenGard, MAX_DESENATE } from "@/components/configurator/DesenGard";
import {
  CULORI,
  FAMILII,
  GROSIMI,
  LIMITE,
  PORTI,
  PRETURI,
  citesteNumar,
  ePoarta,
  eroareBucati,
  eroareDimensiune,
  eroareLatimePoarta,
  formatNr,
  idModel,
  infoPoarta,
  lei,
  numeModel,
  pretBani,
  suprafete,
  type Element,
  type Grosime,
  type TipPoarta,
} from "@/lib/gard";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

type Rand = { key: number; tip: "panou" | TipPoarta; inaltime: string; latime: string; bucati: string };
type Camp = "inaltime" | "latime" | "bucati";

const citeste = (r: Rand): Element =>
  r.tip === "panou"
    ? { tip: "panou", inaltime: citesteNumar(r.inaltime), latime: citesteNumar(r.latime), bucati: citesteNumar(r.bucati) }
    : { tip: r.tip, inaltime: citesteNumar(r.inaltime), latime: citesteNumar(r.latime) };

const eroriRand = (r: Rand): Record<Camp, string | null> => {
  const e = citeste(r);
  return {
    inaltime: eroareDimensiune("inaltime", e.inaltime),
    latime: r.tip === "panou" ? eroareDimensiune("latime", e.latime) : eroareLatimePoarta(r.tip, e.latime),
    bucati: e.tip === "panou" ? eroareBucati(e.bucati) : null,
  };
};
const eBun = (r: Rand) => !Object.values(eroriRand(r)).some(Boolean);

const NUME_RAND = { panou: "Panou", pietonala: "Poartă pietonală", batanta: "Poartă batantă", culisanta: "Poartă culisantă" } as const;

// Un exemplu obișnuit, ca schița să apară de la început; omul îl schimbă cu dimensiunile lui.
const START: Rand[] = [
  { key: 1, tip: "panou", inaltime: "1,80", latime: "2,50", bucati: "4" },
  { key: 2, tip: "pietonala", inaltime: "1,80", latime: "1,00", bucati: "1" },
  { key: 3, tip: "batanta", inaltime: "1,80", latime: "3,50", bucati: "1" },
];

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

export function Configurator() {
  const [familie, setFamilie] = useState<string>("mx25");
  const [duo, setDuo] = useState(false);
  const [grosime, setGrosime] = useState<Grosime>("0.45");
  const [culoare, setCuloare] = useState("ral-7016");
  const [randuri, setRanduri] = useState<Rand[]>(START);
  const [atinse, setAtinse] = useState<Record<string, boolean>>({});
  const [nume, setNume] = useState("");
  const [localitate, setLocalitate] = useState("");
  const [stare, setStare] = useState<"gata" | "lucreaza" | "eroare">("gata");
  const cheie = useRef(START.length + 1);
  const numar = useRef<string | null>(null);

  const fam = FAMILII.find((f) => f.id === familie)!;
  const cuDuo = duo && fam.areDuo;
  const model = idModel(familie, cuDuo);
  const pretMp = PRETURI[model]![grosime];
  const bune = randuri.filter(eBun).map(citeste);
  const toateBune = bune.length === randuri.length && bune.length > 0;
  const s = suprafete(bune);
  const total = pretBani(s.total, pretMp);
  const panouri = bune.reduce((n, e) => n + (ePoarta(e) ? 0 : e.bucati), 0);
  const porti = bune.filter(ePoarta).length;
  const ascunse = Math.max(0, panouri + porti - MAX_DESENATE);
  const numeCuloare = CULORI.find((c) => c.id === culoare)!.nume;

  const pune = (i: number, v: Partial<Rand>) => setRanduri((rs) => rs.map((r, j) => (j === i ? { ...r, ...v } : r)));
  const muta = (i: number, d: -1 | 1) =>
    setRanduri((rs) => {
      const r = [...rs];
      [r[i], r[i + d]] = [r[i + d]!, r[i]!];
      return r;
    });
  const plin = randuri.length >= LIMITE.randuri;
  const adauga = (tip: Rand["tip"]) => {
    const k = cheie.current++;
    const inaltime = randuri.at(-1)?.inaltime ?? "";
    setRanduri((rs) => [...rs, { key: k, tip, inaltime, latime: "", bucati: "1" }]);
    // Înălțimea e preluată de la rândul de dinainte; cursorul merge direct la lățime.
    requestAnimationFrame(() => {
      const c = document.getElementById(`g-${inaltime ? "latime" : "inaltime"}-${k}`);
      c?.focus({ preventScroll: true });
      c?.closest("li")?.scrollIntoView({ block: "center", behavior: "smooth" });
    });
  };

  const date = () => {
    numar.current ??= numarOfertaSigur();
    return { numar: numar.current, data: new Date(), familie, duo: cuDuo, grosime, culoare, elemente: bune, nume, localitate };
  };

  async function pdf() {
    if (!toateBune || stare === "lucreaza") return;
    setStare("lucreaza");
    try {
      const { genereazaOferta, descarca } = await import("@/lib/oferta-pdf");
      const d = date();
      descarca(await genereazaOferta(d), `Oferta-Metallic-${d.numar}.pdf`);
      setStare("gata");
    } catch (e) {
      console.error(e);
      setStare("eroare");
    }
  }

  async function whatsapp() {
    if (!toateBune) return;
    const { mesajWhatsApp } = await import("@/lib/oferta-pdf");
    window.open(`https://wa.me/${telefonWa}?text=${encodeURIComponent(mesajWhatsApp(date()))}`, "_blank", "noopener");
  }

  const rezumat = [
    `${panouri} ${panouri === 1 ? "panou" : "panouri"}`,
    porti > 0 && `${porti} ${porti === 1 ? "poartă" : "porți"}`,
  ].filter(Boolean).join(" și ");

  const Actiuni = ({ compact = false }: { compact?: boolean }) => (
    <div className={cn("flex flex-col gap-3", !compact && "sm:flex-row sm:[&>*]:flex-1")}>
      <MetalButton size="lg" className="w-full" disabled={!toateBune || stare === "lucreaza"} onClick={pdf} arrow={false}>
        {stare === "lucreaza" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <FileDown className="h-4 w-4" aria-hidden />}
        {stare === "lucreaza" ? "Se pregătește oferta" : "Descarcă oferta PDF"}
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
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Schița și prețul, mereu la vedere pe desktop. */}
        <div className="lg:col-span-7">
          <div className="space-y-4 lg:sticky lg:top-24">
            <div className="band-dark relative overflow-hidden rounded-[var(--radius-2xl)]">
              <div className="flex items-start justify-between gap-4 p-5 sm:p-7">
                <div>
                  <p className="text-xs font-medium tracking-[0.16em] text-gold uppercase">Gardul tău</p>
                  <p className="mt-2 font-display text-3xl sm:text-4xl">
                    {fam.nume.replace(" casetat", "")}
                    {cuDuo && <em className="text-gold"> DUO</em>}
                    {fam.tip === "casetat" && <span className="text-muted-foreground"> casetat</span>}
                  </p>
                </div>
                <div className="flex items-center gap-2 rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground">
                  <span className="h-3 w-3 rounded-full border border-white/20" style={{ background: CULORI.find((c) => c.id === culoare)!.hex }} />
                  {numeCuloare}
                </div>
              </div>
              <div className="relative h-[8.5rem] px-4 pb-5 sm:h-[17rem] sm:px-8 lg:h-[19rem]">
                <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-[radial-gradient(ellipse_at_50%_100%,rgb(214_180_90/0.12),transparent_70%)]" />
                {bune.length > 0 ? (
                  <DesenGard elemente={bune} culoare={culoare} familie={familie} eticheta={`Schița gardului: ${rezumat}, ${formatNr(s.total)} metri pătrați, ${numeCuloare}`} />
                ) : (
                  <p className="flex h-full items-center justify-center text-center text-muted-foreground">
                    Scrie înălțimea și lățimea primului panou și gardul apare aici.
                  </p>
                )}
              </div>
              {ascunse > 0 && (
                <p className="px-7 pb-5 text-xs text-muted-foreground">
                  În schiță nu mai încap {ascunse} bucăți. Sunt toate în ofertă.
                </p>
              )}
            </div>

            <div className="hidden rounded-[var(--radius-2xl)] border border-border bg-paper p-6 sm:p-8 lg:block">
              <dl className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4" aria-live="polite">
                <div>
                  <dt className="text-xs text-muted-foreground">Suprafață</dt>
                  <dd className="mt-1 font-display text-2xl">{formatNr(s.total)} m²</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">Preț pe m²</dt>
                  <dd className="mt-1 font-display text-2xl">{lei(pretMp * 100)}</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">Panouri</dt>
                  <dd className="mt-1 font-display text-2xl">{panouri}</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">Porți</dt>
                  <dd className="mt-1 font-display text-2xl">{porti}</dd>
                </div>
              </dl>
              <div className="mt-6 flex flex-col gap-6 border-t border-border pt-6">
                <div>
                  <p className="text-sm text-muted-foreground">
                    Total estimativ, {numeModel(familie, cuDuo)}, tablă de {GROSIMI.find((g) => g.id === grosime)!.nume}
                  </p>
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.p
                      key={total}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                      className="mt-1 font-display text-5xl sm:text-6xl"
                    >
                      {toateBune ? lei(total) : "—"}
                    </motion.p>
                  </AnimatePresence>
                </div>
                <div className="hidden lg:block">
                  <Actiuni />
                </div>
              </div>
              {!toateBune && (
                <p className="mt-4 text-sm text-destructive" role="status">
                  Completează corect toate rândurile gardului ca să vezi prețul și să descarci oferta.
                </p>
              )}
              {stare === "eroare" && (
                <p className="mt-4 text-sm text-destructive" role="alert">
                  Oferta nu s-a putut genera. Mai încearcă o dată sau sună-ne la {SITE.phone}.
                </p>
              )}
              <p className="mt-4 text-xs text-muted-foreground">
                Prețuri de listă. Prețul final se confirmă după verificarea dimensiunilor cu un consultant.
              </p>
            </div>
          </div>
        </div>

        {/* Pașii. */}
        <div className="space-y-12 lg:col-span-5">
          <Pas nr="01" titlu="Modelul" ajutor="Seria MX e gard tip jaluzea; MC e gard casetat.">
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
                        {f.descriere}, de la {PRETURI[f.id]!["0.45"]} lei/m²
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

            <div className="mt-6">
              <p className="text-sm font-medium">Varianta</p>
              <div className="mt-3 grid grid-cols-2 gap-1 rounded-full border border-border bg-secondary p-1" role="radiogroup" aria-label="Varianta">
                {[
                  { v: false, t: "O față finisată" },
                  { v: true, t: "DUO, ambele fețe" },
                ].map((o) => {
                  const ales = cuDuo === o.v;
                  const blocat = o.v && !fam.areDuo;
                  return (
                    <button
                      key={String(o.v)}
                      type="button"
                      role="radio"
                      aria-checked={ales}
                      disabled={blocat}
                      onClick={() => setDuo(o.v)}
                      className={cn(
                        "min-h-12 rounded-full px-4 text-[0.9375rem] transition-colors disabled:cursor-not-allowed disabled:opacity-40",
                        ales ? "bg-background font-medium shadow-sm" : "text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {o.t}
                    </button>
                  );
                })}
              </div>
              <p className="mt-2 text-sm text-muted-foreground">
                {fam.areDuo
                  ? "DUO arată la fel din curte și din stradă."
                  : "Modelele casetate au o singură variantă."}
              </p>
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
                    <span className="mt-4 block text-[0.9375rem] font-medium">{PRETURI[model]![g.id]} lei/m²</span>
                  </button>
                );
              })}
            </div>
          </Pas>

          <Pas nr="03" titlu="Culoarea" ajutor="Pe ecran culorile sunt orientative. Alte nuanțe RAL, la cerere.">
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-6 lg:grid-cols-3 xl:grid-cols-6" role="radiogroup" aria-label="Culoarea">
              {CULORI.map((c) => {
                const ales = c.id === culoare;
                return (
                  <button
                    key={c.id}
                    type="button"
                    role="radio"
                    aria-checked={ales}
                    aria-label={c.nume}
                    onClick={() => setCuloare(c.id)}
                    className="group flex flex-col items-center gap-2 text-center"
                  >
                    <span
                      className={cn(
                        "flex h-14 w-14 items-center justify-center rounded-full ring-offset-2 ring-offset-background transition-[box-shadow,transform] duration-200 group-hover:-translate-y-0.5",
                        ales ? "ring-2 ring-foreground" : "ring-1 ring-border",
                      )}
                      style={{
                        background: c.lemn
                          ? "repeating-linear-gradient(170deg,#a5642f 0 6px,#8c4f22 6px 9px,#b3733b 9px 14px)"
                          : c.hex,
                      }}
                    >
                      {ales && <Check className="h-4 w-4 text-white" aria-hidden />}
                    </span>
                    <span className="text-xs leading-tight whitespace-pre-line text-muted-foreground">{c.nume.replace(/^RAL (\d+) /, "RAL $1\n")}</span>
                  </button>
                );
              })}
            </div>
          </Pas>

          <Pas
            nr="04"
            titlu="Dimensiunile"
            ajutor="Scrie gardul de la stânga la dreapta, în metri. Panourile la fel le treci pe un singur rând, la „Bucăți”."
          >
            <ol className="space-y-3">
              {randuri.map((r, i) => {
                const er = eroriRand(r);
                const bun = !Object.values(er).some(Boolean);
                const e = citeste(r);
                const mpR = bun ? formatNr(e.inaltime * e.latime * (e.tip === "panou" ? e.bucati : 1)) : null;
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
                        inputMode={k === "bucati" ? "numeric" : "decimal"}
                        autoComplete="off"
                        enterKeyHint="next"
                        placeholder={k === "bucati" ? "1" : `ex. ${k === "inaltime" ? "1,80" : r.tip === "panou" ? "2,50" : formatNr(infoPoarta(r.tip)!.min)}`}
                        onChange={(x) => pune(i, { [k]: x.target.value })}
                        onBlur={(x) => {
                          const v = x.target.value.trim() !== "";
                          setAtinse((a) => ({ ...a, [`${r.key}${k}`]: v }));
                        }}
                        onFocus={k === "bucati" ? (x) => x.target.select() : undefined}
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
                        <span className={cn("font-medium", r.tip !== "panou" && "text-gold")}>{NUME_RAND[r.tip]}</span>
                        {mpR && <span className="ml-2 text-sm text-muted-foreground">{mpR} m²</span>}
                      </span>
                      <span className="flex shrink-0 gap-1">
                        <button type="button" onClick={() => muta(i, -1)} disabled={i === 0} aria-label={`Mută rândul ${i + 1} mai sus`} className="flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground hover:bg-secondary hover:text-foreground disabled:opacity-30">
                          <ArrowUp className="h-4 w-4" />
                        </button>
                        <button type="button" onClick={() => muta(i, 1)} disabled={i === randuri.length - 1} aria-label={`Mută rândul ${i + 1} mai jos`} className="flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground hover:bg-secondary hover:text-foreground disabled:opacity-30">
                          <ArrowDown className="h-4 w-4" />
                        </button>
                        <button type="button" onClick={() => setRanduri((rs) => rs.filter((_, j) => j !== i))} disabled={randuri.length === 1} aria-label={`Șterge rândul ${i + 1}, ${NUME_RAND[r.tip].toLowerCase()}`} className="flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground hover:bg-secondary hover:text-destructive disabled:opacity-30">
                          <X className="h-4 w-4" />
                        </button>
                      </span>
                    </div>
                    <div className={cn("mt-3 grid gap-3", r.tip === "panou" ? "grid-cols-[1fr_1fr_5rem]" : "grid-cols-2")}>
                      {camp("inaltime", "Înălțime, m")}
                      {camp("latime", "Lățime, m")}
                      {r.tip === "panou" && camp("bucati", "Bucăți")}
                    </div>
                    {r.tip !== "panou" && (
                      <p className="mt-2 text-xs text-muted-foreground">
                        Lățime între {formatNr(infoPoarta(r.tip)!.min)} și {formatNr(infoPoarta(r.tip)!.max)} m. Calculul include umplutura porții.
                      </p>
                    )}
                  </li>
                );
              })}
            </ol>
            {plin && (
              <p className="mt-3 text-sm text-muted-foreground">
                Ai ajuns la {LIMITE.randuri} rânduri. Panourile la fel pune-le pe un singur rând, la „Bucăți”.
              </p>
            )}
            <div className="mt-4 grid grid-cols-2 gap-2" role="group" aria-label="Adaugă în gard">
              <button type="button" disabled={plin} onClick={() => adauga("panou")} className="col-span-2 inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-dashed border-foreground/40 text-[0.9375rem] font-medium transition-colors hover:border-foreground hover:bg-foreground/[0.03] disabled:opacity-40">
                <Plus className="h-4 w-4" aria-hidden /> Adaugă panou
              </button>
              {PORTI.map((p) => (
                <button key={p.id} type="button" disabled={plin} onClick={() => adauga(p.id)} className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-full border border-border px-3 text-sm transition-colors hover:border-foreground/50 disabled:opacity-40 last:col-span-2 sm:last:col-span-1 sm:[&:nth-child(2)]:col-span-1">
                  <Plus className="h-3.5 w-3.5" aria-hidden /> {p.nume}
                </button>
              ))}
            </div>
          </Pas>

          <Pas nr="05" titlu="Pentru cine e oferta" ajutor="Opțional. Numele și localitatea apar pe PDF.">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="cfg-nume" className="block text-xs text-muted-foreground">Nume</label>
                <input id="cfg-nume" value={nume} onChange={(e) => setNume(e.target.value)} maxLength={80} autoComplete="name" className="mt-1 min-h-12 w-full rounded-[var(--radius-lg)] border border-input bg-background px-3 text-base focus:border-foreground focus:outline-none" />
              </div>
              <div>
                <label htmlFor="cfg-loc" className="block text-xs text-muted-foreground">Localitate</label>
                <input id="cfg-loc" value={localitate} onChange={(e) => setLocalitate(e.target.value)} maxLength={80} autoComplete="address-level2" className="mt-1 min-h-12 w-full rounded-[var(--radius-lg)] border border-input bg-background px-3 text-base focus:border-foreground focus:outline-none" />
              </div>
            </div>
          </Pas>

          <div className="space-y-5 border-t border-border pt-8 lg:hidden">
            <div>
              <p className="text-sm text-muted-foreground">
                Total estimativ, {numeModel(familie, cuDuo)}, {formatNr(s.total)} m² × {lei(pretMp * 100)}
              </p>
              <p className="mt-1 font-display text-5xl">{toateBune ? lei(total) : "—"}</p>
            </div>
            {!toateBune && (
              <p className="text-sm text-destructive" role="status">
                Completează corect toate rândurile gardului ca să vezi prețul și să descarci oferta.
              </p>
            )}
            {stare === "eroare" && (
              <p className="text-sm text-destructive" role="alert">
                Oferta nu s-a putut genera. Mai încearcă o dată sau sună-ne la {SITE.phone}.
              </p>
            )}
            <Actiuni />
            <p className="text-xs text-muted-foreground">
              Prețuri de listă. Prețul final se confirmă după verificarea dimensiunilor cu un consultant.
            </p>
          </div>
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <Phone className="h-4 w-4 text-gold" aria-hidden /> Preferi să vorbești cu cineva?{" "}
            <a href={SITE.phoneHref} className="font-medium text-foreground underline-offset-4 hover:underline">{SITE.phone}</a>
          </p>
        </div>
      </div>

      {/* Pe telefon, totalul și oferta stau mereu la îndemână. */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur lg:hidden">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-xs text-muted-foreground">
              {numeModel(familie, cuDuo)} · {formatNr(s.total)} m²
            </p>
            <p className="font-display text-2xl leading-tight">{toateBune ? lei(total) : "—"}</p>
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
