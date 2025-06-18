import { motion } from "framer-motion";
import { useScrollReveal } from "../hooks/useScrollReveal";

const testimonials = [
  {
    name: "Alexandru Popescu",
    location: "Cluj-Napoca",
    text: "Super serioși și profesioniști! Am fost foarte mulțumit de calitatea gardului montat. Recomand cu încredere!",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100"
  },
  {
    name: "Maria Ionescu",
    location: "București",
    text: "Calitate excelentă și montaj impecabil. Țigla metalică arată fantastic și sunt foarte mulțumită de rezultat.",
    image: "https://images.unsplash.com/photo-1494790108755-2616b60bf88b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100"
  },
  {
    name: "Mihai Andreescu",
    location: "Timișoara",
    text: "Recomand cu încredere! Echipa foarte profesionistă, lucrare executată la timp și cu atenție la detalii.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100"
  }
];

export default function Testimonials() {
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
          <h2 className="text-4xl md:text-5xl font-bold text-mg-yellow mb-6">Ce Spun Clienții Noștri</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Satisfacția clienților noștri este cea mai bună dovadă a calității serviciilor pe care le oferim.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div 
              key={index}
              className="bg-mg-gray rounded-xl p-6 hover:scale-105 transition-all duration-300"
              initial={{ opacity: 0, y: 50 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              <div className="flex items-center mb-4">
                <div className="flex text-mg-yellow">
                  {[...Array(5)].map((_, i) => (
                    <i key={i} className="fas fa-star"></i>
                  ))}
                </div>
              </div>
              <p className="text-gray-300 mb-6 italic">"{testimonial.text}"</p>
              <div className="flex items-center">
                <img 
                  src={testimonial.image} 
                  alt={`${testimonial.name} testimonial`} 
                  className="w-12 h-12 rounded-full mr-4 object-cover"
                />
                <div>
                  <div className="font-bold text-mg-yellow">{testimonial.name}</div>
                  <div className="text-sm text-gray-400">{testimonial.location}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
