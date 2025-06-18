import { motion } from "framer-motion";
import { useScrollReveal } from "../hooks/useScrollReveal";

const services = [
  {
    icon: "fas fa-comments",
    title: "Consultanță",
    description: "Specialiștii noștri vă oferă consultanță gratuită pentru a identifica cea mai bună soluție pentru proiectul dumneavoastră.",
    features: [
      "Analiză tehnică detaliată",
      "Recomandări personalizate",
      "Estimare costuri"
    ]
  },
  {
    icon: "fas fa-truck",
    title: "Transport",
    description: "Asigurăm transportul rapid și sigur al materialelor direct la locația proiectului, cu echipament specializat.",
    features: [
      "Livrare în toată țara",
      "Echipament specializat",
      "Programe flexibile"
    ]
  },
  {
    icon: "fas fa-hard-hat",
    title: "Montaj",
    description: "Echipa noastră de montatori certificați realizează instalarea profesională, respectând cele mai înalte standarde de calitate.",
    features: [
      "Montatori certificați",
      "Echipament profesional",
      "Garanție montaj"
    ]
  }
];

export default function ProfessionalServices() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="py-20 bg-mg-gray">
      <div className="container mx-auto px-4">
        <motion.div 
          ref={ref}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-mg-yellow mb-6">Servicii Profesionale</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Oferim servicii complete de la consultanță inițială până la montajul final, 
            asigurând calitatea și profesionalismul în fiecare etapă.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              className="bg-mg-black rounded-xl p-8 hover:scale-105 hover:shadow-2xl transition-all duration-300"
              initial={{ opacity: 0, y: 50 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              <div className="w-16 h-16 bg-mg-yellow rounded-full flex items-center justify-center mb-6">
                <i className={`${service.icon} text-mg-black text-2xl`}></i>
              </div>
              <h3 className="text-2xl font-bold text-mg-yellow mb-4">{service.title}</h3>
              <p className="text-gray-300 mb-6">{service.description}</p>
              <ul className="space-y-2 text-sm text-gray-400">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex}>
                    <i className="fas fa-check text-mg-yellow mr-2"></i>
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
