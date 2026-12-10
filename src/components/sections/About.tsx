import { Reveal } from "@/components/Reveal";

export function About() {
  return (
    <section id="despre" className="section-pad">
      <div className="wrap grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-16">
        <Reveal className="lg:col-span-5">
          <figure className="relative mx-auto max-w-md overflow-hidden rounded-[var(--radius-2xl)] bg-paper shadow-[var(--shadow-soft)] lg:max-w-none">
            <img
              src="/images/ceo.webp"
              alt="Iulian, directorul Metallic Group"
              loading="lazy"
              width={900}
              height={1100}
              className="aspect-[4/5] w-full object-cover object-top grayscale"
            />
          </figure>
        </Reveal>

        <div className="lg:col-span-7">
          <Reveal>
            <p className="eyebrow">Despre noi</p>
            <blockquote className="title-lg mt-6 font-display">
              <p>
                „Un serviciu de excepție, de la prima discuție până la montaj,{" "}
                <em className="text-gold">și după aceea.</em>”
              </p>
            </blockquote>
            <p className="mt-6 text-[0.9875rem]">
              <span className="font-medium">Iulian</span>
              <span className="text-muted-foreground">, directorul Metallic Group</span>
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-10 grid gap-6 border-t border-border pt-8 text-muted-foreground sm:grid-cols-2">
              <p>
                Un gard sau un acoperiș bun nu se vede doar în ziua montajului, ci după mulți ani. De
                aceea lucrăm cu tablă zincată, protejată împotriva intemperiilor, și cu accesorii
                originale pentru fiecare sistem.
              </p>
              <p>
                Ne îmbunătățim produsele an de an, ca fiecare familie să aibă încredere în gardul și
                acoperișul ei. Asta promitem fiecărui client: un produs sigur și durabil, care face
                dintr-o casă un cămin.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
