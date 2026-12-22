import { Phone, Mail, MapPin } from "lucide-react";
import { MetalButton } from "@/components/ui/metal-button";
import { useLead } from "@/components/lead/LeadContext";
import { CTA, SITE } from "@/lib/site";

const LINKURI = [
  { label: "Produse", href: "/#produse" },
  { label: "Configurator gard", href: "/configurator" },
  { label: "Cum lucrăm", href: "/#proces" },
  { label: "Despre noi", href: "/#despre" },
  { label: "Portofoliu", href: "/#portofoliu" },
  { label: "Recenzii", href: "/#recenzii" },
];

const EXTERNE = [
  { label: "Cere ofertă online", href: SITE.app },
  { label: "Magazin CEL.ro", href: SITE.cel },
  { label: "TikTok", href: SITE.tiktok },
];

export function Footer() {
  const { openForm } = useLead();

  return (
    <footer id="contact" className="band-dark">
      <div className="wrap section-pad">
        <div className="grid gap-10 border-b border-border pb-16 lg:grid-cols-12 lg:items-end lg:pb-20">
          <div className="lg:col-span-8">
            <p className="eyebrow">Contact</p>
            <h2 className="title-xl mt-6">
              Spune-ne ce vrei să construiești. <em className="text-gold">Restul e treaba noastră.</em>
            </h2>
          </div>
          <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
            <MetalButton size="lg" className="w-full sm:w-auto" onClick={() => openForm()}>
              {CTA}
            </MetalButton>
            <a
              href={SITE.phoneHref}
              className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full border border-foreground/30 px-7 transition-colors hover:border-foreground/70 sm:w-auto"
            >
              <Phone className="h-4 w-4 text-gold" aria-hidden /> {SITE.phone}
            </a>
          </div>
        </div>

        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <img src="/images/metallic-logo.png" alt="Metallic Group" className="h-9 w-auto object-contain" />
            <p className="mt-5 max-w-sm text-[0.9375rem] text-muted-foreground">
              Producem garduri metalice și lucrăm cu toți producătorii de țiglă metalică și tablă click. Peste 14 ani de experiență
              și peste 20.000 de proiecte finalizate.
            </p>
            <a href={`mailto:${SITE.email}`} className="mt-5 inline-flex min-h-11 items-center gap-2 text-[0.9375rem] hover:text-gold">
              <Mail className="h-4 w-4 text-gold" aria-hidden /> {SITE.email}
            </a>
          </div>

          <div className="lg:col-span-4">
            <h3 className="font-sans text-sm font-medium tracking-[0.16em] text-gold uppercase">Puncte de lucru</h3>
            <ul className="mt-5 space-y-4 text-[0.9375rem]">
              {SITE.locations.map((l) => (
                <li key={l.city} className="flex gap-3">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-gold" aria-hidden />
                  <span>
                    <span className="font-medium">{l.city}</span>
                    <span className="block text-muted-foreground">{l.address}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:col-span-2 lg:col-span-4">
            <div>
              <h3 className="font-sans text-sm font-medium tracking-[0.16em] text-gold uppercase">Pe site</h3>
              <ul className="mt-4">
                {LINKURI.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="inline-flex min-h-11 items-center text-[0.9375rem] text-muted-foreground transition-colors hover:text-foreground">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-sans text-sm font-medium tracking-[0.16em] text-gold uppercase">În altă parte</h3>
              <ul className="mt-4">
                {EXTERNE.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center text-[0.9375rem] text-muted-foreground transition-colors hover:text-foreground">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <p className="border-t border-border pt-7 text-xs leading-relaxed text-muted-foreground">
          © {new Date().getFullYear()} Metallic Group. Toate drepturile rezervate. Imaginile și
          descrierile au caracter informativ; caracteristicile finale sunt cele din ofertă și din
          contractul semnat de părți.
        </p>
      </div>
    </footer>
  );
}
