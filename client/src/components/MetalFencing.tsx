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

const nonRefundableAdvanceNotice =
  "Produsele sunt realizate exclusiv pe bază de comandă. Din acest motiv, avansul achitat pentru aceste produse nu este returnabil după plasarea comenzii, conform OUG 34/2014, Art. 16, litera C. Excepție: avansul poate fi returnat doar în cazul în care produsul prezintă defecte, este deteriorat sau nu corespunde specificațiilor din cauza noastră. În aceste situații, produsul poate fi înlocuit. După confirmarea comenzii, avansul nu se restituie, deoarece produsele nu sunt disponibile în stoc și sunt realizate special pentru fiecare client. Pentru orice problemă apărută, oferim suport printr-o procedură de retur și soluționare, însă avansul nu se rambursează.";

const getModelUrl = (id: string): string => {
  switch (id) {
    case "mx15-duo":
      return "/gard-mx-15-duo";
    case "mx25-duo":
      return "/gard-mx-25-duo";
    case "mx60-duo":
      return "/gard-mx-60-duo";
    case "mx15":
      return "/gard-mx-15";
    case "mx25":
      return "/gard-mx-25";
    case "mx60":
      return "/gard-mx-60";
    case "mx75":
      return "/gard-mc-75";
    case "mx150":
      return "/gard-mc-105";
    default:
      return "/garduri-mx";
  }
};

// Create extended array for infinite loop effect (desktop only)
const createExtendedArray = (arr: typeof fencingModels) => {
  return [...arr, ...arr, ...arr];
};

export default function MetalFencing() {
  const { ref, isVisible } = useScrollReveal();
  const [currentSlide, setCurrentSlide] = useState(fencingModels.length);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const extendedModels = createExtendedArray(fencingModels);

  // Auto-scroll every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Handle infinite loop transition
  useEffect(() => {
    if (currentSlide >= extendedModels.length - fencingModels.length) {
      const timer = setTimeout(() => {
        setIsTransitioning(true);
        setCurrentSlide(fencingModels.length);
        setTimeout(() => setIsTransitioning(false), 50);
      }, 500);
      return () => clearTimeout(timer);
    }
    if (currentSlide < fencingModels.length) {
      const timer = setTimeout(() => {
        setIsTransitioning(true);
        setCurrentSlide(extendedModels.length - fencingModels.length * 2);
        setTimeout(() => setIsTransitioning(false), 50);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [currentSlide, extendedModels.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => prev + 1);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => prev - 1);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index + fencingModels.length);
  };

  return (
    <section id="garduri" className="py-20 bg-mg-gray">
      <div id="mx" className="absolute -top-20"></div>
      <div id="duo" className="absolute -top-20"></div>
      <div id="casetat" className="absolute -top-20"></div>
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

        {/* Mobile layout: simple grid, fără carusel pentru a nu tăia butoanele */}
        <div className="md:hidden grid grid-cols-1 gap-6">
          {fencingModels.map((model) => (
            <div
              key={model.id}
              className="rounded-2xl bg-mg-black/40 border border-mg-yellow/30 overflow-hidden"
            >
              <div className="bg-mg-black/40">
                <img
                  src={model.image}
                  alt={model.name}
                  className="w-full h-60 object-contain"
                />
              </div>
              <div className="p-4 flex flex-col items-center gap-3">
                <h3 className="text-xl font-bold text-mg-yellow">
                  {model.name}
                  <span className="align-top text-xs ml-1">*</span>
                </h3>
                <EnhancedButton
                  variant="primary"
                  size="md"
                  icon="fas fa-info-circle"
                  className="w-full max-w-xs"
                  onClick={() => {
                    window.location.href = getModelUrl(model.id);
                  }}
                >
                  VEZI DETALII
                </EnhancedButton>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop carousel */}
        <div className="hidden md:block relative max-w-7xl mx-auto">
          <div className="overflow-hidden rounded-2xl">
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
                    {/* Glow effect on hover */}
                    <div className="absolute -inset-2 bg-gradient-to-r from-mg-yellow/20 via-mg-yellow/30 to-mg-yellow/20 rounded-xl opacity-0 group-hover:opacity-100 blur-xl transition-all duration-500"></div>
                    <div className="absolute -inset-1 bg-gradient-to-r from-mg-yellow/40 via-mg-yellow/50 to-mg-yellow/40 rounded-xl opacity-0 group-hover:opacity-100 blur-lg transition-all duration-500"></div>
                    
                    <div className="relative overflow-hidden rounded-xl mb-6 bg-mg-black/20 group-hover:bg-mg-black/40 transition-all duration-500">
                      <img 
                        src={model.image} 
                        alt={model.name}
                        className="w-full h-80 object-contain bg-transparent group-hover:scale-110 transition-all duration-700 group-hover:brightness-110 group-hover:contrast-110"
                      />
                      
                      {/* Inner glow on image */}
                      <div className="absolute inset-0 bg-gradient-to-t from-mg-yellow/10 via-transparent to-mg-yellow/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    </div>
                    
                    <div className="text-center relative z-10">
                      <h3 className="text-2xl font-bold text-mg-yellow mb-4 group-hover:text-yellow-400 transition-colors duration-300 group-hover:drop-shadow-[0_0_8px_rgba(230,178,0,0.8)]">
                        {model.name}
                        <span className="align-top text-sm ml-1">*</span>
                      </h3>
                      
                      <EnhancedButton
                        variant="primary"
                        size="md"
                        icon="fas fa-info-circle"
                        className="px-6 group-hover:scale-105 transition-transform duration-300"
                        onClick={() => {
                          window.location.href = getModelUrl(model.id);
                        }}
                      >
                        VEZI DETALII
                      </EnhancedButton>
                    </div>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-mg-yellow/90 hover:bg-mg-yellow text-mg-black p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 z-10"
          >
            <i className="fas fa-chevron-left text-xl"></i>
          </button>
          
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-mg-yellow/90 hover:bg-mg-yellow text-mg-black p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 z-10"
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
                  Math.floor((currentSlide - fencingModels.length) % fencingModels.length) === index
                    ? 'bg-mg-yellow scale-125' 
                    : 'bg-gray-500 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>

          <p className="mt-8 text-xs leading-relaxed text-gray-400">
            <span className="text-mg-yellow font-semibold mr-1">*</span>
            {nonRefundableAdvanceNotice}
          </p>
        </div>
      </div>
    </section>
  );
}