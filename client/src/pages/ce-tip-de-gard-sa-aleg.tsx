import { useEffect } from "react";
import { motion } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { EnhancedButton } from "../components/ui/enhanced-button";
import { Link } from "wouter";

export default function CeTipDeGardSaAleg() {
  useEffect(() => {
    document.title = "Ce tip de gard să aleg? | METALLIC GROUP";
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
            Ce tip de gard să aleg?
          </motion.h1>
          <motion.p
            className="text-lg text-gray-300 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Alegerea gardului influențează felul în care arată casa, dar și
            nivelul de intimitate și întreținerea pe termen lung. Mai jos găsești
            trei variante clare, cu exemple de modele METALLIC GROUP.
          </motion.p>

          <div className="flex flex-wrap gap-4">
            <Link href="/garduri-mx">
              <EnhancedButton variant="primary" size="lg">
                Vezi toate modelele
              </EnhancedButton>
            </Link>
            <a href="https://app.metallicgroup.ro/" target="_blank" rel="noopener noreferrer">
              <EnhancedButton variant="outline" size="lg">
                Calculează preț
              </EnhancedButton>
            </a>
            <a href="https://app.metallicgroup.ro/" target="_blank" rel="noopener noreferrer">
              <EnhancedButton variant="ghost" size="lg" className="border border-mg-yellow/40">
                Cere măsurători gratuite
              </EnhancedButton>
            </a>
          </div>
        </div>
      </section>

      {/* Variante principale */}
      <section className="py-16 bg-[#111111]">
        <div className="container mx-auto px-4 max-w-6xl space-y-10">
          <div className="bg-mg-black/60 border border-mg-yellow/30 rounded-2xl p-6 md:p-8">
            <h2 className="text-2xl md:text-3xl font-bold text-mg-yellow mb-3">
              Variantă economică – gard tip jaluzea
            </h2>
            <p className="text-gray-300 mb-4">
              Pentru proiectele în care bugetul este atent calculat, dar se dorește
              un gard modern, gardurile jaluzea economice sunt o opțiune echilibrată.
            </p>
            <ul className="text-gray-300 space-y-1 mb-4">
              <li>• Modele recomandate: MX 25, MX 60 (înregistrate EUIPO)</li>
              <li>• Sistem de rigidizare înregistrat, pentru stabilitate în timp</li>
              <li>• Lamele orizontale care oferă intimitate și aerisire</li>
            </ul>
            <p className="text-gray-300 text-sm">
              Se pot integra ușor cu stâlpi metalici sau cu zidărie existentă, iar
              culorile se pot asorta cu tâmplăria sau acoperișul.
            </p>
          </div>

          <div className="bg-mg-black/60 border border-mg-yellow/30 rounded-2xl p-6 md:p-8">
            <h2 className="text-2xl md:text-3xl font-bold text-mg-yellow mb-3">
              Intimitate ridicată – gard tip Jaluzea DUO
            </h2>
            <p className="text-gray-300 mb-4">
              Când prioritatea este protejarea spațiului din curte față de
              privirile din exterior, soluția Jaluzea DUO oferă un grad ridicat de
              acoperire, păstrând în același timp aspectul aerisit al lamelor.
            </p>
            <ul className="text-gray-300 space-y-1 mb-4">
              <li>• Modele recomandate: MX 25 DUO, MX 60 DUO</li>
              <li>• Sistem de fixare fără șuruburi vizibile pe fața gardului</li>
              <li>• Posibilitate de combinare cu porți în același profil</li>
            </ul>
            <p className="text-gray-300 text-sm">
              Acest tip de gard este ales frecvent pentru loturi de colț,
              fronturi lungi la stradă sau curți cu terase apropiate de împrejmuire.
            </p>
          </div>

          <div className="bg-mg-black/60 border border-mg-yellow/30 rounded-2xl p-6 md:p-8">
            <h2 className="text-2xl md:text-3xl font-bold text-mg-yellow mb-3">
              Look aerisit – gard casetat
            </h2>
            <p className="text-gray-300 mb-4">
              Gardul casetat are lamele mai înalte și spații controlate între ele,
              rezultând un aspect aerisit, potrivit pentru fațade moderne sau
              proprietăți cu deschidere mare.
            </p>
            <ul className="text-gray-300 space-y-1 mb-4">
              <li>• Profile MC 75 și MC 105 casetat</li>
              <li>• Aspect clar definit al liniilor orizontale</li>
              <li>• Posibilitate de combinare cu soclu înalt sau beton aparent</li>
            </ul>
            <p className="text-gray-300 text-sm">
              Este o opțiune bună pentru cei care vor să păstreze o legătură
              vizuală cu exteriorul, fără a renunța la structură și ordine în
              design.
            </p>
          </div>
        </div>
      </section>

      {/* Bloc comparativ vizual */}
      <section className="py-16 bg-mg-black">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-2xl md:text-3xl font-bold text-mg-yellow mb-6">
            Comparativ: jaluzea economică vs. Jaluzea DUO vs. casetat
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm md:text-base border-collapse">
              <thead>
                <tr className="bg-[#181818]">
                  <th className="border border-mg-yellow/30 px-4 py-3 text-left">
                    Criteriu
                  </th>
                  <th className="border border-mg-yellow/30 px-4 py-3 text-left">
                    Jaluzea economică
                  </th>
                  <th className="border border-mg-yellow/30 px-4 py-3 text-left">
                    Jaluzea DUO
                  </th>
                  <th className="border border-mg-yellow/30 px-4 py-3 text-left">
                    Casetat
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-mg-yellow/20 px-4 py-3">
                    Buget orientativ
                  </td>
                  <td className="border border-mg-yellow/20 px-4 py-3">
                    redus – mediu
                  </td>
                  <td className="border border-mg-yellow/20 px-4 py-3">
                    mediu – ridicat
                  </td>
                  <td className="border border-mg-yellow/20 px-4 py-3">
                    mediu – ridicat
                  </td>
                </tr>
                <tr className="bg-[#101010]">
                  <td className="border border-mg-yellow/20 px-4 py-3">
                    Intimitate vizuală
                  </td>
                  <td className="border border-mg-yellow/20 px-4 py-3">
                    bună
                  </td>
                  <td className="border border-mg-yellow/20 px-4 py-3">
                    ridicată
                  </td>
                  <td className="border border-mg-yellow/20 px-4 py-3">
                    medie – în funcție de distanța între lamele
                  </td>
                </tr>
                <tr>
                  <td className="border border-mg-yellow/20 px-4 py-3">
                    Grad de aerisire
                  </td>
                  <td className="border border-mg-yellow/20 px-4 py-3">
                    bun
                  </td>
                  <td className="border border-mg-yellow/20 px-4 py-3">
                    bun
                  </td>
                  <td className="border border-mg-yellow/20 px-4 py-3">
                    ridicat
                  </td>
                </tr>
                <tr className="bg-[#101010]">
                  <td className="border border-mg-yellow/20 px-4 py-3">
                    Sistem de fixare
                  </td>
                  <td className="border border-mg-yellow/20 px-4 py-3">
                    cu șuruburi vizibile sau parțial mascate
                  </td>
                  <td className="border border-mg-yellow/20 px-4 py-3">
                    fără șuruburi vizibile pe fața gardului
                  </td>
                  <td className="border border-mg-yellow/20 px-4 py-3">
                    prindere casetată, profile închise
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ + CTA */}
      <section className="py-16 bg-[#111111]">
        <div className="container mx-auto px-4 max-w-6xl grid lg:grid-cols-2 gap-10">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-mg-yellow mb-4">
              Întrebări frecvente
            </h2>
            <div className="space-y-4 text-gray-300 text-sm md:text-base">
              <div>
                <p className="font-semibold">
                  Pot combina tipurile de gard pe același proiect?
                </p>
                <p>
                  Da. De exemplu, poți alege Jaluzea DUO pe fațada principală și
                  jaluzea economică sau casetat pe laturile mai puțin vizibile.
                </p>
              </div>
              <div>
                <p className="font-semibold">
                  Cum știu ce înălțime este potrivită?
                </p>
                <p>
                  Înălțimea depinde de diferențele de nivel ale terenului și de
                  regulamentele locale. De obicei, lucrăm cu înălțimi între 1.6
                  m și 2.0 m, stabilite împreună cu tine pe planul terenului.
                </p>
              </div>
              <div>
                <p className="font-semibold">
                  Ce tip de gard recomandați pentru curți cu animale de
                  companie?
                </p>
                <p>
                  Jaluzea DUO sau casetat, cu distanțe mici între lamele, astfel
                  încât spațiile să fie controlate și sigure.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold text-mg-yellow">
              Alege următorul pas
            </h2>
            <div className="space-y-3 text-gray-300">
              <p>1. Vezi modelele disponibile pentru fiecare tip de gard.</p>
              <p>2. Calculează un preț orientativ în aplicația noastră.</p>
              <p>3. Programează o discuție pentru detalii de montaj.</p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link href="/garduri-mx">
                <EnhancedButton variant="primary" size="lg">
                  Vezi toate modelele
                </EnhancedButton>
              </Link>
              <a href="https://app.metallicgroup.ro/" target="_blank" rel="noopener noreferrer">
                <EnhancedButton variant="outline" size="lg">
                  Calculează preț
                </EnhancedButton>
              </a>
              <a href="https://app.metallicgroup.ro/" target="_blank" rel="noopener noreferrer">
                <EnhancedButton variant="ghost" size="lg" className="border border-mg-yellow/40">
                  Cere măsurători gratuite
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

