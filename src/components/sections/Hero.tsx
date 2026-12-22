import { motion } from "motion/react";
import { MetalButton } from "@/components/ui/metal-button";
import { useLead } from "@/components/lead/LeadContext";
import { CTA, SITE } from "@/lib/site";

const FAPTE = [
  { cifra: "14+", text: "ani de experiență" },
  { cifra: "20.000+", text: "proiecte finalizate" },
  { cifra: String(SITE.locations.length), text: "puncte de lucru" },
  { cifra: "Rate", text: "plată eșalonată" },
];

const intra = (delay: number) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export function Hero() {
  const { openForm } = useLead();

  return (
    <section id="top" className="band-dark relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <motion.video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/portfolio-mx15-2.png"
          aria-hidden
          initial={{ scale: 1.06 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
          className="h-full w-full object-cover"
        >
          <source src="/hero-gard.mp4" type="video/mp4" />
        </motion.video>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(18_20_22/0.55)_0%,rgb(18_20_22/0.4)_30%,rgb(18_20_22/0.6)_62%,rgb(18_20_22/0.94)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(18_20_22/0.6)_0%,rgb(18_20_22/0.45)_40%,rgb(18_20_22/0)_72%)]" />
      </div>

      <div className="wrap flex flex-1 flex-col justify-end pt-28 pb-8 sm:pt-32 sm:pb-14">
        <motion.p {...intra(0.1)} className="eyebrow">
          Garduri din producție proprie, livrare în toată țara
        </motion.p>

        <motion.h1 {...intra(0.2)} className="title-xl mt-5 max-w-[19ch] sm:mt-6">
          Garduri și acoperișuri metalice pentru un cămin <em className="text-gold">protejat</em>
        </motion.h1>

        <motion.div {...intra(0.35)} className="mt-6 grid gap-7 sm:mt-8 sm:gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <p className="lead max-w-[46ch] text-foreground/80 max-sm:text-base">
            Garduri tip jaluzea MX, DUO și casetate, făcute în fabrica noastră. Țiglă metalică și tablă
            click de la toți producătorii. Te ajutăm cu alegerea, aducem materialele la tine și le montăm.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <MetalButton size="lg" onClick={() => openForm()}>
              {CTA}
            </MetalButton>
            <a
              href="/configurator"
              className="inline-flex min-h-14 items-center justify-center rounded-full border border-foreground/30 px-7 text-base font-medium transition-colors hover:border-foreground/70 hover:bg-foreground/[0.06]"
            >
              Configurează gardul
            </a>
          </div>
        </motion.div>

        <motion.dl
          {...intra(0.5)}
          className="mt-8 grid grid-cols-4 gap-x-3 border-t border-border pt-5 sm:mt-12 sm:gap-x-6 sm:pt-7"
        >
          {FAPTE.map((f) => (
            <div key={f.text}>
              <dt className="sr-only">{f.text}</dt>
              <dd className="font-display text-2xl sm:text-4xl">{f.cifra}</dd>
              <dd className="mt-1 text-xs leading-snug text-muted-foreground sm:text-sm">{f.text}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
