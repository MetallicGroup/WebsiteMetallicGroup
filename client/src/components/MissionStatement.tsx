import { motion } from "framer-motion";
import { useScrollReveal } from "../hooks/useScrollReveal";

const benefits = [
  {
    icon: "fas fa-shield-alt",
    title: "Rezistent la Intemperii",
    description: "Materiale de cea mai înaltă calitate, testate pentru condiții meteorologice extreme."
  },
  {
    icon: "fas fa-tools",
    title: "Soluții Personalizabile",
    description: "Adaptăm fiecare proiect la nevoile și preferințele specifice ale clientului."
  },
  {
    icon: "fas fa-award",
    title: "Calitate Premium",
    description: "Certificări internaționale și standarde europene pentru toate produsele noastre."
  },
  {
    icon: "fas fa-handshake",
    title: "Servicii Complete",
    description: "De la consultanță și proiectare până la transport și montaj profesional."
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
          <h2 className="text-4xl md:text-5xl font-bold text-mg-yellow mb-6">De Ce Să Alegi Metallic Group?</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Suntem specialiști în furnizarea celor mai moderne soluții pentru garduri și acoperișuri metalice, 
            cu peste 14 ani de experiență în domeniu.
          </p>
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
