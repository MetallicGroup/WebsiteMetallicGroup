import { useEffect } from "react";
import { motion } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { EnhancedButton } from "../components/ui/enhanced-button";
import { Link } from "wouter";

export default function CatCostaGardMetalic2026() {
  useEffect(() => {
    document.title = "Cât costă un gard metalic în 2026? | METALLIC GROUP";
  }, []);

  return (
    <div className="bg-mg-black text-white min-h-screen">
      <Header />

      <section className="pt-32 pb-12 bg-mg-black">
        <div className="container mx-auto px-4 max-w-5xl">
          <motion.h1
            className="text-3xl md:text-5xl font-bold text-mg-yellow mb-4"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Cât costă un gard metalic în 2026?
          </motion.h1>
          <motion.p
            className="text-lg text-gray-300 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Prețul unui gard metalic depinde de material, grosime, sistem de
            prindere și complexitatea montajului. Mai jos explicăm factorii care
            influențează costul și un interval orientativ pentru 2026.
          </motion.p>

          <div className="flex flex-wrap gap-4">
            <a href="https://app.metallicgroup.ro/" target="_blank" rel="noopener noreferrer">
              <EnhancedButton variant="primary" size="lg" icon="fas fa-calculator">
                Calculează preț
              </EnhancedButton>
            </a>
            <Link href="/garduri-mx">
              <EnhancedButton variant="outline" size="lg">
                Vezi modele
              </EnhancedButton>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#111111]">
        <div className="container mx-auto px-4 max-w-5xl space-y-10">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-mg-yellow mb-3">
              Cum influențează piața metalului prețul gardului?
            </h2>
            <p className="text-gray-300">
              O parte importantă din costul unui gard metalic este dată de
              prețul la tablă de oțel. Acesta variază în funcție de cotațiile
              internaționale ale oțelului, de costurile de transport și de
              politica fiecărui furnizor. De aceea, oferta pe care o primești
              are de obicei o valabilitate limitată în timp.
            </p>
          </div>

          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-mg-yellow mb-3">
              Oțel european vs. oțel asiatic
            </h2>
            <p className="text-gray-300 mb-3">
              În ofertare contează atât grosimea tablei, cât și proveniența ei.
              Oțelul european este livrat cu documentație clară privind:
            </p>
            <ul className="list-disc list-inside text-gray-300 space-y-1 mb-3">
              <li>compoziția oțelului și standardele aplicate</li>
              <li>cantitatea de zinc pe metru pătrat</li>
              <li>tipul de vopsea și numărul de straturi</li>
            </ul>
            <p className="text-gray-300">
              Oțelul asiatic poate avea preț de achiziție mai mic, dar cu
              variații mai mari de la un lot la altul. Pentru garduri jaluzea,
              METALLIC GROUP lucrează cu oțel european, astfel încât
              comportamentul în timp să fie cât mai previzibil.
            </p>
          </div>

          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-mg-yellow mb-3">
              Preț orientativ în 2026
            </h2>
            <p className="text-gray-300 mb-3">
              Pentru un gard metalic tip jaluzea din oțel european, cu
              grosimi uzuale de 0.5–0.6 mm, prețul orientativ pleacă de la
              aproximativ <span className="font-semibold">200 lei/mp</span> de
              gard, fără a include fundația și porțile.
            </p>
            <p className="text-gray-300 text-sm">
              Valoarea exactă depinde de model, înălțime, culoare și configurația
              porților. Oferta finală se calculează întotdeauna pe baza
              dimensiunilor proiectului tău.
            </p>
          </div>

          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-mg-yellow mb-3">
              Factori care influențează prețul final
            </h2>
            <ul className="list-disc list-inside text-gray-300 space-y-2">
              <li>lungimea totală a gardului și înălțimea aleasă</li>
              <li>modelul de lamelă (MX, DUO, casetat)</li>
              <li>grosimea tablei și tipul de finisaj</li>
              <li>numărul și tipul porților (auto, pietonală)</li>
              <li>complexitatea montajului și tipul de fundație</li>
              <li>zona de montaj și costurile de transport</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Bloc evidențiat */}
      <section className="py-16 bg-mg-black">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="rounded-2xl border border-mg-yellow/60 bg-[#111111] p-6 md:p-8 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-mg-yellow mb-3">
              Calculează prețul instant în aplicația noastră
            </h2>
            <p className="text-gray-300 mb-6">
              Introdu lungimile tronsoanelor, înălțimea și modelul de gard, iar
              aplicația îți afișează un preț estimativ și lista de componente.
            </p>
            <a href="https://app.metallicgroup.ro/" target="_blank" rel="noopener noreferrer">
              <EnhancedButton variant="primary" size="lg" icon="fas fa-calculator">
                Deschide aplicația de calcul
              </EnhancedButton>
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-[#111111]">
        <div className="container mx-auto px-4 max-w-5xl grid lg:grid-cols-2 gap-10">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-mg-yellow mb-4">
              Întrebări frecvente
            </h2>
            <div className="space-y-4 text-gray-300 text-sm md:text-base">
              <div>
                <p className="font-semibold">
                  De ce diferă ofertele între furnizori pentru aceeași suprafață?
                </p>
                <p>
                  Diferențele pot veni din grosimea tablei, proveniența oțelului,
                  tipul de strat de zinc și modul în care este calculat
                  metrajul. Este util să compari ofertele linie cu linie.
                </p>
              </div>
              <div>
                <p className="font-semibold">
                  Pot să obțin un preț fix valabil pe termen lung?
                </p>
                <p>
                  De regulă, prețurile sunt blocate pentru o perioadă limitată,
                  menționată în ofertă. Comanda fermă și avansul sunt cele care
                  securizează prețul final.
                </p>
              </div>
              <div>
                <p className="font-semibold">
                  Prețul include și montajul?
                </p>
                <p>
                  În unele cazuri da, în altele nu. În ofertele METALLIC GROUP
                  montajul este evidențiat separat, mai ales când este realizat
                  prin parteneri locali.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold text-mg-yellow">
              Vrei o estimare pentru proiectul tău?
            </h2>
            <p className="text-gray-300">
              Trimite dimensiunile gardului sau planul terenului și primești o
              estimare structurată pe componente, adaptată modelului de gard
              ales.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="https://app.metallicgroup.ro/" target="_blank" rel="noopener noreferrer">
                <EnhancedButton variant="primary" size="lg">
                  Trimite datele proiectului
                </EnhancedButton>
              </a>
              <Link href="/garduri-mx">
                <EnhancedButton variant="outline" size="lg">
                  Vezi modele disponibile
                </EnhancedButton>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

