import { motion } from "framer-motion";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { EnhancedButton } from "./ui/enhanced-button";

const roofingModels = [
  {
    id: "daily",
    name: "DAILY",
    description: "Țigla metalică Daily oferă soluții de acoperire durabile și estetice, perfecte pentru case moderne și tradiționale.",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80",
    features: [
      "Aspect natural de țiglă",
      "Rezistență excepțională",
      "Montaj profesional",
      "Garanție extinsă"
    ]
  },
  {
    id: "daily-smart",
    name: "DAILY SMART",
    description: "Țigla metalică Daily Smart combinează tehnologia avansată cu aspectul clasic pentru performanțe superioare.",
    image: "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80",
    features: [
      "Tehnologie Smart",
      "Eficiență energetică",
      "Design modern",
      "Calitate premium"
    ]
  },
  {
    id: "nobel",
    name: "NOBEL",
    description: "Gama Nobel reprezintă excelența în domeniul țiglei metalice, oferind cele mai înalte standarde de calitate.",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80",
    features: [
      "Design premium",
      "Calitate superioară",
      "Durabilitate maximă",
      "Aspect elegant"
    ]
  },
  {
    id: "nobel-smart",
    name: "NOBEL SMART",
    description: "Nobel Smart îmbină tehnologia de vârf cu designul premium pentru cele mai exigente proiecte de acoperire.",
    image: "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80",
    features: [
      "Tehnologie avansată",
      "Design de lux",
      "Performanțe excepționale",
      "Inovație constantă"
    ]
  }
];

export default function MetalRoofing() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="tigla" className="py-20 bg-mg-black">
      <div className="container mx-auto px-4">
        <motion.div 
          ref={ref}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-mg-yellow mb-6">ȚIGLĂ METALICĂ</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Soluții moderne de acoperire care combină durabilitatea metalului cu aspectul estetic 
            al țiglei tradiționale.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {roofingModels.map((model, index) => (
            <motion.div 
              key={model.id}
              className="bg-mg-gray rounded-xl overflow-hidden shadow-2xl hover:shadow-3xl hover:scale-105 transition-all duration-500"
              initial={{ opacity: 0, y: 50 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
            >
              <img 
                src={model.image} 
                alt={`Țiglă Metalică ${model.name}`} 
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold text-mg-yellow mb-3">{model.name}</h3>
                <p className="text-gray-300 text-sm mb-4">{model.description}</p>
                <ul className="text-xs text-gray-400 mb-6 space-y-1">
                  {model.features.map((feature, featureIndex) => (
                    <li key={featureIndex}>
                      <i className="fas fa-check text-mg-yellow mr-2"></i>
                      {feature}
                    </li>
                  ))}
                </ul>
                <EnhancedButton
                  variant="primary"
                  size="md"
                  className="w-full"
                  icon="fas fa-eye"
                >
                  VEZI DETALII
                </EnhancedButton>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
