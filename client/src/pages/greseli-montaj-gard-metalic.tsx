import { useEffect } from "react";
import { motion } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { EnhancedButton } from "../components/ui/enhanced-button";
import { Link } from "wouter";

export default function GreseliMontajGardMetalic() {
  useEffect(() => {
    document.title = "Greșeli frecvente la montajul unui gard metalic | METALLIC GROUP";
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
            Greșeli frecvente la montajul unui gard metalic și cum le eviți
          </motion.h1>
          <motion.p
            className="text-lg text-gray-300 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Un gard bine proiectat poate fi compromis de un montaj făcut în grabă.
            Iată câteva greșeli întâlnite des pe teren și soluții simple pentru a
            le evita.
          </motion.p>

          <div className="flex flex-wrap gap-4">
            <Link href="/garduri-mx">
              <EnhancedButton variant="primary" size="lg">
                Vezi modelele de gard
              </EnhancedButton>
            </Link>
            <a href="https://app.metallicgroup.ro/" target="_blank" rel="noopener noreferrer">
              <EnhancedButton variant="outline" size="lg">
                Cere consultanță
              </EnhancedButton>
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#111111]">
        <div className="container mx-auto px-4 max-w-5xl space-y-10">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-mg-yellow mb-3">
              Măsurători greșite
            </h2>
            <p className="text-gray-300 mb-3">
              Diferențe de câțiva centimetri la lungimi sau la cote de nivel pot
              duce la tronsoane nealiniate sau la porți care nu se închid corect.
            </p>
            <ul className="list-disc list-inside text-gray-300 space-y-1">
              <li>verifică măsurătorile pe teren, nu doar pe plan</li>
              <li>notează diferențele de nivel pe fiecare latură</li>
              <li>stabilește din timp poziția exactă a porților</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-mg-yellow mb-3">
              Ajustări excesive pe șantier
            </h2>
            <p className="text-gray-300 mb-3">
              Tăieturile repetate ale lamelor sau scurtările improvizate pot
              afecta atât aspectul, cât și protecția anticorozivă.
            </p>
            <p className="text-gray-300">
              Ideal este ca piesele să fie comandate cât mai aproape de dimensiunile
              finale, iar ajustările să fie minime și făcute cu scule potrivite.
            </p>
          </div>

          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-mg-yellow mb-3">
              Nealinierea lamelor
            </h2>
            <p className="text-gray-300 mb-3">
              Lamelele montate la înălțimi diferite sau cu distanțe variabile între
              ele se observă imediat la lumină naturală.
            </p>
            <ul className="list-disc list-inside text-gray-300 space-y-1">
              <li>folosește șabloane de distanțare</li>
              <li>verifică la fiecare câteva lamele cu nivelul</li>
              <li>nu strânge definitiv șuruburile până nu vezi întregul tronson</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-mg-yellow mb-3">
              Tăierea cu flexul
            </h2>
            <p className="text-gray-300 mb-3">
              Discurile abrazive pot arde stratul de zinc și vopseaua, lăsând
              margini expuse la coroziune.
            </p>
            <p className="text-gray-300">
              Se recomandă folosirea uneltelor de tăiere la rece (foarfeci
              speciale, ghilotină) și protejarea zonelor tăiate conform
              instrucțiunilor producătorului.
            </p>
          </div>

          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-mg-yellow mb-3">
              Alegerea unui sistem de montaj complicat
            </h2>
            <p className="text-gray-300 mb-3">
              Anumite sisteme de prindere par spectaculoase în randări, dar sunt
              greu de replicat consecvent pe șantier.
            </p>
            <p className="text-gray-300">
              Un sistem bine gândit are pași clari de montaj, un număr rezonabil
              de piese și permite corecții fine fără a deteriora materialul.
            </p>
          </div>
        </div>
      </section>

      {/* Checklist vizual */}
      <section className="py-16 bg-mg-black">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-2xl md:text-3xl font-bold text-mg-yellow mb-4">
            Checklist de montaj pentru gard metalic
          </h2>
          <ul className="grid md:grid-cols-2 gap-3 text-gray-300">
            <li>✓ cote verificate pe teren și trecute în ofertă</li>
            <li>✓ verificare diferențe de nivel între colțuri</li>
            <li>✓ poziție clară pentru porți și stâlpi de colț</li>
            <li>✓ unelte potrivite pentru tăiere și găurire</li>
            <li>✓ șabloane pentru distanța între lamele</li>
            <li>✓ verificare periodică a alinierii cu nivelul</li>
            <li>✓ protejarea zonelor tăiate conform recomandărilor</li>
            <li>✓ fotografii intermediare pentru eventuale clarificări</li>
          </ul>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/greseli-montaj-gard-metalic/">
              <EnhancedButton variant="primary" size="lg">
                Ghid complet de montaj
              </EnhancedButton>
            </Link>
            <a href="https://app.metallicgroup.ro/" target="_blank" rel="noopener noreferrer">
              <EnhancedButton variant="outline" size="lg">
                Cere consultanță
              </EnhancedButton>
            </a>
          </div>
        </div>
      </section>

      {/* FAQ scurt */}
      <section className="py-16 bg-[#111111]">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-2xl md:text-3xl font-bold text-mg-yellow mb-4">
            Întrebări frecvente
          </h2>
          <div className="space-y-4 text-gray-300 text-sm md:text-base">
            <div>
              <p className="font-semibold">
                Pot monta gardul singur, fără echipă specializată?
              </p>
              <p>
                Este posibil, cu condiția să respecți instrucțiunile de montaj și
                să ai unelte adecvate. Pentru proiectele mari, recomandăm
                colaborarea cu un montator cu experiență.
              </p>
            </div>
            <div>
              <p className="font-semibold">
                Ce informații are nevoie producătorul înainte de montaj?
              </p>
              <p>
                Lungimile pe tronsoane, înălțimea finală, poziția porților și
                detalii despre fundație sau soclu sunt esențiale pentru o
                ofertă și o livrare corectă.
              </p>
            </div>
            <div>
              <p className="font-semibold">
                Pot corecta ulterior un tronson montat greșit?
              </p>
              <p>
                Unele ajustări se pot face, dar presupun timp și, uneori,
                înlocuirea unor elemente. De aceea este util un control atent la
                primele tronsoane montate.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

