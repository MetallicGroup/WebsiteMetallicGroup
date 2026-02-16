import { useEffect } from "react";
import { motion } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { EnhancedButton } from "../components/ui/enhanced-button";
import { Link } from "wouter";

export default function ServiciiSiProduse() {
  useEffect(() => {
    document.title = "Servicii METALLIC GROUP | Garduri jaluzea, porți, acoperișuri";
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
            Lista exactă de servicii și produse METALLIC GROUP
          </motion.h1>
          <motion.p
            className="text-lg text-gray-300"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Pagină de prezentare structurată pe categorii, pentru ca tu să vezi
            rapid ce poate livra METALLIC GROUP într-un proiect de împrejmuire
            și acoperiș.
          </motion.p>

          <motion.div
            className="mt-8 flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Link href="/garduri-mx">
              <EnhancedButton variant="primary" size="lg" icon="fas fa-border-all">
                Vezi modele
              </EnhancedButton>
            </Link>
            <a href="https://app.metallicgroup.ro/" target="_blank" rel="noopener noreferrer">
              <EnhancedButton variant="outline" size="lg" icon="fas fa-envelope">
                Cere ofertă
              </EnhancedButton>
            </a>
          </motion.div>
        </div>
      </section>

      {/* Card grid cu categorii */}
      <section className="py-16 bg-[#111111]">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-2xl md:text-3xl font-bold text-mg-yellow mb-8">
            Servicii și produse principale
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-mg-black/60 border border-mg-yellow/30 rounded-2xl p-6 flex flex-col">
              <h3 className="text-xl font-bold text-mg-yellow mb-3">
                Garduri tip jaluzea (8 modele)
              </h3>
              <p className="text-gray-300 mb-4 text-sm">
                Garduri metalice cu lamele orizontale, pentru proiecte
                rezidențiale și comerciale.
              </p>
              <ul className="text-gray-300 text-sm mb-4 space-y-1">
                <li>• 3 modele o față</li>
                <li>• 3 modele două fețe (DUO)</li>
                <li>• 2 modele casetate</li>
                <li>• grosimi material: 0.5 mm și 0.6 mm</li>
              </ul>
              <Link href="/garduri-mx" className="mt-auto">
                <span className="text-mg-yellow text-sm hover:underline">
                  Vezi toate modelele de garduri jaluzea
                </span>
              </Link>
            </div>

            <div className="bg-mg-black/60 border border-mg-yellow/30 rounded-2xl p-6 flex flex-col">
              <h2 className="text-xl font-bold text-mg-yellow mb-3">
                Măsurători și consultanță gratuită
              </h2>
              <p className="text-gray-300 text-sm mb-4">
                Sprijin în stabilirea cotelor, împărțirea tronsoanelor și
                alegerea modelului potrivit pentru terenul tău.
              </p>
              <ul className="text-gray-300 text-sm mb-4 space-y-1">
                <li>• discuție inițială pe plan și fotografii</li>
                <li>• recomandări pentru poziționarea porților</li>
                <li>• estimări orientative de cost</li>
              </ul>
              <a href="https://app.metallicgroup.ro/" target="_blank" rel="noopener noreferrer" className="mt-auto block">
                <span className="text-mg-yellow text-sm hover:underline">
                  Programează o discuție cu un consultant
                </span>
              </a>
            </div>

            <div className="bg-mg-black/60 border border-mg-yellow/30 rounded-2xl p-6 flex flex-col">
              <h2 className="text-xl font-bold text-mg-yellow mb-3">
                Montaj prin parteneri
              </h2>
              <p className="text-gray-300 text-sm mb-4">
                Colaboratori specializați în montaj de garduri jaluzea, pentru
                proiecte în diverse zone ale țării.
              </p>
              <ul className="text-gray-300 text-sm mb-4 space-y-1">
                <li>• montaj pe stâlpi metalici sau pe beton</li>
                <li>• recomandări pentru fundație</li>
                <li>• coordonare transport și descărcare</li>
              </ul>
              <p className="text-xs text-gray-400 mt-auto">
                Montajul este oferit prin parteneri, în baza unui contract
                separat, în funcție de zonă.
              </p>
            </div>

            <div className="bg-mg-black/60 border border-mg-yellow/30 rounded-2xl p-6 flex flex-col">
              <h2 className="text-xl font-bold text-mg-yellow mb-3">
                Confecții porți + automatizări
              </h2>
              <p className="text-gray-300 text-sm mb-4">
                Porți pietonale și auto adaptate profilului de gard ales, cu
                pregătire pentru automatizare.
              </p>
              <ul className="text-gray-300 text-sm mb-4 space-y-1">
                <li>• porți batante și culisante</li>
                <li>• cadre metalice vopsite în aceeași culoare</li>
                <li>• automatizări furnizate și montate prin parteneri</li>
              </ul>
              <p className="text-xs text-gray-400 mt-auto">
                Execuția efectivă a porților și a automatizărilor se face prin
                colaboratori specializați.
              </p>
            </div>

            <div className="bg-mg-black/60 border border-mg-yellow/30 rounded-2xl p-6 flex flex-col">
              <h2 className="text-xl font-bold text-mg-yellow mb-3">
                Șipcă metalică pentru garduri
              </h2>
              <p className="text-gray-300 text-sm mb-4">
                Profile verticale sau orizontale pentru garduri metalice,
                potrivite atât la construcții noi, cât și la reabilitări.
              </p>
              <ul className="text-gray-300 text-sm mb-4 space-y-1">
                <li>• variante cu o singură față sau două fețe</li>
                <li>• grosimi uzuale: 0.4 – 0.6 mm</li>
                <li>• culori RAL și imitație lemn, în funcție de stoc</li>
              </ul>
              <Link href="/garduri-mx" className="mt-auto">
                <span className="text-mg-yellow text-sm hover:underline">
                  Vezi exemple de garduri cu șipcă metalică
                </span>
              </Link>
            </div>

            <div className="bg-mg-black/60 border border-mg-yellow/30 rounded-2xl p-6 flex flex-col">
              <h2 className="text-xl font-bold text-mg-yellow mb-3">
                Acoperișuri și învelitori
              </h2>
              <p className="text-gray-300 text-sm mb-4">
                Colaborări cu producători importanți de învelitori metalice,
                pentru acoperișuri complete:
              </p>
              <ul className="text-gray-300 text-sm mb-4 space-y-1">
                <li>• Caretta</li>
                <li>• Bilka</li>
                <li>• Wetterbest</li>
              </ul>
              <p className="text-xs text-gray-400 mt-auto">
                În funcție de proiect, putem integra în ofertă și învelitoarea,
                nu doar gardul.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ + CTA final */}
      <section className="py-16 bg-mg-black">
        <div className="container mx-auto px-4 max-w-6xl grid lg:grid-cols-2 gap-10">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-mg-yellow mb-4">
              Întrebări frecvente despre servicii
            </h2>
            <div className="space-y-4 text-gray-300 text-sm md:text-base">
              <div>
                <p className="font-semibold">
                  Pot comanda doar gardul, fără montaj?
                </p>
                <p>
                  Da. Poți alege varianta cu livrare la adresă și montaj în
                  regie proprie sau cu echipa ta de constructori.
                </p>
              </div>
              <div>
                <p className="font-semibold">
                  Ce informații sunt necesare pentru ofertă?
                </p>
                <p>
                  Lungimea totală, înălțimea dorită, tipul de teren, poziția
                  porților și modelul preferat de gard sunt suficiente pentru o
                  estimare inițială.
                </p>
              </div>
              <div>
                <p className="font-semibold">
                  Lucrați și cu proiectanți sau arhitecți?
                </p>
                <p>
                  Da. Putem discuta direct pe planul de arhitectură sau pe
                  detalii de gard propuse de proiectant, astfel încât soluția
                  finală să fie coerentă cu restul construcției.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold text-mg-yellow">
              Următorii pași
            </h2>
            <p className="text-gray-300">
              Trimite dimensiunile gardului sau planul terenului, alege un
              model jaluzea și primești o ofertă structurată pe componente:
              material, accesorii, opțional montaj.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="https://app.metallicgroup.ro/" target="_blank" rel="noopener noreferrer">
                <EnhancedButton variant="primary" size="lg">
                  Contactează-ne
                </EnhancedButton>
              </a>
              <Link href="/garduri-mx">
                <EnhancedButton variant="outline" size="lg">
                  Vezi modelele de gard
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

