import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Phone } from "lucide-react";
import { MetalButton } from "@/components/ui/metal-button";
import { useLead } from "@/components/lead/LeadContext";
import { CTA, SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

// Cu „/” în față, legăturile merg și de pe pagina configuratorului.
const links = [
  { label: "Produse", href: "/#produse" },
  { label: "Configurator", href: "/configurator" },
  { label: "Cum lucrăm", href: "/#proces" },
  { label: "Portofoliu", href: "/#portofoliu" },
  { label: "Recenzii", href: "/#recenzii" },
];

export function Nav({ solidMereu = false }: { solidMereu?: boolean }) {
  const [solid, setSolid] = useState(false);
  const [openMenu, setOpenMenu] = useState(false);
  const { openForm } = useLead();

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = openMenu ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [openMenu]);

  // Peste videoclip bara e închisă (text deschis); după derulare devine piatră, cu text grafit.
  const inchisa = (!solid && !solidMereu) || openMenu;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300",
        inchisa ? "band-dark !bg-transparent" : "border-b border-border bg-background",
        openMenu && "!bg-background",
      )}
    >
      <a
        href="#continut"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[80] focus:rounded-full focus:bg-primary focus:px-5 focus:py-3 focus:text-primary-foreground"
      >
        Sari la conținut
      </a>
      <div className="wrap flex h-20 items-center justify-between gap-6">
        <a href="/" className="flex shrink-0 items-center" aria-label="Metallic Group, prima pagină">
          <img src="/images/metallic-logo.png" alt="Metallic Group" className="h-8 w-auto object-contain sm:h-9" />
        </a>

        <nav aria-label="Principal" className="hidden items-center gap-9 lg:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="link-draw py-1 text-[0.9375rem] text-foreground/80 transition-colors hover:text-foreground">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <a
            href={SITE.phoneHref}
            className="hidden min-h-11 items-center gap-2 text-[0.9375rem] text-foreground/80 transition-colors hover:text-foreground xl:flex"
          >
            <Phone className="h-4 w-4 text-gold" aria-hidden />
            {SITE.phone}
          </a>
          <div className="hidden md:block">
            <MetalButton onClick={() => openForm()} arrow={false}>
              {CTA}
            </MetalButton>
          </div>
          <button
            type="button"
            aria-label={openMenu ? "Închide meniul" : "Deschide meniul"}
            aria-expanded={openMenu}
            aria-controls="meniu-mobil"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-foreground/25 text-foreground lg:hidden"
            onClick={() => setOpenMenu((o) => !o)}
          >
            {openMenu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {openMenu && (
          <motion.nav
            id="meniu-mobil"
            aria-label="Meniu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-20 bottom-0 overflow-y-auto bg-background lg:hidden"
          >
            <div className="wrap flex min-h-full flex-col pt-6 pb-10">
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpenMenu(false)}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 * i }}
                  className="border-b border-border py-4 font-display text-4xl"
                >
                  {l.label}
                </motion.a>
              ))}
              <div className="mt-auto space-y-4 pt-10">
                <MetalButton
                  size="lg"
                  className="w-full"
                  onClick={() => {
                    setOpenMenu(false);
                    openForm();
                  }}
                >
                  {CTA}
                </MetalButton>
                <a
                  href={SITE.phoneHref}
                  className="flex min-h-14 w-full items-center justify-center gap-2 rounded-full border border-foreground/25"
                >
                  <Phone className="h-4 w-4 text-gold" aria-hidden /> Sună: {SITE.phone}
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
