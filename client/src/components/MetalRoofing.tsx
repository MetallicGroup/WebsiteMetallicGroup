import { motion } from "framer-motion";
import { useScrollReveal } from "../hooks/useScrollReveal";

const roofingModels = [
  {
    name: "Daily Smart",
    description: "Țigla metalică Daily Smart oferă o soluție inteligentă pentru acoperișurile moderne, combinând aspectul clasic cu tehnologia avansată.",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80",
    features: [
      "Rezistență la coroziune și intemperii",
      "Izolație termică și fonică superioară",
      "Montaj rapid și eficient",
      "Garanție extinsă de 25 de ani"
    ]
  },
  {
    name: "Nobel",
    description: "Modelul Nobel reprezintă vârful tehnologiei în domeniul țiglei metalice, oferind performanțe excepționale și aspect premium.",
    image: "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80",
    features: [
      "Design elegant și sofisticat",
      "Tehnologie anti-condensare",
      "Sistem de fixare invizibil",
      "Certificări internaționale de calitate"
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
          <h2 className="text-4xl md:text-5xl font-bold text-mg-yellow mb-6">Țiglă Metalică și Tablă Click</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Soluții moderne de acoperire care combină durabilitatea metalului cu aspectul estetic 
            al țiglei tradiționale.
          </p>
        </motion.div>

        {roofingModels.map((model, index) => (
          <div key={index} className={`grid md:grid-cols-2 gap-12 items-center mb-16 ${index === 1 ? 'md:flex-row-reverse' : ''}`}>
            <motion.div
              className={index === 1 ? "md:order-2" : ""}
              initial={{ opacity: 0, x: index === 1 ? 50 : -50 }}
              animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: index === 1 ? 50 : -50 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              <img 
                src={model.image} 
                alt={`Țiglă Metalică ${model.name}`} 
                className="rounded-xl shadow-2xl w-full"
              />
            </motion.div>
            <motion.div
              className={index === 1 ? "md:order-1" : ""}
              initial={{ opacity: 0, x: index === 1 ? -50 : 50 }}
              animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: index === 1 ? -50 : 50 }}
              transition={{ duration: 0.8, delay: index * 0.2 + 0.2 }}
            >
              <h3 className="text-3xl font-bold text-mg-yellow mb-6">{model.name}</h3>
              <p className="text-gray-300 text-lg mb-6">{model.description}</p>
              <ul className="space-y-3 text-gray-300 mb-8">
                {model.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center">
                    <i className="fas fa-check-circle text-mg-yellow mr-3"></i>
                    {feature}
                  </li>
                ))}
              </ul>
              <button className="bg-mg-yellow text-mg-black px-8 py-4 rounded-lg font-bold hover:bg-yellow-300 hover:scale-105 transition-all duration-300">
                VEZI DETALII
              </button>
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
}
