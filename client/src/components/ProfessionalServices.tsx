import { motion } from "framer-motion";
import { useScrollReveal } from "../hooks/useScrollReveal";

const services = [
  {
    icon: "fas fa-comments",
    title: "Consultanță",
    description: "Oferim consultanță profesională pentru a vă ajuta să alegeți cele mai potrivite soluții pentru proiectul dumneavoastră.",
    features: [
      "Consultanță gratuită",
      "Experți în domeniu",
      "Soluții personalizate"
    ]
  },
  {
    icon: "fas fa-truck",
    title: "Transport gratuit",
    description: "Asigurăm transportul gratuit al produselor direct la locația dumneavoastră, cu echipament specializat.",
    features: [
      "Transport gratuit",
      "Livrare rapidă",
      "Manipulare sigură"
    ]
  },
  {
    icon: "fas fa-tools",
    title: "Montaj profesional",
    description: "Echipa noastră de specialiști realizează montajul profesional, garantând calitatea și durabilitatea instalației.",
    features: [
      "Montatori certificați",
      "Garanție montaj",
      "Echipament profesional"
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
