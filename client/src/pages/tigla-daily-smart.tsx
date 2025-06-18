import { motion } from "framer-motion";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { EnhancedButton } from "../components/ui/enhanced-button";
import Header from "../components/Header";
import Footer from "../components/Footer";
import dailySmartImage from "@assets/daily smart_1750235384722.webp";

export default function TiglaDailySmart() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <div className="bg-mg-black text-white min-h-screen">
      <Header />
      
      <section className="pt-32 pb-20 bg-gradient-to-br from-mg-black via-mg-gray to-mg-black">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold text-mg-yellow mb-6">
              ȚIGLĂ METALICĂ DAILY SMART
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Tehnologia Smart avansată pentru acoperișuri inteligente - Daily Smart combină 
              inovația cu performanța superioară.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-mg-black">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <motion.div
              className="group relative"
              ref={ref}
              initial={{ opacity: 0, y: 50 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.8 }}
              whileHover={{ y: -8 }}
            >
              <div className="absolute -inset-4 bg-gradient-to-r from-mg-yellow/20 via-mg-yellow/30 to-mg-yellow/20 rounded-2xl opacity-0 group-hover:opacity-100 blur-2xl transition-all duration-500"></div>
              <div className="absolute -inset-2 bg-gradient-to-r from-mg-yellow/40 via-mg-yellow/50 to-mg-yellow/40 rounded-xl opacity-0 group-hover:opacity-100 blur-lg transition-all duration-500"></div>
              
              <div className="relative bg-mg-gray/30 rounded-2xl overflow-hidden group-hover:bg-mg-gray/50 transition-all duration-500">
                <div className="grid md:grid-cols-2 gap-12 items-center p-12">
                  <div className="relative overflow-hidden rounded-xl bg-mg-black/20 group-hover:bg-mg-black/40 transition-all duration-500">
                    <img 
                      src={dailySmartImage} 
                      alt="Daily Smart"
                      className="w-full h-96 object-contain bg-transparent group-hover:scale-110 transition-all duration-700 group-hover:brightness-110 group-hover:contrast-110"
                    />
                    
                    <div className="absolute inset-0 bg-gradient-to-t from-mg-yellow/10 via-transparent to-mg-yellow/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  </div>
                  
                  <div className="space-y-8">
                    <h2 className="text-4xl font-bold text-mg-yellow group-hover:text-yellow-400 transition-colors duration-300 group-hover:drop-shadow-[0_0_8px_rgba(230,178,0,0.8)]">
                      DAILY SMART
                    </h2>
                    
                    <p className="text-xl text-gray-300 leading-relaxed">
                      Țigla metalică Daily Smart reprezintă evoluția tehnologiei în domeniul acoperiș urilor, 
                      integrând soluții inteligente pentru eficiență energetică maximă și confort sporit.
                    </p>
                    
                    <div className="space-y-6">
                      <h3 className="text-2xl font-semibold text-mg-yellow">Tehnologie Smart:</h3>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-3">
                          <h4 className="font-semibold text-gray-200">Caracteristici Smart:</h4>
                          <ul className="space-y-2 text-gray-300">
                            <li className="flex items-center space-x-3">
                              <i className="fas fa-microchip text-mg-yellow"></i>
                              <span>Senzori de temperatură integrati</span>
                            </li>
                            <li className="flex items-center space-x-3">
                              <i className="fas fa-wifi text-mg-yellow"></i>
                              <span>Conectivitate IoT</span>
                            </li>
                            <li className="flex items-center space-x-3">
                              <i className="fas fa-battery-full text-mg-yellow"></i>
                              <span>Sistem de management energetic</span>
                            </li>
                            <li className="flex items-center space-x-3">
                              <i className="fas fa-mobile-alt text-mg-yellow"></i>
                              <span>Control prin aplicație mobilă</span>
                            </li>
                          </ul>
                        </div>
                        
                        <div className="space-y-3">
                          <h4 className="font-semibold text-gray-200">Beneficii principale:</h4>
                          <ul className="space-y-2 text-gray-300">
                            <li className="flex items-center space-x-3">
                              <i className="fas fa-leaf text-mg-yellow"></i>
                              <span>Eficiență energetică superioară</span>
                            </li>
                            <li className="flex items-center space-x-3">
                              <i className="fas fa-thermometer-half text-mg-yellow"></i>
                              <span>Reglare automată temperatură</span>
                            </li>
                            <li className="flex items-center space-x-3">
                              <i className="fas fa-chart-line text-mg-yellow"></i>
                              <span>Monitorizare performanță</span>
                            </li>
                            <li className="flex items-center space-x-3">
                              <i className="fas fa-shield-alt text-mg-yellow"></i>
                              <span>Protecție avansată UV</span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    
                    <div className="pt-6">
                      <EnhancedButton
                        variant="primary"
                        size="lg"
                        icon="fas fa-cogs"
                        className="px-8 group-hover:scale-105 transition-transform duration-300"
                      >
                        CONFIGUREAZĂ SMART
                      </EnhancedButton>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}