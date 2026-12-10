import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ArrowLeft, Info } from "lucide-react";
import { MetalButton } from "@/components/ui/metal-button";
import { useLead, type ProjectType } from "@/components/lead/LeadContext";

const JUDETE = [
  "Alba","Arad","Argeș","Bacău","Bihor","Bistrița-Năsăud","Botoșani","Brăila","Brașov","București",
  "Buzău","Călărași","Caraș-Severin","Cluj","Constanța","Covasna","Dâmbovița","Dolj","Galați","Giurgiu",
  "Gorj","Harghita","Hunedoara","Ialomița","Iași","Ilfov","Maramureș","Mehedinți","Mureș","Neamț","Olt",
  "Prahova","Sălaj","Satu Mare","Sibiu","Suceava","Teleorman","Timiș","Tulcea","Vâlcea","Vaslui","Vrancea",
];

type Answers = {
  tip: ProjectType;
  judet: string;
  metri: string;
  structura: string;
  ape: string;
  sarpanta: string;
  urgenta: string;
  nume: string;
  telefon: string;
  email: string;
};

const EMPTY: Answers = {
  tip: null, judet: "", metri: "", structura: "", ape: "", sarpanta: "",
  urgenta: "", nume: "", telefon: "", email: "",
};

function Option({
  label,
  selected,
  onClick,
}: {
  label: string;
  selected?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex min-h-14 w-full items-center justify-between gap-4 rounded-[var(--radius-xl)] border px-5 py-4 text-left text-base transition-[border-color,background-color,transform] duration-200 active:scale-[0.99] ${
        selected
          ? "border-foreground bg-foreground text-background"
          : "border-input bg-paper hover:-translate-y-px hover:border-foreground/50"
      }`}
    >
      {label}
    </button>
  );
}

export function LeadForm() {
  const { open, closeForm, initialType } = useLead();
  const [a, setA] = useState<Answers>(EMPTY);
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (open) {
      setA({ ...EMPTY, tip: initialType });
      setStep(initialType ? 1 : 0);
      setDone(false);
      setDir(1);
    }
  }, [open, initialType]);

  const isGard = a.tip === "gard" || a.tip === "ambele";
  const isRoof = a.tip === "acoperis" || a.tip === "ambele";

  const steps = useMemo(() => {
    const s: string[] = ["tip", "judet"];
    if (isGard) s.push("metri", "structura");
    if (isRoof) s.push("ape", "sarpanta");
    s.push("urgenta", "contact");
    return s;
  }, [isGard, isRoof]);

  const current = steps[Math.min(step, steps.length - 1)]!;
  const progress = done ? 100 : (step / steps.length) * 100;

  const go = (n: number) => {
    setDir(n);
    setStep((s) => Math.max(0, s + n));
  };
  const set = (patch: Partial<Answers>, advance = true) => {
    setA((prev) => ({ ...prev, ...patch }));
    if (advance) setTimeout(() => go(1), 180);
  };

  const submit = () => {
    // TODO: conectare la CRM / webhook / WhatsApp
    console.log("lead", a);
    setDone(true);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-end justify-center bg-[#121416]/60 p-0 backdrop-blur-sm sm:items-center sm:p-6"
        >
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
            role="dialog"
            aria-modal="true"
            aria-label="Consultanță gratuită"
            className="relative flex h-[92svh] w-full max-w-2xl flex-col overflow-hidden rounded-t-[1.75rem] bg-background shadow-[0_30px_80px_-30px_rgb(0_0_0/0.6)] sm:h-auto sm:min-h-[560px] sm:rounded-[1.75rem]"
          >
            <div className="h-1 w-full bg-secondary">
              <motion.div
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.4 }}
                className="h-full bg-gold"
              />
            </div>

            <div className="flex items-center justify-between border-b border-border px-4 py-2 sm:px-6">
              <button
                onClick={() => go(-1)}
                disabled={step === 0 || done}
                className="flex min-h-11 items-center gap-2 px-2 text-sm text-muted-foreground transition-colors hover:text-foreground disabled:opacity-30"
              >
                <ArrowLeft className="h-4 w-4" /> Înapoi
              </button>
              <span className="text-xs font-medium tracking-[0.16em] text-gold uppercase">
                Consultanță gratuită
              </span>
              <button aria-label="Închide" onClick={closeForm} className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-secondary">
                <X className="h-5 w-5 text-muted-foreground hover:text-foreground" />
              </button>
            </div>

            <div className="relative flex-1 overflow-y-auto p-6 sm:p-10">
              <AnimatePresence mode="wait" custom={dir}>
                <motion.div
                  key={done ? "done" : current}
                  custom={dir}
                  initial={{ opacity: 0, x: dir * 60 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: dir * -60 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-5"
                >
                  {done ? (
                    <div className="flex flex-col items-center py-8 text-center">
                      <svg viewBox="0 0 52 52" className="h-20 w-20">
                        <motion.circle
                          cx="26" cy="26" r="24" fill="none" stroke="#8a6a12" strokeWidth="2"
                          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                          transition={{ duration: 0.6 }}
                        />
                        <motion.path
                          d="M14 27l8 8 16-16" fill="none" stroke="#8a6a12" strokeWidth="3"
                          strokeLinecap="round" strokeLinejoin="round"
                          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                          transition={{ duration: 0.5, delay: 0.5 }}
                        />
                      </svg>
                      <h3 className="mt-6 text-4xl">
                        Perfect, {a.nume || "mulțumim"}!
                      </h3>
                      <p className="mt-3 max-w-md text-muted-foreground">
                        Cineva din echipa Metallic Group te sună în cel mult 24 de ore pentru
                        consultanța gratuită.
                      </p>
                      <div className="mt-8">
                        <MetalButton onClick={closeForm}>Închide</MetalButton>
                      </div>
                    </div>
                  ) : current === "tip" ? (
                    <>
                      <h3 className="text-3xl sm:text-4xl">Ce te interesează?</h3>
                      <div className="grid gap-3">
                        {(
                          [
                            ["gard", "Gard metalic"],
                            ["acoperis", "Acoperiș metalic"],
                            ["ambele", "Ambele"],
                          ] as const
                        ).map(([v, l]) => (
                          <Option key={v} label={l} selected={a.tip === v} onClick={() => set({ tip: v })} />
                        ))}
                      </div>
                    </>
                  ) : current === "judet" ? (
                    <>
                      <h3 className="text-3xl sm:text-4xl">Din ce zonă ești?</h3>
                      <select
                        value={a.judet}
                        onChange={(e) => setA({ ...a, judet: e.target.value })}
                        aria-label="Județul"
                        className="min-h-14 w-full rounded-[var(--radius-xl)] border border-input bg-paper px-4 text-base"
                      >
                        <option value="">Alege județul</option>
                        {JUDETE.map((j) => (
                          <option key={j} value={j}>{j}</option>
                        ))}
                      </select>
                      <MetalButton disabled={!a.judet} onClick={() => go(1)}>Continuă</MetalButton>
                    </>
                  ) : current === "metri" ? (
                    <>
                      <h3 className="text-3xl sm:text-4xl">
                        Câți metri liniari are gardul?
                      </h3>
                      <div className="grid gap-3 sm:grid-cols-2">
                        {["0–50 m", "50–100 m", "100–200 m", "peste 200 m"].map((m) => (
                          <Option key={m} label={m} selected={a.metri === m} onClick={() => set({ metri: m })} />
                        ))}
                      </div>
                    </>
                  ) : current === "structura" ? (
                    <>
                      <h3 className="text-3xl sm:text-4xl">
                        Ai deja montați stâlpii sau structura gardului?
                      </h3>
                      <div className="grid gap-3">
                        {["Da", "Nu", "Parțial"].map((v) => (
                          <Option
                            key={v}
                            label={v}
                            selected={a.structura === v}
                            onClick={() => set({ structura: v }, false)}
                          />
                        ))}
                      </div>
                      {a.structura && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="flex gap-3 rounded-[var(--radius-xl)] border border-gold/40 bg-gold/10 p-4 text-[0.9375rem]"
                        >
                          <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                          <p>
                            De știut: noi producem și livrăm gardul, iar montajul îl fac
                            colaboratorii noștri certificați.
                          </p>
                        </motion.div>
                      )}
                      {a.structura && <MetalButton onClick={() => go(1)}>Continuă</MetalButton>}
                    </>
                  ) : current === "ape" ? (
                    <>
                      <h3 className="text-3xl sm:text-4xl">
                        În câte ape este acoperișul?
                      </h3>
                      <div className="grid gap-3 sm:grid-cols-2">
                        {["1 apă", "2 ape", "4 ape", "Altă configurație"].map((v) => (
                          <Option key={v} label={v} selected={a.ape === v} onClick={() => set({ ape: v })} />
                        ))}
                      </div>
                    </>
                  ) : current === "sarpanta" ? (
                    <>
                      <h3 className="text-3xl sm:text-4xl">
                        Ai deja făcută șarpanta (structura de lemn)?
                      </h3>
                      <div className="grid gap-3">
                        {["Da", "Nu", "Nu știu"].map((v) => (
                          <Option key={v} label={v} selected={a.sarpanta === v} onClick={() => set({ sarpanta: v })} />
                        ))}
                      </div>
                    </>
                  ) : current === "urgenta" ? (
                    <>
                      <h3 className="text-3xl sm:text-4xl">
                        Cât de repede vrei să pornească proiectul?
                      </h3>
                      <div className="grid gap-3">
                        {["În curând (sub 1 lună)", "În 1–3 luni", "Doar mă informez"].map((v) => (
                          <Option key={v} label={v} selected={a.urgenta === v} onClick={() => set({ urgenta: v })} />
                        ))}
                      </div>
                    </>
                  ) : (
                    <>
                      <h3 className="text-3xl sm:text-4xl">Date de contact</h3>
                      <div className="grid gap-4">
                        <input
                          value={a.nume}
                          maxLength={100}
                          onChange={(e) => setA({ ...a, nume: e.target.value })}
                          placeholder="Nume și prenume"
                          aria-label="Nume și prenume"
                          className="min-h-14 rounded-[var(--radius-xl)] border border-input bg-paper px-4 text-base placeholder:text-muted-foreground"
                        />
                        <input
                          value={a.telefon}
                          maxLength={20}
                          inputMode="tel"
                          onChange={(e) => setA({ ...a, telefon: e.target.value })}
                          placeholder="Telefon"
                          aria-label="Telefon"
                          className="min-h-14 rounded-[var(--radius-xl)] border border-input bg-paper px-4 text-base placeholder:text-muted-foreground"
                        />
                        <input
                          value={a.email}
                          maxLength={255}
                          onChange={(e) => setA({ ...a, email: e.target.value })}
                          placeholder="Email (opțional)"
                          aria-label="Email (opțional)"
                          className="min-h-14 rounded-[var(--radius-xl)] border border-input bg-paper px-4 text-base placeholder:text-muted-foreground"
                        />
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Prin trimitere ești de acord cu prelucrarea datelor personale conform
                        Politicii de Confidențialitate și Regulamentului GDPR.
                      </p>
                      <MetalButton
                        disabled={a.nume.trim().length < 2 || a.telefon.trim().length < 9}
                        onClick={submit}
                      >
                        Trimite solicitarea
                      </MetalButton>
                    </>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
