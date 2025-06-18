import { motion } from "framer-motion";
import { useScrollReveal } from "../hooks/useScrollReveal";

const partners = [
  { name: "CARETTA", subtitle: "Premium Fencing" },
  { name: "ROOFERS.RO", subtitle: "Roofing Solutions" },
  { name: "MONTATORI", subtitle: "Professional Install" },
  { name: "FAKRO", subtitle: "Windows & Doors", color: "text-blue-600" },
  { name: "VELUX", subtitle: "Roof Windows", color: "text-red-600" }
];

export default function Partnerships() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="py-20 relative bg-cover bg-center" style={{
      backgroundImage: "linear-gradient(rgba(0,0,0,0.8), rgba(0,0,0,0.8)), url('https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&q=80')"
    }}>
      <div className="container mx-auto px-4">
        <motion.div 
          ref={ref}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-mg-yellow mb-6">EXPLORAȚI GAMA NOASTRĂ VARIATĂ DE PRODUSE INOVATOARE</h2>
          <p className="text-xl text-white max-w-4xl mx-auto leading-relaxed">
            Țiglă metalică, garduri metalice, fațade casetate, tablă click și multe altele. 
            Descoperă soluțiile noastre complete pentru orice tip de proiect de construcție 
            și amenajare, toate realizate cu materiale de cea mai înaltă calitate.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center">
          {partners.map((partner, index) => (
            <motion.div 
              key={index}
              className="flex items-center justify-center p-6 bg-white rounded-xl hover:scale-110 transition-all duration-300 shadow-lg"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="text-center">
                <div className={`text-2xl md:text-3xl font-bold mb-2 ${partner.color || 'text-gray-800'}`}>
                  {partner.name}
                </div>
                <div className="text-sm text-gray-600">{partner.subtitle}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
