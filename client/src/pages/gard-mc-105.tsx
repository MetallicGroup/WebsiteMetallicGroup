import { motion } from "framer-motion";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { EnhancedButton } from "../components/ui/enhanced-button";
import { useState, useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import NonRefundableAdvanceNotice from "../components/NonRefundableAdvanceNotice";

// MC 105 Images - folosind imaginile MX_150 care par să fie pentru MC 105
import mc105Image1 from "@assets/MX_150-6020_Lupa_64404233-1-2048x2048_1750230472699.webp";
import mc105Image2 from "@assets/MX_150-6020_D_64404160_1750239295998.webp";
import mc105Image3 from "@assets/MX_150-6020_D2_64404160_1750239295998.webp";
import mc105Image4 from "@assets/MX_150-6020_S_Fata_64404160_1750239295998.webp";

const mc105CarouselImages = [
  mc105Image1,
  mc105Image2,
  mc105Image3,
  mc105Image4
];

export default function GardMC105() {
  const { ref, isVisible } = useScrollReveal();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Auto-carousel for MC 105 images every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        (prevIndex + 1) % mc105CarouselImages.length
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-mg-black text-white min-h-screen">
      <Header />
      
      {/* Hero Section - MC 105 */}
      <section className="pt-32 pb-20 bg-mg-black relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div>
                <p className="text-white text-lg mb-2">Gard metalic orizontal casetat</p>
                <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                  MODEL – <span className="text-mg-yellow">MC 105</span>
                </h1>
              </div>
              
              <div className="prose prose-lg max-w-none">
                <p className="text-xl leading-relaxed">
                  <span className="text-mg-yellow font-semibold">MC 105 Casetat</span>
                  <span className="text-white"> este un model premium din gama noastră de garduri orizontale casetat. Cu profilul masiv de 105mm, acest gard oferă rezistență și durabilitate ridicate în categoria sa. Designul robust și elegant îl face potrivit pentru aplicații comerciale și rezidențiale de lux, unde calitatea și aspectul estetic sunt importante.</span>
                </p>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-mg-yellow rounded-full"></div>
                  <span>Profile casetat 105mm pentru rezistență maximă</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-mg-yellow rounded-full"></div>
                  <span>Design premium pentru aplicații de lux</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-mg-yellow rounded-full"></div>
                  <span>Stabilitate și rigiditate superioară</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-mg-yellow rounded-full"></div>
                  <span>Finisaj de calitate excepțională</span>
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
            
            {/* Image Carousel */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="relative overflow-hidden rounded-2xl">
                <motion.img 
                  key={currentImageIndex}
                  src={mc105CarouselImages[currentImageIndex]} 
                  alt={`MC 105 Casetat - Imagine ${currentImageIndex + 1}`}
                  className="w-full h-[600px] object-contain"
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.8 }}
                />
                
                {/* Carousel Indicators */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                  {mc105CarouselImages.map((_, index) => (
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

      {/* Specifications Section */}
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
                Specificații Tehnice
              </h2>
              <p className="text-xl text-white leading-relaxed">
                Caracteristici tehnice detaliate pentru MC 105 Casetat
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
                <h3 className="text-2xl font-bold text-mg-yellow mb-4">Dimensiuni</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Înălțime profil:</span>
                    <span className="text-mg-yellow">105mm</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Grosime material:</span>
                    <span className="text-mg-yellow">2.0mm</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Lungime standard:</span>
                    <span className="text-mg-yellow">2m</span>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="bg-mg-gray/30 rounded-xl p-6"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <h3 className="text-2xl font-bold text-mg-yellow mb-4">Materiale</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Material:</span>
                    <span className="text-mg-yellow">Oțel galvanizat</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Finisaj:</span>
                    <span className="text-mg-yellow">Vopsea poliester</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Garanție:</span>
                    <span className="text-mg-yellow">15 ani</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Advantages Section */}
      <section className="py-20 bg-mg-black relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-mg-yellow mb-6">
                De Ce MC 105 Casetat?
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              <motion.div
                className="text-center"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                viewport={{ once: true }}
              >
                <div className="w-16 h-16 bg-mg-yellow rounded-full flex items-center justify-center mx-auto mb-6">
                  <i className="fas fa-crown text-mg-black text-2xl"></i>
                </div>
                <h3 className="text-xl font-bold text-white mb-4">Premium Quality</h3>
                <p className="text-gray-300">
                  Un model foarte robust din gama noastră, proiectat pentru aplicații solicitante.
                </p>
              </motion.div>

              <motion.div
                className="text-center"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <div className="w-16 h-16 bg-mg-yellow rounded-full flex items-center justify-center mx-auto mb-6">
                  <i className="fas fa-mountain text-mg-black text-2xl"></i>
                </div>
                <h3 className="text-xl font-bold text-white mb-4">Rezistență Maximă</h3>
                <p className="text-gray-300">
                  Profilul de 105mm oferă stabilitate și rezistență excepțională la toate condițiile meteo.
                </p>
              </motion.div>

              <motion.div
                className="text-center"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                viewport={{ once: true }}
              >
                <div className="w-16 h-16 bg-mg-yellow rounded-full flex items-center justify-center mx-auto mb-6">
                  <i className="fas fa-gem text-mg-black text-2xl"></i>
                </div>
                <h3 className="text-xl font-bold text-white mb-4">Design Luxury</h3>
                <p className="text-gray-300">
                  Aspect premium care completează perfect proiectele arhitecturale de lux.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact-form" className="py-20 bg-[#1a1a1a] relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              {/* CTA Content */}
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

              {/* Contact Form */}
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