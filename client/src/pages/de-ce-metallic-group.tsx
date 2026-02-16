import { useEffect } from "react";
import { motion } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { EnhancedButton } from "../components/ui/enhanced-button";
import { Link } from "wouter";

export default function DeCeMetallicGroup() {
  useEffect(() => {
    document.title = "De ce METALLIC GROUP | Garduri metalice tip jaluzea";
  }, []);

  return (
    <div className="bg-mg-black text-white min-h-screen">
      <Header />

      {/* Hero */}
      <section className="pt-32 pb-16 bg-mg-black">
        <div className="container mx-auto px-4 max-w-5xl">
          <motion.h1
            className="text-3xl md:text-5xl font-bold mb-6 text-mg-yellow"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            De ce METALLIC GROUP și nu oricare altă firmă?
          </motion.h1>
          <motion.p
            className="text-lg md:text-xl text-gray-300 max-w-3xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            METALLIC GROUP este producător de garduri metalice tip jaluzea, cu
            modele dezvoltate intern și testate în proiecte rezidențiale și
            comerciale din toată țara. Mai jos găsești, punct cu punct, ce
            primești concret atunci când alegi să lucrezi cu noi.
          </motion.p>

          {/* Primary CTAs */}
          <motion.div
            className="mt-10 flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Link href="/garduri-mx">
              <EnhancedButton variant="primary" size="lg" icon="fas fa-border-all">
                Vezi modelele
              </EnhancedButton>
            </Link>
            <a href="https://app.metallicgroup.ro/" target="_blank" rel="noopener noreferrer">
              <EnhancedButton variant="outline" size="lg" icon="fas fa-calculator">
                Calculează prețul instant
              </EnhancedButton>
            </a>
            <a href="https://app.metallicgroup.ro/" target="_blank" rel="noopener noreferrer">
              <EnhancedButton
                variant="ghost"
                size="lg"
                className="border border-mg-yellow/40"
                icon="fas fa-comments"
              >
                Cere consultanță gratuită
              </EnhancedButton>
            </a>
          </motion.div>
        </div>
      </section>

      {/* Content sections */}
      <section className="py-16 bg-[#111111]">
        <div className="container mx-auto px-4 max-w-6xl grid lg:grid-cols-2 gap-12">
          {/* Col 1 */}
          <div className="space-y-10">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-mg-yellow mb-4">
                Modele înregistrate la nivel european (EUIPO)
              </h2>
              <p className="text-gray-300">
                Profilele de gard tip jaluzea dezvoltate de METALLIC GROUP sunt
                înregistrate la EUIPO. Asta înseamnă că forma lamelor și
                sistemele de prindere au un design protejat, clar definit, pe
                care îl regăsești constant în toate proiectele executate.
              </p>
            </div>

            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-mg-yellow mb-4">
                Producător direct de garduri tip jaluzea
              </h2>
              <p className="text-gray-300">
                Lucrezi direct cu producătorul, nu prin intermediari. Asta
                simplifică discuțiile tehnice, scurtează timpii de livrare și
                îți oferă acces la informații exacte despre configurații,
                grosimi, culori și opțiuni de montaj.
              </p>
            </div>

            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-mg-yellow mb-4">
                Materie primă de la furnizori europeni
              </h2>
              <p className="text-gray-300 mb-3">
                Oțelul folosit pentru gardurile jaluzea provine de la producători
                europeni cunoscuți:
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-1">
                <li>Voestalpine</li>
                <li>SSAB</li>
                <li>Marcegaglia</li>
                <li>Arvedi</li>
              </ul>
              <p className="text-gray-300 mt-3">
                Astfel, compoziția materialului, stratul de zinc și vopseaua
                sunt documentate și pot fi urmărite pe toată durata proiectului.
              </p>
            </div>
          </div>

          {/* Col 2 */}
          <div className="space-y-10">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-mg-yellow mb-4">
                Ofertare instant – aplicație de preț rapid
              </h2>
              <p className="text-gray-300">
                Pe baza dimensiunilor și a modelului ales, aplicația noastră de
                ofertare generează rapid un deviz estimativ. Vezi imediat cum se
                modifică prețul în funcție de lungimi, înălțimi, culoare și
                opțiuni de montaj.
              </p>
            </div>

            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-mg-yellow mb-4">
                Preț transparent
              </h2>
              <p className="text-gray-300">
                Prețul pe metru pătrat este afișat clar, la fel și componentele
                incluse: lamele, stâlpi, accesorii de prindere. La cerere,
                devizul poate fi detaliat pe linii de cost pentru o discuție
                ușoară cu proiectantul sau cu echipa de montaj.
              </p>
            </div>

            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-mg-yellow mb-4">
                Transport național și prezență în mai multe orașe
              </h2>
              <p className="text-gray-300">
                Livrăm gardurile tip jaluzea în toată țara, pe bază de comandă
                fermă. În orașele în care avem colaboratori și puncte locale,
                poți vedea mostre și proiecte montate, astfel încât să iei o
                decizie informată.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Production & montaj */}
      <section className="py-16 bg-mg-black">
        <div className="container mx-auto px-4 max-w-6xl grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-mg-yellow mb-4">
                Producție pe cote, adaptată proiectului
              </h2>
              <p className="text-gray-300">
                Gardurile sunt fabricate la dimensiunile din proiect, nu doar în
                module standard. Astfel reduci tăieturile pe șantier, limitezi
                pierderile de material și obții un aspect aliniat pe toată
                lungimea frontului de gard.
              </p>
            </div>

            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-mg-yellow mb-4">
                Montaj facil – inclusiv în regie proprie
              </h2>
              <p className="text-gray-300 mb-3">
                Sistemele de prindere au fost gândite astfel încât să poată fi
                montate atât de echipe specializate, cât și în regie proprie, cu
                unelte uzuale:
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-1">
                <li>Lamele pre-tăiate pe dimensiuni</li>
                <li>Sisteme de prindere cu șuruburi ascunse</li>
                <li>Instrucțiuni clare de montaj</li>
              </ul>
              <p className="text-gray-300 mt-3">
                Pentru proiectele complexe, recomandăm montaj prin partenerii
                noștri autorizați, astfel încât să fie respectate toate
                detaliile tehnice.
              </p>
            </div>
          </div>

          {/* Sidebar quick info */}
          <aside className="bg-[#181818] border border-mg-yellow/30 rounded-2xl p-6 space-y-4">
            <h2 className="text-xl font-bold text-mg-yellow mb-2">
              Informații rapide
            </h2>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li>• Modele jaluzea înregistrate EUIPO</li>
              <li>• Materie primă oțel european</li>
              <li>• Producție la comandă, pe cote</li>
              <li>• Livrare la nivel național</li>
              <li>• Opțiuni de montaj prin parteneri</li>
            </ul>
            <div className="pt-4 space-y-3">
              <Link href="/garduri-mx">
                <EnhancedButton variant="primary" size="sm" className="w-full">
                  Vezi modele jaluzea
                </EnhancedButton>
              </Link>
              <a href="https://app.metallicgroup.ro/" target="_blank" rel="noopener noreferrer" className="block">
                <EnhancedButton variant="outline" size="sm" className="w-full">
                  Programează o discuție
                </EnhancedButton>
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* Summary */}
      <section className="py-16 bg-[#111111]">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-2xl md:text-3xl font-bold text-mg-yellow mb-6">
            Pe scurt: ce câștigi când lucrezi cu METALLIC GROUP
          </h2>
          <ul className="grid md:grid-cols-2 gap-4 text-gray-300">
            <li>• Garduri tip jaluzea cu design protejat la nivel european</li>
            <li>• Producător direct, comunicare tehnică rapidă</li>
            <li>• Materie primă de la furnizori europeni specializați</li>
            <li>• Deviz rapid și structură de preț transparentă</li>
            <li>• Livrare în toată țara și puncte locale de prezentare</li>
            <li>• Producție pe cote, adaptată proiectului tău</li>
            <li>• Posibilitatea de montaj în regie proprie sau cu parteneri</li>
          </ul>

          {/* Internal links & FAQ */}
          <div className="mt-10 grid lg:grid-cols-2 gap-10">
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-mg-yellow mb-4">
                Întrebări frecvente
              </h2>
              <div className="space-y-4 text-gray-300 text-sm md:text-base">
                <div>
                  <p className="font-semibold">
                    Cât durează, în medie, producția unui gard jaluzea?
                  </p>
                  <p>
                    Termenul variază în funcție de suprafață și sezon, dar în
                    mod uzual producția se încadrează în câteva săptămâni de la
                    confirmarea dimensiunilor și a culorii.
                  </p>
                </div>
                <div>
                  <p className="font-semibold">
                    Pot vedea înainte cum va arăta gardul pe terenul meu?
                  </p>
                  <p>
                    Da. La cerere, putem pregăti o schiță de principiu pe baza
                    măsurătorilor și a fotografiilor trimise, astfel încât să
                    vezi modul de împărțire a tronsoanelor și poziția porților.
                  </p>
                </div>
                <div>
                  <p className="font-semibold">
                    Ce se întâmplă dacă vreau montaj în regie proprie?
                  </p>
                  <p>
                    Îți trimitem instrucțiunile de montaj și recomandările de
                    prindere. Poți comanda separat stâlpii și accesoriile, astfel
                    încât să ai totul pregătit la livrarea lamelor.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-xl md:text-2xl font-bold text-mg-yellow mb-2">
                Explorează în continuare
              </h2>
              <ul className="space-y-2 text-gray-300">
                <li>
                  <Link href="/garduri-mx" className="hover:text-mg-yellow">
                    • Modele de garduri tip jaluzea (MX, DUO, casetat)
                  </Link>
                </li>
                <li>
                  <Link
                    href="/cat-costa-gard-metalic-2026/"
                    className="hover:text-mg-yellow"
                  >
                    • Află cât costă un gard metalic în 2026
                  </Link>
                </li>
                <li>
                  <a
                    href="https://app.metallicgroup.ro/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-mg-yellow"
                  >
                    • Discută direct cu un consultant METALLIC GROUP
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

