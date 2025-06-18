import { motion } from "framer-motion";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { EnhancedButton } from "../components/ui/enhanced-button";
import { useState, useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import carettaImage from "@assets/caretta_1750234313214.png";

const casetatModels = [
  {
    id: 1,
    name: "CARETTA",
    image: carettaImage,
    description: "Gard metalic tip casetat cu design modern și funcționalitate superioară.",
    height: "183 cm",
    width: "250 cm",
    material: "Oțel galvanizat și vopsit în câmp electrostatic",
    thickness: "0.75 mm",
    coating: "Poliester mat",
    resistance: "Clasa de coroziune C4-C5",
    warranty: "15 ani",
    colors: ["RAL 7016 - Gri antracit", "RAL 6005 - Verde", "RAL 8017 - Maro ciocolatiu", "RAL 9005 - Negru"],
    features: [
      "Design casetat elegant și modern",
      "Montaj rapid prin sistem de clipsare",
      "Rezistență superioară la intemperii",
      "Vopsea în câmp electrostatic pentru durabilitate maximă",
      "Structură robustă din oțel galvanizat",
      "Întreținere minimă necesară",
      "Garanție extinsă de 15 ani",
      "Certificat de conformitate CE"
    ]
  }
];

export default function GarduriCasetat() {
  const { ref, isVisible } = useScrollReveal();
  const [selectedModel, setSelectedModel] = useState(casetatModels[0]);

  return (
    <div className="bg-mg-black text-white min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-mg-black via-mg-gray to-mg-black">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold text-mg-yellow mb-6">
              GAMA CASETATE
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Garduri metalice tip casetat cu design modern și rezistență excepțională. 
              Soluția ideală pentru protecție și estetică contemporană.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Product Section */}
      <section className="py-20 bg-mg-black">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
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
                <div className="grid lg:grid-cols-2 gap-12 items-start p-12">
                  {/* Image Section */}
                  <div className="relative overflow-hidden rounded-xl bg-mg-black/20 group-hover:bg-mg-black/40 transition-all duration-500">
                    <img 
                      src={selectedModel.image} 
                      alt={selectedModel.name}
                      className="w-full h-[500px] object-contain bg-transparent group-hover:scale-110 transition-all duration-700 group-hover:brightness-110 group-hover:contrast-110"
                    />
                    
                    <div className="absolute inset-0 bg-gradient-to-t from-mg-yellow/10 via-transparent to-mg-yellow/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  </div>
                  
                  {/* Content Section */}
                  <div className="space-y-8">
                    <div>
                      <h2 className="text-4xl font-bold text-mg-yellow group-hover:text-yellow-400 transition-colors duration-300 group-hover:drop-shadow-[0_0_8px_rgba(230,178,0,0.8)] mb-4">
                        {selectedModel.name}
                      </h2>
                      
                      <p className="text-xl text-gray-300 leading-relaxed">
                        {selectedModel.description}
                      </p>
                    </div>

                    {/* Technical Specifications */}
                    <div className="bg-mg-black/50 rounded-lg p-6">
                      <h3 className="text-2xl font-semibold text-mg-yellow mb-6">Specificații Tehnice</h3>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-gray-400">Înălțime:</span>
                            <span className="text-white font-medium">{selectedModel.height}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-400">Lățime:</span>
                            <span className="text-white font-medium">{selectedModel.width}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-400">Grosime:</span>
                            <span className="text-white font-medium">{selectedModel.thickness}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-400">Garanție:</span>
                            <span className="text-white font-medium">{selectedModel.warranty}</span>
                          </div>
                        </div>
                        <div className="space-y-3">
                          <div>
                            <span className="text-gray-400 block mb-1">Material:</span>
                            <span className="text-white text-sm">{selectedModel.material}</span>
                          </div>
                          <div>
                            <span className="text-gray-400 block mb-1">Acoperire:</span>
                            <span className="text-white text-sm">{selectedModel.coating}</span>
                          </div>
                          <div>
                            <span className="text-gray-400 block mb-1">Rezistență:</span>
                            <span className="text-white text-sm">{selectedModel.resistance}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Colors Available */}
                    <div>
                      <h3 className="text-2xl font-semibold text-mg-yellow mb-4">Culori Disponibile</h3>
                      <div className="grid grid-cols-2 gap-2">
                        {selectedModel.colors.map((color, index) => (
                          <div key={index} className="bg-mg-black/30 rounded-lg p-3">
                            <span className="text-gray-300 text-sm">{color}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Features */}
                    <div>
                      <h3 className="text-2xl font-semibold text-mg-yellow mb-4">Avantaje și Caracteristici</h3>
                      <div className="grid md:grid-cols-2 gap-3">
                        {selectedModel.features.map((feature, index) => (
                          <div key={index} className="flex items-start space-x-3">
                            <i className="fas fa-check text-mg-yellow mt-1 flex-shrink-0"></i>
                            <span className="text-gray-300 text-sm">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-4 pt-6">
                      <EnhancedButton
                        variant="primary"
                        size="lg"
                        icon="fas fa-calculator"
                        className="px-8 group-hover:scale-105 transition-transform duration-300"
                      >
                        CALCULEAZĂ OFERTA
                      </EnhancedButton>
                      
                      <EnhancedButton
                        variant="outline"
                        size="lg"
                        icon="fas fa-download"
                        className="px-8"
                      >
                        DESCARCĂ CATALOG
                      </EnhancedButton>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Additional Information Section */}
      <section className="py-20 bg-mg-gray/20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-mg-yellow mb-6">De Ce Să Alegi Gama Casetate?</h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Gardurile metalice tip casetat oferă o combinație perfectă între funcționalitate și design modern.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: "fas fa-shield-alt",
                  title: "Rezistență Maximă",
                  description: "Structură robustă din oțel galvanizat cu tratament anticoroziune pentru durabilitate pe termen lung."
                },
                {
                  icon: "fas fa-paint-brush",
                  title: "Design Elegant",
                  description: "Aspect casetat modern care se integrează perfect în orice tip de arhitectură contemporană."
                },
                {
                  icon: "fas fa-tools",
                  title: "Montaj Rapid",
                  description: "Sistem de clipsare inovator care permite montaj rapid și eficient de către echipa noastră specializată."
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  className="bg-mg-black/50 rounded-xl p-8 text-center group hover:bg-mg-black/70 transition-colors duration-300"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                >
                  <div className="w-16 h-16 bg-mg-yellow rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                    <i className={`${item.icon} text-2xl text-mg-black`}></i>
                  </div>
                  <h3 className="text-xl font-bold text-mg-yellow mb-4">{item.title}</h3>
                  <p className="text-gray-300 leading-relaxed">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}