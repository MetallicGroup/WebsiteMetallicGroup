import { motion } from "framer-motion";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { EnhancedButton } from "./ui/enhanced-button";
import { useState, useEffect } from "react";
import briliantImage from "@assets/BRILIANT_24354966-1_1750235384716.webp";
import dailySmartImage from "@assets/daily smart_1750235384722.webp";
import nobelSmartImage from "@assets/nobel smart_1750235384723.webp";
import nobelImage from "@assets/nobel_1750235384723.webp";

const roofingModels = [
  {
    id: 1,
    name: "BRILIANT",
    image: briliantImage
  },
  {
    id: 2,
    name: "DAILY SMART",
    image: dailySmartImage
  },
  {
    id: 3,
    name: "NOBEL SMART",
    image: nobelSmartImage
  },
  {
    id: 4,
    name: "NOBEL",
    image: nobelImage
  }
];

const nonRefundableAdvanceNotice =
  "Produsele sunt realizate exclusiv pe bază de comandă. Din acest motiv, avansul achitat pentru aceste produse nu este returnabil după plasarea comenzii, conform OUG 34/2014, Art. 16, litera C. Excepție: avansul poate fi returnat doar în cazul în care produsul prezintă defecte, este deteriorat sau nu corespunde specificațiilor din cauza noastră. În aceste situații, produsul poate fi înlocuit. După confirmarea comenzii, avansul nu se restituie, deoarece produsele nu sunt disponibile în stoc și sunt realizate special pentru fiecare client. Pentru orice problemă apărută, oferim suport printr-o procedură de retur și soluționare, însă avansul nu se rambursează.";

export default function MetalRoofing() {
  const { ref, isVisible } = useScrollReveal();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Create extended array for infinite loop
  const extendedModels = [...roofingModels, ...roofingModels, ...roofingModels];
  const totalSlides = roofingModels.length;

  // Auto-scroll every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 5000);

    return () => clearInterval(interval);
  }, [currentSlide]);

  const handleNext = () => {
    if (isTransitioning) return;
    
    setCurrentSlide(prev => prev + 1);
    
    // Reset to beginning for infinite loop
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
    <section id="tigla" className="py-20 bg-mg-black">
      <div className="container mx-auto px-4">
        <motion.div 
          ref={ref}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-mg-yellow mb-6">ȚIGLĂ METALICĂ PREMIUM</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Soluții moderne de acoperire care combină durabilitatea metalului cu aspectul estetic 
            al țiglei tradiționale.
          </p>
        </motion.div>

        {/* Carousel Container */}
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
                          let sectionId = '';
                          if (model.name === 'BRILIANT') sectionId = 'briliant';
                          else if (model.name === 'DAILY SMART') sectionId = 'daily-smart';
                          else if (model.name === 'NOBEL SMART') sectionId = 'nobel-smart';
                          else if (model.name === 'NOBEL') sectionId = 'nobel';
                          
                          if (sectionId) {
                            window.location.href = `/tigla-${sectionId}`;
                          }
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

          {/* Dots Navigation */}
          <div className="flex justify-center mt-8 space-x-3">
            {roofingModels.map((_, index) => (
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

          <p className="mt-8 text-xs leading-relaxed text-gray-400">
            <span className="text-mg-yellow font-semibold mr-1">*</span>
            {nonRefundableAdvanceNotice}
          </p>
        </div>
      </div>
    </section>
  );
}
