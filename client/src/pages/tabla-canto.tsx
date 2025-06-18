import { motion } from "framer-motion";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { EnhancedButton } from "../components/ui/enhanced-button";
import Header from "../components/Header";
import Footer from "../components/Footer";
import cantoImage from "@assets/canto_1750235651407.webp";

export default function TablaCanto() {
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
              TABLĂ CLICK CANTO
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Descoperiți Tablă Click Canto - sistem inovator de fixare invizibilă 
              pentru acoperișuri moderne și eficiente.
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
                      src={cantoImage} 
                      alt="Canto"
                      className="w-full h-96 object-contain bg-transparent group-hover:scale-110 transition-all duration-700 group-hover:brightness-110 group-hover:contrast-110"
                    />
                    
                    <div className="absolute inset-0 bg-gradient-to-t from-mg-yellow/10 via-transparent to-mg-yellow/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  </div>
                  
                  <div className="space-y-8">
                    <h2 className="text-4xl font-bold text-mg-yellow group-hover:text-yellow-400 transition-colors duration-300 group-hover:drop-shadow-[0_0_8px_rgba(230,178,0,0.8)]">
                      CANTO
                    </h2>
                    
                    <p className="text-xl text-gray-300 leading-relaxed">
                      Tablă Click Canto oferă soluții moderne de acoperire cu sistem de fixare invizibil, 
                      combinând funcționalitatea superioară cu aspectul estetic elegant.
                    </p>
                    
                    <div className="space-y-6">
                      <h3 className="text-2xl font-semibold text-mg-yellow">Sistem Click Inovator:</h3>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-3">
                          <h4 className="font-semibold text-gray-200">Avantaje tehnice:</h4>
                          <ul className="space-y-2 text-gray-300">
                            <li className="flex items-center space-x-3">
                              <i className="fas fa-mouse-pointer text-mg-yellow"></i>
                              <span>Sistem click inovator</span>
                            </li>
                            <li className="flex items-center space-x-3">
                              <i className="fas fa-eye-slash text-mg-yellow"></i>
                              <span>Fixare invizibilă</span>
                            </li>
                            <li className="flex items-center space-x-3">
                              <i className="fas fa-bolt text-mg-yellow"></i>
                              <span>Montaj rapid și eficient</span>
                            </li>
                            <li className="flex items-center space-x-3">
                              <i className="fas fa-water text-mg-yellow"></i>
                              <span>Etanșeitate perfectă</span>
                            </li>
                          </ul>
                        </div>
                        
                        <div className="space-y-3">
                          <h4 className="font-semibold text-gray-200">Caracteristici premium:</h4>
                          <ul className="space-y-2 text-gray-300">
                            <li className="flex items-center space-x-3">
                              <i className="fas fa-palette text-mg-yellow"></i>
                              <span>Design contemporan</span>
                            </li>
                            <li className="flex items-center space-x-3">
                              <i className="fas fa-shield-alt text-mg-yellow"></i>
                              <span>Rezistență superioară</span>
                            </li>
                            <li className="flex items-center space-x-3">
                              <i className="fas fa-recycle text-mg-yellow"></i>
                              <span>Material ecologic</span>
                            </li>
                            <li className="flex items-center space-x-3">
                              <i className="fas fa-medal text-mg-yellow"></i>
                              <span>Garanție extinsă 20 ani</span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-mg-black/50 rounded-lg p-6">
                      <h4 className="text-lg font-semibold text-mg-yellow mb-3">Specificații tehnice:</h4>
                      <div className="grid grid-cols-2 gap-4 text-sm text-gray-300">
                        <div>
                          <span className="text-gray-400">Lungime utilă:</span>
                          <span className="ml-2 text-white">6000 mm</span>
                        </div>
                        <div>
                          <span className="text-gray-400">Lățime utilă:</span>
                          <span className="ml-2 text-white">333 mm</span>
                        </div>
                        <div>
                          <span className="text-gray-400">Grosime:</span>
                          <span className="ml-2 text-white">0.6 mm</span>
                        </div>
                        <div>
                          <span className="text-gray-400">Material:</span>
                          <span className="ml-2 text-white">Oțel galvanizat</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="pt-6">
                      <EnhancedButton
                        variant="primary"
                        size="lg"
                        icon="fas fa-calculator"
                        className="px-8 group-hover:scale-105 transition-transform duration-300"
                      >
                        CALCULEAZĂ NECESARUL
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