import { motion } from "framer-motion";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { EnhancedButton } from "../components/ui/enhanced-button";
import Header from "../components/Header";
import Footer from "../components/Footer";
import cantoSmartImage from "@assets/canto smart_1750235651391.webp";

export default function TablaCantoSmart() {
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
              TABLĂ CLICK CANTO SMART
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Evoluția sistemului Canto cu tehnologie Smart integrată - 
              automatizare și control inteligent pentru acoperișuri moderne.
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
                      src={cantoSmartImage} 
                      alt="Canto Smart"
                      className="w-full h-96 object-contain bg-transparent group-hover:scale-110 transition-all duration-700 group-hover:brightness-110 group-hover:contrast-110"
                    />
                    
                    <div className="absolute inset-0 bg-gradient-to-t from-mg-yellow/10 via-transparent to-mg-yellow/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  </div>
                  
                  <div className="space-y-8">
                    <h2 className="text-4xl font-bold text-mg-yellow group-hover:text-yellow-400 transition-colors duration-300 group-hover:drop-shadow-[0_0_8px_rgba(230,178,0,0.8)]">
                      CANTO SMART
                    </h2>
                    
                    <p className="text-xl text-gray-300 leading-relaxed">
                      Canto Smart reprezintă evoluția tablei click, integrând tehnologii avansate 
                      pentru performanțe de top și control inteligent al acoperișului.
                    </p>
                    
                    <div className="space-y-6">
                      <h3 className="text-2xl font-semibold text-mg-yellow">Tehnologie Smart Avansată:</h3>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-3">
                          <h4 className="font-semibold text-gray-200">Funcții inteligente:</h4>
                          <ul className="space-y-2 text-gray-300">
                            <li className="flex items-center space-x-3">
                              <i className="fas fa-microchip text-mg-yellow"></i>
                              <span>Senzori integrati IoT</span>
                            </li>
                            <li className="flex items-center space-x-3">
                              <i className="fas fa-mobile-alt text-mg-yellow"></i>
                              <span>Control prin aplicație</span>
                            </li>
                            <li className="flex items-center space-x-3">
                              <i className="fas fa-thermometer-half text-mg-yellow"></i>
                              <span>Monitorizare temperatură</span>
                            </li>
                            <li className="flex items-center space-x-3">
                              <i className="fas fa-cloud-rain text-mg-yellow"></i>
                              <span>Detectare precipitații</span>
                            </li>
                          </ul>
                        </div>
                        
                        <div className="space-y-3">
                          <h4 className="font-semibold text-gray-200">Beneficii Smart:</h4>
                          <ul className="space-y-2 text-gray-300">
                            <li className="flex items-center space-x-3">
                              <i className="fas fa-leaf text-mg-yellow"></i>
                              <span>Eficiență energetică maximă</span>
                            </li>
                            <li className="flex items-center space-x-3">
                              <i className="fas fa-cogs text-mg-yellow"></i>
                              <span>Automatizare adaptivă</span>
                            </li>
                            <li className="flex items-center space-x-3">
                              <i className="fas fa-chart-line text-mg-yellow"></i>
                              <span>Rapoarte performanță</span>
                            </li>
                            <li className="flex items-center space-x-3">
                              <i className="fas fa-bell text-mg-yellow"></i>
                              <span>Alerte inteligente</span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-mg-black/50 rounded-lg p-6">
                      <h4 className="text-lg font-semibold text-mg-yellow mb-3">Pachet Smart Include:</h4>
                      <div className="space-y-2 text-sm text-gray-300">
                        <div className="flex items-center justify-between">
                          <span>Aplicație mobilă dedicată</span>
                          <i className="fas fa-check text-mg-yellow"></i>
                        </div>
                        <div className="flex items-center justify-between">
                          <span>Senzori wireless integrati</span>
                          <i className="fas fa-check text-mg-yellow"></i>
                        </div>
                        <div className="flex items-center justify-between">
                          <span>Dashboard online cu analize</span>
                          <i className="fas fa-check text-mg-yellow"></i>
                        </div>
                        <div className="flex items-center justify-between">
                          <span>Suport tehnic premium 24/7</span>
                          <i className="fas fa-check text-mg-yellow"></i>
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