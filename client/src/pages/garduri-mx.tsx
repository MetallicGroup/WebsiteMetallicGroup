import { motion } from "framer-motion";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { EnhancedButton } from "../components/ui/enhanced-button";
import { useState, useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import mx15Image from "@assets/MX_15-7001_Lupa2-1-2048x2048_1750230472688.webp";
import mx25Image from "@assets/MX_25-8017_Lupa-2-2048x2048_1750230472698.webp";
import mx60Image from "@assets/MX_60-3005_Lupa2_64406257-1-2048x2048_1750230472699.webp";
import mx75Image from "@assets/MX_75-5008_Lupa_64402631-1-2048x2048_1750230472699.webp";
import mx150Image from "@assets/MX_150-6020_Lupa_64404233-1-2048x2048_1750230472699.webp";

const mxModels = [
  {
    id: 1,
    name: "MX 15",
    image: mx15Image,
    description: "Gard metalic MX 15 cu design clasic și rezistență excepțională pentru protecție de lungă durată."
  },
  {
    id: 2,
    name: "MX 25",
    image: mx25Image,
    description: "Soluție premium MX 25 pentru garduri metalice cu finisaj superior și durabilitate maximă."
  },
  {
    id: 3,
    name: "MX 60",
    image: mx60Image,
    description: "Gard metalic MX 60 - echilibrul perfect între funcționalitate și aspect estetic modern."
  },
  {
    id: 4,
    name: "MX 75",
    image: mx75Image,
    description: "Model MX 75 cu caracteristici avansate pentru cele mai exigente proiecte de împrejmuire."
  },
  {
    id: 5,
    name: "MX 150",
    image: mx150Image,
    description: "Gard metalic MX 150 - soluția de top pentru securitate maximă și design inovator."
  }
];

export default function GarduriMX() {
  const { ref, isVisible } = useScrollReveal();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const extendedModels = [...mxModels, ...mxModels, ...mxModels];
  const totalSlides = mxModels.length;

  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 5000);

    return () => clearInterval(interval);
  }, [currentSlide]);

  const handleNext = () => {
    if (isTransitioning) return;
    
    setCurrentSlide(prev => prev + 1);
    
    if (currentSlide >= totalSlides * 2 - 1) {
      setTimeout(() => {
        setIsTransitioning(true);
        setCurrentSlide(totalSlides);
        setTimeout(() => setIsTransitioning(false), 50);
      }, 500);
    }
  };

  const handlePrev = () => {
    if (isTransitioning) return;
    
    if (currentSlide <= 0) {
      setIsTransitioning(true);
      setCurrentSlide(totalSlides);
      setTimeout(() => {
        setIsTransitioning(false);
        setCurrentSlide(totalSlides - 1);
      }, 50);
    } else {
      setCurrentSlide(prev => prev - 1);
    }
  };

  const goToSlide = (index: number) => {
    if (isTransitioning) return;
    setCurrentSlide(totalSlides + index);
  };

  return (
    <div className="bg-mg-black text-white min-h-screen">
      <Header />
      
      <section className="pt-32 pb-20 bg-gradient-to-br from-mg-black via-mg-gray to-mg-black">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold text-mg-yellow mb-6">
              GARDURI METALICE MX
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Explorați gama completă MX - soluții profesionale pentru garduri metalice 
              cu tehnologie avansată și design superior.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-mg-black">
        <div className="container mx-auto px-4">
          <div className="relative max-w-6xl mx-auto">
            <div className="overflow-hidden rounded-xl">
              <div 
                className={`flex transition-transform duration-500 ease-in-out ${isTransitioning ? 'transition-none' : ''}`}
                style={{ transform: `translateX(-${currentSlide * (100/3)}%)` }}
              >
                {extendedModels.map((model, index) => (
                  <div key={`${model.id}-${index}`} className="w-1/3 flex-shrink-0 px-4">
                    <motion.div
                      className="group h-full relative"
                      whileHover={{ y: -8 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="absolute -inset-2 bg-gradient-to-r from-mg-yellow/20 via-mg-yellow/30 to-mg-yellow/20 rounded-xl opacity-0 group-hover:opacity-100 blur-xl transition-all duration-500"></div>
                      <div className="absolute -inset-1 bg-gradient-to-r from-mg-yellow/40 via-mg-yellow/50 to-mg-yellow/40 rounded-xl opacity-0 group-hover:opacity-100 blur-lg transition-all duration-500"></div>
                      
                      <div className="relative overflow-hidden rounded-xl mb-6 bg-mg-black/20 group-hover:bg-mg-black/40 transition-all duration-500">
                        <img 
                          src={model.image} 
                          alt={model.name}
                          className="w-full h-80 object-contain bg-transparent group-hover:scale-110 transition-all duration-700 group-hover:brightness-110 group-hover:contrast-110"
                        />
                        
                        <div className="absolute inset-0 bg-gradient-to-t from-mg-yellow/10 via-transparent to-mg-yellow/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      </div>
                      
                      <div className="text-center relative z-10">
                        <h3 className="text-2xl font-bold text-mg-yellow mb-4 group-hover:text-yellow-400 transition-colors duration-300 group-hover:drop-shadow-[0_0_8px_rgba(230,178,0,0.8)]">{model.name}</h3>
                        <p className="text-gray-300 mb-6 text-sm">{model.description}</p>
                        
                        <EnhancedButton
                          variant="primary"
                          size="md"
                          icon="fas fa-info-circle"
                          className="px-6 group-hover:scale-105 transition-transform duration-300"
                        >
                          VEZI DETALII
                        </EnhancedButton>
                      </div>
                    </motion.div>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={handlePrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-mg-yellow hover:bg-yellow-400 text-mg-black rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-300 z-10"
            >
              <i className="fas fa-chevron-left text-xl"></i>
            </button>
            
            <button
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-mg-yellow hover:bg-yellow-400 text-mg-black rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-300 z-10"
            >
              <i className="fas fa-chevron-right text-xl"></i>
            </button>

            <div className="flex justify-center mt-8 space-x-3">
              {mxModels.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    (currentSlide % totalSlides) === index 
                      ? 'bg-mg-yellow scale-125' 
                      : 'bg-gray-500 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}