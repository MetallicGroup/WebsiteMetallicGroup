import { motion } from "framer-motion";
import { useScrollReveal } from "../hooks/useScrollReveal";

const fencingModels = [
  {
    id: "casetate",
    name: "CASETATE",
    description: "Garduri metalice cu profil casetat, oferind o soluție robustă și estetică pentru orice tip de proprietate.",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80",
    features: [
      "Profil casetat rezistent",
      "Design modern și elegant",
      "Montaj rapid și eficient",
      "Rezistență superioară la intemperii"
    ]
  },
  {
    id: "duo",
    name: "DUO",
    description: "Garduri metalice tip jaluzea din gama DUO, combinând funcționalitatea cu aspectul estetic contemporan.",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80",
    features: [
      "Sistem tip jaluzea",
      "Ventilație optimă",
      "Aspect modern și discret",
      "Durabilitate excepțională"
    ]
  },
  {
    id: "mx",
    name: "MX",
    description: "Garduri metalice tip jaluzea din gama MX, soluția perfectă pentru intimitate și protecție completă.",
    image: "https://images.unsplash.com/photo-1600585152220-90363fe7e115?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80",
    features: [
      "Intimitate completă",
      "Protecție maximă",
      "Design premium",
      "Calitate superioară"
    ]
  }
];

export default function MetalFencing() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="garduri" className="py-20 bg-mg-gray">
      <div className="container mx-auto px-4">
        <motion.div 
          ref={ref}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-mg-yellow mb-6">Garduri Metalice</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Gardurile metalice sunt o alegere populară pentru proprietățile rezidențiale și comerciale 
            datorită durabilității, siguranței și aspectului estetic modern pe care îl oferă.
          </p>
        </motion.div>

        {/* 3D Carousel */}
        <div className="carousel-3d mb-16">
          <div className="grid md:grid-cols-3 gap-8">
            {fencingModels.map((model, index) => (
              <motion.div 
                key={model.id}
                className="carousel-item bg-mg-black rounded-xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500"
                initial={{ opacity: 0, y: 50 }}
                animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
              >
                <img 
                  src={model.image} 
                  alt={`${model.name} Gard Metalic`} 
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-mg-yellow mb-3">{model.name}</h3>
                  <p className="text-gray-300 mb-4">{model.description}</p>
                  <ul className="text-sm text-gray-400 mb-6 space-y-1">
                    {model.features.map((feature, featureIndex) => (
                      <li key={featureIndex}>
                        <i className="fas fa-check text-mg-yellow mr-2"></i>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <button className="w-full bg-mg-yellow text-mg-black py-3 rounded-lg font-bold hover:bg-yellow-300 hover:scale-105 transition-all duration-300">
                    VEZI DETALII
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
