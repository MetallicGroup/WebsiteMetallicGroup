import { motion } from "framer-motion";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { EnhancedButton } from "../components/ui/enhanced-button";
import { useState, useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import NonRefundableAdvanceNotice from "../components/NonRefundableAdvanceNotice";

// MX 60 DUO Images
import mx60DuoImage1 from "@assets/MX_60_DUO-7016_Lupa-2_1750239543628.webp";
import mx60DuoImage2 from "@assets/MX_60_DUO-7016_D-2_1750239543628.webp";
import mx60DuoImage3 from "@assets/MX_60_DUO-7016_S-2_1750239543629.webp";
import mx60DuoImage4 from "@assets/MX_60_DUO-7016_S2-2_1750239543628.webp";

const mx60DuoCarouselImages = [
  mx60DuoImage1,
  mx60DuoImage2,
  mx60DuoImage3,
  mx60DuoImage4
];

export default function GardMX60Duo() {
  const { ref, isVisible } = useScrollReveal();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        (prevIndex + 1) % mx60DuoCarouselImages.length
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-mg-black text-white min-h-screen">
      <Header />
      
      <section className="pt-32 pb-20 bg-mg-black relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div>
                <p className="text-white text-lg mb-2">Gard metalic tip jaluzea</p>
                <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                  MODEL – <span className="text-mg-yellow">MX 60 DUO</span>
                </h1>
              </div>
              
              <div className="prose prose-lg max-w-none">
                <p className="text-xl leading-relaxed">
                  <span className="text-mg-yellow font-semibold">MX 60 DUO</span>
                  <span className="text-white"> este un model cu rezistență și durabilitate ridicate în gama noastră. Cu profilul său masiv de 60mm și construcția robustă, acest gard este potrivit pentru aplicații comerciale și rezidențiale. Designul dual permite un control bun asupra intimității și ventilației, fiind adecvat pentru cei care își doresc un grad ridicat de protecție.</span>
                </p>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-mg-yellow rounded-full"></div>
                  <span>Design tip jaluzea cu unghi de 60 grade</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-mg-yellow rounded-full"></div>
                  <span>Intimitate completă garantată</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-mg-yellow rounded-full"></div>
                  <span>Construcție heavy-duty pentru aplicații premium</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-mg-yellow rounded-full"></div>
                  <span>Rezistență maximă la intemperii</span>
                </div>
              </div>
              
              <div className="pt-6">
                <EnhancedButton
                  variant="primary"
                  size="lg"
                  icon="fas fa-phone"
                  className="px-8"
                  onClick={() => window.open('https://app.metallicgroup.ro/', '_blank')}
                >
                  SOLICITĂ OFERTĂ
                </EnhancedButton>
              </div>
            </motion.div>
            
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="relative overflow-hidden rounded-2xl">
                <motion.img 
                  key={currentImageIndex}
                  src={mx60DuoCarouselImages[currentImageIndex]} 
                  alt={`MX 60 DUO - Imagine ${currentImageIndex + 1}`}
                  className="w-full h-[600px] object-contain"
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.8 }}
                />
                
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                  {mx60DuoCarouselImages.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        index === currentImageIndex 
                          ? 'bg-mg-yellow scale-125' 
                          : 'bg-white/50 hover:bg-white/70'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#1a1a1a] relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-mg-yellow mb-6">
                Performanță Maximă
              </h2>
              <p className="text-xl text-white leading-relaxed">
                MX 60 DUO - Vârful tehnologiei în garduri metalice tip jaluzea
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              <motion.div
                className="bg-mg-gray/30 rounded-xl p-6"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <h3 className="text-2xl font-bold text-mg-yellow mb-4">Intimitate Completă</h3>
                <p className="text-white leading-relaxed">
                  Unghiul de 60 grade oferă protecție vizuală totală, ideal pentru aplicații comerciale și rezidențiale 
                  unde confidențialitatea este critică, fără a compromite aspectul estetic.
                </p>
              </motion.div>

              <motion.div
                className="bg-mg-gray/30 rounded-xl p-6"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <h3 className="text-2xl font-bold text-mg-yellow mb-4">Construcție Heavy-Duty</h3>
                <p className="text-white leading-relaxed">
                  Profilul masiv de 60mm și construcția robustă asigură stabilitate excepțională și rezistență 
                  de lungă durată la toate condițiile meteorologice extreme.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact-form" className="py-20 bg-[#1a1a1a] relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              <motion.div
                className="space-y-8"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <motion.h2 
                  className="text-4xl md:text-5xl font-bold text-mg-yellow leading-tight"
                  whileInView={{
                    backgroundPosition: ["0%", "100%"],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    repeatType: "reverse"
                  }}
                  style={{
                    background: "linear-gradient(45deg, #e6b200, #ffd700, #e6b200)",
                    backgroundSize: "300% 300%",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  GATA DE SCHIMBARE? TRANSFORMAȚI-VĂ CASA ÎNTR-UN CĂMIN SIGUR ȘI DURABIL CU METALLIC GROUP
                </motion.h2>
                
                <p className="text-xl text-white leading-relaxed">
                  Știm că locuința dvs. este mai mult decât o casă - este locul unde vă creați amintirile cele mai prețioase. 
                  De aceea, fiecare proiect pe care îl realizăm este gândit cu atenția la detalii și calitatea care definesc standardele noastre.
                </p>
              </motion.div>

              <motion.div
                className="bg-mg-gray/30 rounded-2xl p-8"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <input 
                      type="text" 
                      placeholder="Nume" 
                      className="w-full p-4 bg-mg-black text-white border border-mg-yellow/30 rounded-lg focus:border-mg-yellow focus:outline-none"
                      required
                    />
                    <input 
                      type="email" 
                      placeholder="Email" 
                      className="w-full p-4 bg-mg-black text-white border border-mg-yellow/30 rounded-lg focus:border-mg-yellow focus:outline-none"
                      required
                    />
                  </div>
                  <input 
                    type="tel" 
                    placeholder="Telefon" 
                    className="w-full p-4 bg-mg-black text-white border border-mg-yellow/30 rounded-lg focus:border-mg-yellow focus:outline-none"
                    required
                  />
                  <textarea 
                    placeholder="Mesajul tău" 
                    rows={4}
                    className="w-full p-4 bg-mg-black text-white border border-mg-yellow/30 rounded-lg focus:border-mg-yellow focus:outline-none resize-none"
                    required
                  ></textarea>
                  
                  <div className="flex items-start space-x-3">
                    <input 
                      type="checkbox" 
                      id="gdpr" 
                      className="mt-1 h-4 w-4 text-mg-yellow focus:ring-mg-yellow border-mg-yellow/30 rounded"
                      required
                    />
                    <label htmlFor="gdpr" className="text-sm text-white/80 leading-relaxed">
                      Sunt de acord cu prelucrarea datelor personale în conformitate cu Termenii și Condițiile
                    </label>
                  </div>
                  
                  <EnhancedButton
                    variant="primary"
                    size="lg"
                    className="w-full"
                  >
                    TRIMITE MESAJUL
                  </EnhancedButton>
                </form>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <NonRefundableAdvanceNotice />
      <Footer />
    </div>
  );
}