import { motion } from "framer-motion";
import { useScrollReveal } from "../hooks/useScrollReveal";

const benefits = [
  {
    icon: "fas fa-shield-alt",
    title: "Rezistent la intemperii",
    description: "Materiale de cea mai înaltă calitate care rezistă la toate condițiile meteorologice."
  },
  {
    icon: "fas fa-cogs",
    title: "Soluție modernă personalizabilă",
    description: "Produse adaptate nevoilor specifice ale fiecărui client și proiect."
  },
  {
    icon: "fas fa-credit-card",
    title: "Sistem de plată în rate",
    description: "Opțiuni flexibile de plată pentru a face produsele accesibile tuturor."
  },
  {
    icon: "fas fa-tools",
    title: "Montare rapidă și ușoară",
    description: "Echipă specializată pentru montaj profesional și eficient."
  }
];

export default function MissionStatement() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="py-20 bg-mg-black">
      <div className="container mx-auto px-4">
        <motion.div 
          ref={ref}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <blockquote className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-8 italic leading-relaxed">
            "Scopul nostru este de a aduce în întâmpinarea clienților noștri cele mai bune soluții pentru locuința lor"
          </blockquote>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div 
              key={index}
              className="text-center bg-mg-gray p-8 rounded-xl hover:scale-105 hover:shadow-2xl transition-all duration-300"
              initial={{ opacity: 0, y: 50 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
            >
              <div className="w-16 h-16 bg-mg-yellow rounded-full flex items-center justify-center mx-auto mb-4">
                <i className={`${benefit.icon} text-mg-black text-2xl`}></i>
              </div>
              <h3 className="text-xl font-bold text-mg-yellow mb-3">{benefit.title}</h3>
              <p className="text-gray-300">{benefit.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
