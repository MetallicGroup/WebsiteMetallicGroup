import { useEffect } from "react";
import { motion } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { EnhancedButton } from "../components/ui/enhanced-button";
import { Link } from "wouter";

export default function GardMetalicVsLemn() {
  useEffect(() => {
    document.title = "Gard metalic vs gard de lemn | METALLIC GROUP";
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
            Gard metalic vs gard de lemn – ce alegi?
          </motion.h1>
          <motion.p
            className="text-lg text-gray-300 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Ambele variante pot arăta bine, dar se comportă diferit în timp. Mai
            jos ai un tabel comparativ simplu, pe criterii directe de întreținere
            și costuri.
          </motion.p>

          <div className="flex flex-wrap gap-4">
            <Link href="/garduri-mx">
              <EnhancedButton variant="primary" size="lg">
                Vezi garduri tip jaluzea
              </EnhancedButton>
            </Link>
            <a href="https://app.metallicgroup.ro/" target="_blank" rel="noopener noreferrer">
              <EnhancedButton variant="outline" size="lg">
                Cere ofertă
              </EnhancedButton>
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#111111]">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-2xl md:text-3xl font-bold text-mg-yellow mb-6">
            Tabel comparativ: gard metalic vs gard de lemn
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm md:text-base border-collapse">
              <thead>
                <tr className="bg-[#181818]">
                  <th className="border border-mg-yellow/30 px-4 py-3 text-left">
                    Criteriu
                  </th>
                  <th className="border border-mg-yellow/30 px-4 py-3 text-left">
                    Gard metalic
                  </th>
                  <th className="border border-mg-yellow/30 px-4 py-3 text-left">
                    Gard de lemn
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-mg-yellow/20 px-4 py-3">
                    Întreținere periodică
                  </td>
                  <td className="border border-mg-yellow/20 px-4 py-3">
                    fără întreținere periodică specială, doar curățare ocazională
                  </td>
                  <td className="border border-mg-yellow/20 px-4 py-3">
                    necesită tratamente de protecție și verificări regulate
                  </td>
                </tr>
                <tr className="bg-[#101010]">
                  <td className="border border-mg-yellow/20 px-4 py-3">
                    Vopsire
                  </td>
                  <td className="border border-mg-yellow/20 px-4 py-3">
                    nu necesită vopsire periodică; culoarea este aplicată din
                    fabrică
                  </td>
                  <td className="border border-mg-yellow/20 px-4 py-3">
                    vopsire sau lazurare periodică pentru protecție și aspect
                  </td>
                </tr>
                <tr>
                  <td className="border border-mg-yellow/20 px-4 py-3">
                    Montaj
                  </td>
                  <td className="border border-mg-yellow/20 px-4 py-3">
                    montaj facil, cu elemente prefabricate și accesorii dedicate
                  </td>
                  <td className="border border-mg-yellow/20 px-4 py-3">
                    montaj dependent de calitatea lemnului și a îmbinărilor
                  </td>
                </tr>
                <tr className="bg-[#101010]">
                  <td className="border border-mg-yellow/20 px-4 py-3">
                    Aspect în timp
                  </td>
                  <td className="border border-mg-yellow/20 px-4 py-3">
                    aspect relativ constant în timp, cu variații reduse de culoare
                  </td>
                  <td className="border border-mg-yellow/20 px-4 py-3">
                    risc de schimbare a culorii, fisuri sau deformări dacă nu este
                    întreținut
                  </td>
                </tr>
                <tr>
                  <td className="border border-mg-yellow/20 px-4 py-3">
                    Costuri în timp
                  </td>
                  <td className="border border-mg-yellow/20 px-4 py-3">
                    cost inițial mai ridicat, dar costuri reduse de întreținere
                  </td>
                  <td className="border border-mg-yellow/20 px-4 py-3">
                    cost inițial mai mic în unele cazuri, dar cu cheltuieli
                    recurente de întreținere
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ + CTA */}
      <section className="py-16 bg-mg-black">
        <div className="container mx-auto px-4 max-w-5xl grid lg:grid-cols-2 gap-10">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-mg-yellow mb-4">
              Întrebări frecvente
            </h2>
            <div className="space-y-4 text-gray-300 text-sm md:text-base">
              <div>
                <p className="font-semibold">
                  Există situații în care lemnul este mai potrivit?
                </p>
                <p>
                  Lemnul poate fi o opțiune potrivită la proiecte temporare sau
                  atunci când se urmărește un aspect rustic, cu asumarea
                  întreținerii periodice.
                </p>
              </div>
              <div>
                <p className="font-semibold">
                  Pot combina gard metalic cu elemente de lemn?
                </p>
                <p>
                  Da. De exemplu, soclul și stâlpii pot fi metalici, iar unele
                  porți sau panouri decorative pot include lemn tratat.
                </p>
              </div>
              <div>
                <p className="font-semibold">
                  Cum influențează climatul alegerea materialului?
                </p>
                <p>
                  Zonele cu umiditate ridicată sau variații mari de temperatură
                  pot accelera degradarea lemnului. În astfel de cazuri, gardul
                  metalic are, de regulă, un comportament mai previzibil.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold text-mg-yellow">
              Vrei să vezi cum arată un gard metalic tip jaluzea?
            </h2>
            <p className="text-gray-300">
              Poți consulta modelele de garduri METALLIC GROUP și proiecte
              finalizate, apoi îți poți face un calcul orientativ de cost.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/garduri-mx">
                <EnhancedButton variant="primary" size="lg">
                  Vezi garduri tip jaluzea
                </EnhancedButton>
              </Link>
              <a href="https://app.metallicgroup.ro/" target="_blank" rel="noopener noreferrer">
                <EnhancedButton variant="outline" size="lg">
                  Cere ofertă
                </EnhancedButton>
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

