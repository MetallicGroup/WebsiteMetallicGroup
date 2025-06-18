import { motion } from "framer-motion";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { EnhancedButton } from "./ui/enhanced-button";
import { useState, useEffect } from "react";
import mx15DuoImg from "@assets/MX_15_DUO-3005_Lupa-3-2048x2048_1750230461821.webp";
import mx25DuoImg from "@assets/MX_25_DUO-8004_Lupa-3-2048x2048 (2)_1750230461830.webp";
import mx60DuoImg from "@assets/MX_60_DUO-1015_Lupa_64407569-2048x2048_1750230461831.webp";
import mx15Img from "@assets/MX_15-7001_Lupa2-1-2048x2048_1750230472688.webp";
import mx25Img from "@assets/MX_25-8017_Lupa-2-2048x2048_1750230472698.webp";
import mx60Img from "@assets/MX_60-3005_Lupa2_64406257-1-2048x2048_1750230472699.webp";
import mx75Img from "@assets/MX_75-5008_Lupa_64402631-1-2048x2048_1750230472699.webp";
import mx150Img from "@assets/MX_150-6020_Lupa_64404233-1-2048x2048_1750230472699.webp";

const fencingModels = [
  {
    id: "mx15-duo",
    name: "MX 15 DUO",
    image: mx15DuoImg
  },
  {
    id: "mx25-duo", 
    name: "MX 25 DUO",
    image: mx25DuoImg
  },
  {
    id: "mx60-duo",
    name: "MX 60 DUO", 
    image: mx60DuoImg
  },
  {
    id: "mx15",
    name: "MX 15",
    image: mx15Img
  },
  {
    id: "mx25",
    name: "MX 25",
    image: mx25Img
  },
  {
    id: "mx60",
    name: "MX 60",
    image: mx60Img
  },
  {
    id: "mx75",
    name: "MX 75",
    image: mx75Img
  },
  {
    id: "mx150",
    name: "MX 150",
    image: mx150Img
  }
];

// Create extended array for infinite loop effect
const createExtendedArray = (arr: typeof fencingModels) => {
  return [...arr, ...arr, ...arr];
};

export default function MetalFencing() {
  const { ref, isVisible } = useScrollReveal();
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-scroll every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => prev + 1);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => prev + 1);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => prev - 1);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <section id="garduri" className="py-20 bg-mg-gray">
      <div className="container mx-auto px-4">
        <motion.div 
          ref={ref}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            <span className="text-mg-yellow">GARDURI METALICE</span> PREMIUM
          </h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Descoperă gama noastră completă de garduri metalice de înaltă calitate, proiectate pentru 
            durabilitate excepțională și aspect modern. Fiecare model oferă protecție superioară și 
            design elegant pentru proprietatea ta.
          </p>
        </motion.div>

        {/* Carousel */}
        <div className="relative max-w-6xl mx-auto">
          <div className="overflow-hidden rounded-2xl bg-mg-black shadow-2xl">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {fencingModels.map((model, index) => (
                <div key={model.id} className="w-full flex-shrink-0">
                  <div className="flex flex-col lg:flex-row items-center min-h-[500px]">
                    {/* Image */}
                    <div className="lg:w-1/2 p-8">
                      <motion.img 
                        src={model.image} 
                        alt={model.name}
                        className="w-full h-80 object-contain rounded-xl"
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.6 }}
                      />
                    </div>
                    
                    {/* Content */}
                    <div className="lg:w-1/2 p-8 text-center lg:text-left">
                      <motion.h3 
                        className="text-4xl font-bold text-mg-yellow mb-4"
                        initial={{ x: 50, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                      >
                        {model.name}
                      </motion.h3>
                      
                      <motion.p 
                        className="text-xl text-gray-300 mb-8 leading-relaxed"
                        initial={{ x: 50, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                      >
                        Gard metalic de înaltă calitate cu design modern și durabilitate excepțională. 
                        Ideal pentru protecția și delimitarea proprietății tale.
                      </motion.p>

                      <motion.div
                        initial={{ x: 50, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                      >
                        <EnhancedButton
                          variant="primary"
                          size="lg"
                          icon="fas fa-info-circle"
                          className="px-8"
                        >
                          VEZI DETALII
                        </EnhancedButton>
                      </motion.div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-mg-yellow/90 hover:bg-mg-yellow text-mg-black p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
          >
            <i className="fas fa-chevron-left text-xl"></i>
          </button>
          
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-mg-yellow/90 hover:bg-mg-yellow text-mg-black p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
          >
            <i className="fas fa-chevron-right text-xl"></i>
          </button>

          {/* Dots Navigation */}
          <div className="flex justify-center mt-8 space-x-3">
            {fencingModels.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-4 h-4 rounded-full transition-all duration-300 ${
                  index === currentSlide 
                    ? 'bg-mg-yellow scale-125' 
                    : 'bg-gray-500 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}