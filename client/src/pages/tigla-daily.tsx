import { motion } from "framer-motion";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { EnhancedButton } from "../components/ui/enhanced-button";
import Header from "../components/Header";
import Footer from "../components/Footer";

const dailyModel = {
  id: 1,
  name: "DAILY",
  image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80",
  description: "Țigla metalică Daily oferă soluții de acoperire durabile și estetice, perfecte pentru case moderne și tradiționale."
};

export default function TiglaDaily() {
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
              ȚIGLĂ METALICĂ DAILY
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Descoperiți țigla metalică Daily - soluția perfectă pentru acoperișuri 
              durabile și estetice cu aspect natural de țiglă.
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
                      src={dailyModel.image} 
                      alt={dailyModel.name}
                      className="w-full h-96 object-cover bg-transparent group-hover:scale-110 transition-all duration-700 group-hover:brightness-110 group-hover:contrast-110"
                    />
                    
                    <div className="absolute inset-0 bg-gradient-to-t from-mg-yellow/10 via-transparent to-mg-yellow/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  </div>
                  
                  <div className="space-y-8">
                    <h2 className="text-4xl font-bold text-mg-yellow group-hover:text-yellow-400 transition-colors duration-300 group-hover:drop-shadow-[0_0_8px_rgba(230,178,0,0.8)]">
                      ȚIGLĂ METALICĂ {dailyModel.name}
                    </h2>
                    
                    <p className="text-xl text-gray-300 leading-relaxed">
                      {dailyModel.description}
                    </p>
                    
                    <div className="space-y-6">
                      <h3 className="text-2xl font-semibold text-mg-yellow">Caracteristici tehnice:</h3>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-3">
                          <h4 className="font-semibold text-gray-200">Dimensiuni și specificații:</h4>
                          <ul className="space-y-2 text-gray-300">
                            <li className="flex items-center space-x-3">
                              <i className="fas fa-check text-mg-yellow"></i>
                              <span>Lungime: 1180 mm</span>
                            </li>
                            <li className="flex items-center space-x-3">
                              <i className="fas fa-check text-mg-yellow"></i>
                              <span>Lățime utilă: 1100 mm</span>
                            </li>
                            <li className="flex items-center space-x-3">
                              <i className="fas fa-check text-mg-yellow"></i>
                              <span>Grosime: 0.5 mm</span>
                            </li>
                            <li className="flex items-center space-x-3">
                              <i className="fas fa-check text-mg-yellow"></i>
                              <span>Greutate: 4.8 kg/mp</span>
                            </li>
                          </ul>
                        </div>
                        
                        <div className="space-y-3">
                          <h4 className="font-semibold text-gray-200">Avantaje principale:</h4>
                          <ul className="space-y-2 text-gray-300">
                            <li className="flex items-center space-x-3">
                              <i className="fas fa-star text-mg-yellow"></i>
                              <span>Aspect natural de țiglă</span>
                            </li>
                            <li className="flex items-center space-x-3">
                              <i className="fas fa-star text-mg-yellow"></i>
                              <span>Rezistență excepțională</span>
                            </li>
                            <li className="flex items-center space-x-3">
                              <i className="fas fa-star text-mg-yellow"></i>
                              <span>Montaj profesional</span>
                            </li>
                            <li className="flex items-center space-x-3">
                              <i className="fas fa-star text-mg-yellow"></i>
                              <span>Garanție extinsă</span>
                            </li>
                          </ul>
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
                        CALCULEAZĂ OFERTA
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