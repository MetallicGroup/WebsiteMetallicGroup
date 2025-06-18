import { motion } from "framer-motion";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { EnhancedButton } from "./ui/enhanced-button";

const tablaClickModels = [
  {
    id: "canto",
    name: "CANTO",
    description: "Tablă click Canto oferă soluții moderne de acoperire cu sistem de fixare invizibil și durabilitate excepțională.",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80",
    features: [
      "Sistem click inovator",
      "Montaj rapid și eficient",
      "Design contemporan",
      "Rezistență superioară"
    ]
  },
  {
    id: "canto-smart",
    name: "CANTO SMART",
    description: "Canto Smart reprezintă evoluția tablei click, integrând tehnologii avansate pentru performanțe de top.",
    image: "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80",
    features: [
      "Tehnologie Smart avansată",
      "Eficiență energetică maximă",
      "Design premium și elegant",
      "Calitate și inovație"
    ]
  }
];

export default function TablaClick() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="tabla" className="py-20 bg-mg-gray">
      <div className="container mx-auto px-4">
        <motion.div 
          ref={ref}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-mg-yellow mb-6">TABLĂ CLICK</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Soluții inovatoare de acoperire cu sistem click pentru montaj rapid și performanțe superioare.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {tablaClickModels.map((model, index) => (
            <motion.div 
              key={model.id}
              className="bg-mg-black rounded-xl overflow-hidden shadow-2xl hover:shadow-3xl hover:scale-105 transition-all duration-500"
              initial={{ opacity: 0, y: 50 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              <img 
                src={model.image} 
                alt={`Tablă Click ${model.name}`} 
                className="w-full h-64 object-cover"
              />
              <div className="p-8">
                <h3 className="text-2xl font-bold text-mg-yellow mb-4">{model.name}</h3>
                <p className="text-gray-300 mb-6">{model.description}</p>
                <ul className="text-sm text-gray-400 mb-8 space-y-2">
                  {model.features.map((feature, featureIndex) => (
                    <li key={featureIndex}>
                      <i className="fas fa-check text-mg-yellow mr-3"></i>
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