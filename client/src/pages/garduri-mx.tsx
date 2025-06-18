import { motion } from "framer-motion";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { EnhancedButton } from "../components/ui/enhanced-button";
import { useState, useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

// MX 15 Images
import mx15Image1 from "@assets/MX_15-8017_Lupa2-2_1750240085656.webp";
import mx15Image2 from "@assets/MX_15-8017_S_Fata_00000-2_1750240085677.webp";
import mx15Image3 from "@assets/MX_15-8017_S_Spate_00000-2_1750240085677.webp";
import mx15Image4 from "@assets/MX_15-8017_D-3_1750240085678.webp";

// MX 25 Images  
import mx25Image1 from "@assets/MX_25-7016_Lupa2_64405856_1750240085678.webp";
import mx25Image2 from "@assets/MX_25-7016_S_Spate_64405856_1750240085678.webp";
import mx25Image3 from "@assets/MX_25-7016_S_Fata_64405856_1750240085678.webp";
import mx25Image4 from "@assets/MX_25-7016_D_64405856_1750240085678.webp";

// MX 60 Images
import mx60Image1 from "@assets/MX_60-3005_Lupa2_64406257_1750240085678.webp";
import mx60Image2 from "@assets/MX_60-3005_S_Fata_1750240085678.webp";
import mx60Image3 from "@assets/MX_60-3005_S_Spate_64406257_1750240085678.webp";
import mx60Image4 from "@assets/MX_60-3005_D_64406257_1750240085678.webp";

const mx15CarouselImages = [
  mx15Image1,
  mx15Image2,
  mx15Image3,
  mx15Image4
];

const mx25CarouselImages = [
  mx25Image1,
  mx25Image2,
  mx25Image3,
  mx25Image4
];

const mx60CarouselImages = [
  mx60Image1,
  mx60Image2,
  mx60Image3,
  mx60Image4
];

const mxModels = [
  {
    id: 1,
    name: "MX 15",
    images: mx15CarouselImages,
    description: "MX 15 reprezintă soluția ideală pentru cei care doresc un gard metalic modern și funcțional. Cu un design tip jaluzea ingenios și profile de înaltă calitate cu unghi de 15 grade, acest model oferă o combinație perfectă între estetică și funcționalitate. Sistemul permite o ventilație optimă menținând intimitatea dorită.",
    subtitle: "Gard metalic tip jaluzea"
  },
  {
    id: 2,
    name: "MX 25", 
    images: mx25CarouselImages,
    description: "MX 25 aduce un plus de intimitate și eleganță prin profilul său îmbunătățit cu unghi de 25 grade. Acest model combină durabilitatea excepțională cu un design sofisticat, oferind o soluție premium pentru protecția proprietății. Sistemul de jaluzele permite controlul perfect al luminii și aerului, oferind protecție sporită împotriva privirilor.",
    subtitle: "Gard metalic tip jaluzea"
  },
  {
    id: 3,
    name: "MX 60",
    images: mx60CarouselImages,
    description: "MX 60 este modelul de top din gama noastră, oferind cea mai înaltă rezistență și durabilitate. Cu profilul său cu unghi de 60 grade și construcția premium, acest gard oferă intimitate completă și protecție maximă. Designul sofisticat oferă control complet asupra intimității, reprezentând alegerea perfectă pentru cei care nu acceptă compromisuri.",
    subtitle: "Gard metalic tip jaluzea"
  }
];

export default function GarduriMX() {
  const { ref, isVisible } = useScrollReveal();
  const [currentImageIndex15, setCurrentImageIndex15] = useState(0);
  const [currentImageIndex25, setCurrentImageIndex25] = useState(0);
  const [currentImageIndex60, setCurrentImageIndex60] = useState(0);

  // Auto-carousel for MX 15 images every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex15((prevIndex) => 
        (prevIndex + 1) % mx15CarouselImages.length
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Auto-carousel for MX 25 images every 5 seconds (slightly offset)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex25((prevIndex) => 
        (prevIndex + 1) % mx25CarouselImages.length
      );
    }, 5200);

    return () => clearInterval(interval);
  }, []);

  // Auto-carousel for MX 60 images every 5 seconds (slightly offset)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex60((prevIndex) => 
        (prevIndex + 1) % mx60CarouselImages.length
      );
    }, 5400);

    return () => clearInterval(interval);
  }, []);

  const handleImageClick = (modelId: number, imageIndex: number) => {
    if (modelId === 1) {
      setCurrentImageIndex15(imageIndex);
    } else if (modelId === 2) {
      setCurrentImageIndex25(imageIndex);
    } else if (modelId === 3) {
      setCurrentImageIndex60(imageIndex);
    }
  };

  const getCurrentImageIndex = (modelId: number) => {
    if (modelId === 1) return currentImageIndex15;
    if (modelId === 2) return currentImageIndex25;
    if (modelId === 3) return currentImageIndex60;
    return 0;
  };

  return (
    <div className="bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center text-center bg-gradient-to-br from-mg-black via-gray-900 to-mg-black">
        <motion.div
          className="z-10 max-w-4xl mx-auto px-4"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1 
            className="text-5xl md:text-7xl font-bold text-white mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Garduri Metalice
            <span className="block text-mg-yellow">Gama MX</span>
          </motion.h1>
          <motion.p 
            className="text-xl md:text-2xl text-gray-300 mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Eleganță și funcționalitate în fiecare detaliu
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <EnhancedButton
              variant="primary"
              size="lg"
              onClick={() => document.getElementById('first-model')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Explorează Gama MX
            </EnhancedButton>
          </motion.div>
        </motion.div>
        
        {/* Geometric background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-mg-yellow/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-mg-yellow/5 rounded-full blur-3xl"></div>
        </div>
      </section>

      {/* Models Sections */}
      {mxModels.map((model, index) => (
        <section 
          key={model.id} 
          id={index === 0 ? 'first-model' : undefined}
          className={`py-24 ${index % 2 === 0 ? 'bg-mg-black' : 'bg-gray-800'}`}
        >
          <div className="container mx-auto px-4">
            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${
              index % 2 === 1 ? 'lg:flex-row-reverse' : ''
            }`}>
              
              {/* Content - Text Side */}
              <motion.div 
                className={`space-y-8 ${index % 2 === 1 ? 'lg:order-2' : 'lg:order-1'}`}
                ref={ref}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={isVisible ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <div>
                  <motion.h3 
                    className="text-mg-yellow text-lg font-semibold mb-2"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isVisible ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.3 }}
                  >
                    {model.subtitle}
                  </motion.h3>
                  <motion.h2 
                    className="text-4xl md:text-5xl font-bold text-white mb-6"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isVisible ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.4 }}
                  >
                    {model.name}
                  </motion.h2>
                  <motion.p 
                    className="text-gray-300 text-lg leading-relaxed"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isVisible ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.5 }}
                  >
                    {model.description}
                  </motion.p>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isVisible ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.6 }}
                >
                  <EnhancedButton
                    variant="outline"
                    size="lg"
                    onClick={() => document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' })}
                  >
                    Solicită Ofertă
                  </EnhancedButton>
                </motion.div>
              </motion.div>

              {/* Images Side - Carousel */}
              <motion.div 
                className={`${index % 2 === 1 ? 'lg:order-1' : 'lg:order-2'}`}
                initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
                animate={isVisible ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8 }}
              >
                <div className="relative group">
                  {/* Main Image Display */}
                  <div className="relative h-96 bg-gray-900 rounded-2xl overflow-hidden shadow-2xl">
                    <motion.img
                      key={getCurrentImageIndex(model.id)}
                      src={model.images[getCurrentImageIndex(model.id)]}
                      alt={`${model.name} - Imagine ${getCurrentImageIndex(model.id) + 1}`}
                      className="w-full h-full object-cover"
                      initial={{ opacity: 0, scale: 1.1 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5 }}
                    />
                    
                    {/* Overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                    
                    {/* Image counter */}
                    <div className="absolute top-4 right-4 bg-black/60 text-white px-3 py-1 rounded-full text-sm">
                      {getCurrentImageIndex(model.id) + 1} / {model.images.length}
                    </div>
                  </div>

                  {/* Thumbnail Navigation */}
                  <div className="flex justify-center mt-6 space-x-3">
                    {model.images.map((image, imageIndex) => (
                      <motion.button
                        key={imageIndex}
                        onClick={() => handleImageClick(model.id, imageIndex)}
                        className={`relative w-16 h-16 rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                          getCurrentImageIndex(model.id) === imageIndex 
                            ? 'border-mg-yellow scale-110 shadow-lg' 
                            : 'border-gray-600 hover:border-gray-400'
                        }`}
                        whileHover={{ scale: getCurrentImageIndex(model.id) === imageIndex ? 1.1 : 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <img
                          src={image}
                          alt={`${model.name} thumbnail ${imageIndex + 1}`}
                          className="w-full h-full object-cover"
                        />
                        <div className={`absolute inset-0 transition-opacity duration-300 ${
                          getCurrentImageIndex(model.id) === imageIndex 
                            ? 'bg-mg-yellow/20' 
                            : 'bg-black/40 hover:bg-black/20'
                        }`}></div>
                      </motion.button>
                    ))}
                  </div>
                </div>
              </motion.div>

            </div>
          </div>
        </section>
      ))}

      {/* CTA Section */}
      <section id="contact-form" className="py-24 bg-gradient-to-r from-mg-yellow to-yellow-500">
        <div className="container mx-auto px-4">
          <motion.div 
            className="max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-mg-black mb-6">
                Solicită o Ofertă Personalizată
              </h2>
              <p className="text-xl text-mg-black/80 max-w-2xl mx-auto">
                Completează formularul de mai jos și vei fi contactat în cel mai scurt timp pentru o consultație gratuită.
              </p>
            </div>
            
            <form className="bg-white p-8 md:p-12 rounded-2xl shadow-2xl">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="block text-mg-black font-semibold mb-3 text-lg">
                    Nume și Prenume *
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-mg-yellow focus:border-transparent transition-all duration-300 text-lg"
                    placeholder="Numele tău complet"
                    required
                  />
                </div>
                <div>
                  <label className="block text-mg-black font-semibold mb-3 text-lg">
                    Telefon *
                  </label>
                  <input
                    type="tel"
                    className="w-full px-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-mg-yellow focus:border-transparent transition-all duration-300 text-lg"
                    placeholder="0731 954 719"
                    required
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="block text-mg-black font-semibold mb-3 text-lg">
                    Email
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-mg-yellow focus:border-transparent transition-all duration-300 text-lg"
                    placeholder="adresa@email.ro"
                  />
                </div>
                <div>
                  <label className="block text-mg-black font-semibold mb-3 text-lg">
                    Localitatea
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-mg-yellow focus:border-transparent transition-all duration-300 text-lg"
                    placeholder="București"
                  />
                </div>
              </div>
              
              <div className="mb-8">
                <label className="block text-mg-black font-semibold mb-3 text-lg">
                  Mesaj
                </label>
                <textarea
                  rows={5}
                  className="w-full px-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-mg-yellow focus:border-transparent transition-all duration-300 text-lg resize-none"
                  placeholder="Descrie proiectul tău aici..."
                ></textarea>
              </div>
              
              <div className="mb-8">
                <label className="flex items-start">
                  <input
                    type="checkbox"
                    className="mr-4 h-5 w-5 text-mg-yellow focus:ring-mg-yellow border-gray-300 rounded mt-1"
                    required
                  />
                  <span className="text-mg-black/80 text-lg leading-relaxed">
                    Sunt de acord cu prelucrarea datelor personale în conformitate cu 
                    <a href="#" className="text-mg-yellow hover:underline font-semibold"> Termenii și Condițiile</a>
                  </span>
                </label>
              </div>
              
              <div className="text-center">
                <EnhancedButton
                  variant="primary"
                  size="lg"
                  className="px-12 py-4 text-xl"
                >
                  Trimite Cererea
                </EnhancedButton>
              </div>
            </form>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}