import { motion } from "framer-motion";
import { useScrollReveal } from "../hooks/useScrollReveal";
import carettaLogo from "@assets/caretta_1750234313214.png";
import veluxLogo from "@assets/Asset-27-1 (1)_1750234456476.png";
import fakroLogo from "@assets/Asset-24-1_1750234456501.png";
import roofersLogo from "@assets/Asset-26-1_1750234456502.png";
import montatoriLogo from "@assets/Asset-29-2_1750234456502.png";
import fenceBackground from "@assets/2f21f676-399a-4307-87bd-4fb26c7d42cb_1750234883266.png";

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
    <section className="py-20 relative bg-cover bg-center overflow-hidden">
      {/* Background with blur and opacity */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: `url(${fenceBackground})` }}
      />
      <div className="absolute inset-0 backdrop-blur-sm bg-black/60" />
      
      {/* Content */}
      <div className="relative z-10">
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

            <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center justify-items-center">
              <motion.div 
                className="flex items-center justify-center p-4 bg-transparent hover:scale-110 transition-all duration-300"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <img 
                  src={carettaLogo}
                  alt="Caretta"
                  className="max-w-[150px] w-full h-auto object-contain opacity-90 hover:opacity-100 transition-opacity duration-300"
                />
              </motion.div>

              <motion.div 
                className="flex items-center justify-center p-4 bg-transparent hover:scale-110 transition-all duration-300"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <img 
                  src={veluxLogo}
                  alt="Velux"
                  className="max-w-[150px] w-full h-auto object-contain opacity-90 hover:opacity-100 transition-opacity duration-300"
                />
              </motion.div>

              <motion.div 
                className="flex items-center justify-center p-4 bg-transparent hover:scale-110 transition-all duration-300"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <img 
                  src={fakroLogo}
                  alt="Fakro"
                  className="max-w-[150px] w-full h-auto object-contain opacity-90 hover:opacity-100 transition-opacity duration-300"
                />
              </motion.div>

              <motion.div 
                className="flex items-center justify-center p-4 bg-transparent hover:scale-110 transition-all duration-300"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <img 
                  src={roofersLogo}
                  alt="Roofers"
                  className="max-w-[150px] w-full h-auto object-contain opacity-90 hover:opacity-100 transition-opacity duration-300"
                />
              </motion.div>

              <motion.div 
                className="flex items-center justify-center p-4 bg-transparent hover:scale-110 transition-all duration-300"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                <img 
                  src={montatoriLogo}
                  alt="Montatori Acoperis"
                  className="max-w-[150px] w-full h-auto object-contain opacity-90 hover:opacity-100 transition-opacity duration-300"
                />
              </motion.div>
            </div>
          </div>
        </div>
    </section>
  );
}
