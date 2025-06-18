import { motion } from "framer-motion";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { EnhancedButton } from "./ui/enhanced-button";

const fencingModels = [
  {
    id: "mx15-duo",
    name: "MX 15 DUO",
    description: "Gard metalic tip jaluzea cu sistem DUO pentru ventilație optimă și aspect modern.",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80",
    features: [
      "Sistem jaluzea DUO",
      "Ventilație naturală",
      "Design modern",
      "Montaj profesional"
    ]
  },
  {
    id: "mx25-duo",
    name: "MX 25 DUO",
    description: "Gard metalic premium cu profil înalt și sistem de ventilație DUO pentru protecție completă.",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80",
    features: [
      "Profil înalt 25mm",
      "Protecție maximă",
      "Sistem DUO avançat",
      "Durabilitate superioară"
    ]
  },
  {
    id: "mc105-casetat",
    name: "MC 105 Casetat",
    description: "Gard metalic cu profil casetat pentru aspect elegant și rezistență excepțională.",
    image: "https://images.unsplash.com/photo-1600585152220-90363fe7e115?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80",
    features: [
      "Profil casetat MC 105",
      "Aspect premium",
      "Rezistență ridicată",
      "Design elegant"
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
          <h2 className="text-4xl md:text-5xl font-bold text-mg-yellow mb-6">GARDURI METALICE</h2>
          <p className="text-xl text-white max-w-4xl mx-auto leading-relaxed">
            Gardurile metalice sunt o alegere populară pentru proprietățile rezidențiale și comerciale datorită 
            durabilității, siguranței și aspectului estetic modern pe care îl oferă. Aceste garduri nu doar că 
            oferă protecție și intimitate, dar contribuie și la creșterea valorii proprietății. Cu o varietate 
            de stiluri și finisaje disponibile, gardurile metalice se pot adapta perfect la orice tip de arhitectură 
            și preferințe estetice.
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
      </div>
    </section>
  );
}
