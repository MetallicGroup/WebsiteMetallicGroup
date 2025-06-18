import { motion } from "framer-motion";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { EnhancedButton } from "../components/ui/enhanced-button";
import { useState, useEffect } from "react";
import { Link } from "wouter";
import Header from "../components/Header";
import Footer from "../components/Footer";
import mc75Image1 from "@assets/75_1750239121544.webp";
import mc75Image2 from "@assets/MX_75-5008_D__1750239121585.webp";
import mc75Image3 from "@assets/MX_75-5008_D2_1750239121586.webp";
import mc75Image4 from "@assets/MX_75-5008_S_Fata_64402631_1750239121587.webp";
import mc105Image1 from "@assets/MX_150-6020_Lupa_64404233_1750239295983.webp";
import mc105Image2 from "@assets/MX_150-6020_D_64404160_1750239295998.webp";
import mc105Image3 from "@assets/MX_150-6020_D2_64404160_1750239295998.webp";
import mc105Image4 from "@assets/MX_150-6020_S_Fata_64404160_1750239295998.webp";

const mc75CarouselImages = [
  mc75Image1,
  mc75Image2,
  mc75Image3,
  mc75Image4
];

const mc105CarouselImages = [
  mc105Image1,
  mc105Image2,
  mc105Image3,
  mc105Image4
];

const casetatModels = [
  {
    id: 1,
    name: "MC 75 Casetat",
    images: mc75CarouselImages,
    description: "MC 75 Casetat combină eleganța și durabilitatea, oferind o soluție de protecție și intimitate de înaltă calitate. Fabricat din oțel DX51D, certificat CE, acest gard este rezistent la coroziune și decolorare. Sistemul de lamele casetate și clemele de rigidizare asigură un montaj rapid și eficient. Disponibil în 24 de culori RAL, acest gard oferă o durată de viață de până la 60 de ani.",
    subtitle: "Gard metalic tip jaluzea"
  },
  {
    id: 2,
    name: "MC 105 Casetat", 
    images: mc105CarouselImages,
    description: "MC 105 Casetat aduce un design robust și durabil, ideal pentru cei care doresc un gard cu protecție și estetică superioară. Fabricat din materiale premium cu certificare europeană, acest model oferă rezistență maximă și aspect elegant pentru orice tip de proprietate.",
    subtitle: "Gard metalic tip jaluzea"
  }
];

export default function GarduriCasetat() {
  const { ref, isVisible } = useScrollReveal();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [currentImageIndex105, setCurrentImageIndex105] = useState(0);

  // Auto-carousel for MC 75 images every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        (prevIndex + 1) % mc75CarouselImages.length
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Auto-carousel for MC 105 images every 5 seconds (slightly offset)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex105((prevIndex) => 
        (prevIndex + 1) % mc105CarouselImages.length
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-mg-black text-white min-h-screen">
      <Header />
      
      {/* Hero Section - MC 75 Casetat */}
      <section className="pt-32 pb-20 bg-mg-black relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div>
                <p className="text-white text-lg mb-2">{casetatModels[0].subtitle}</p>
                <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                  MODEL – <span className="text-mg-yellow">{casetatModels[0].name}</span>
                </h1>
              </div>
              
              <div className="prose prose-lg max-w-none">
                <p className="text-xl leading-relaxed">
                  <span className="text-mg-yellow font-semibold">MC 75 Casetat</span>
                  <span className="text-white"> combină eleganța și durabilitatea, oferind o soluție de protecție și intimitate de înaltă calitate. Fabricat din oțel DX51D, certificat CE, acest gard este rezistent la coroziune și decolorare. Sistemul de lamele casetate și clemele de rigidizare asigură un montaj rapid și eficient. Disponibil în 24 de culori RAL, acest gard oferă o durată de viață de până la 60 de ani.</span>
                </p>
              </div>
              
              <div className="pt-6">
                <Link href="/gard-mc-75">
                  <EnhancedButton
                    variant="primary"
                    size="lg"
                    icon="fas fa-eye"
                    className="px-8"
                  >
                    VEZI MODEL
                  </EnhancedButton>
                </Link>
              </div>
            </motion.div>
            
            {/* Image Carousel */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="relative overflow-hidden rounded-2xl">
                <motion.img 
                  key={currentImageIndex}
                  src={mc75CarouselImages[currentImageIndex]} 
                  alt={`MC 75 Casetat - Imagine ${currentImageIndex + 1}`}
                  className="w-full h-[600px] object-contain"
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.8 }}
                />
                
                {/* Carousel Indicators */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                  {mc75CarouselImages.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        index === currentImageIndex 
                          ? 'bg-mg-yellow scale-125' 
                          : 'bg-white/50 hover:bg-white/70'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Second Section - MC 105 Casetat */}
      <section className="py-20 bg-[#1a1a1a] relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="relative overflow-hidden rounded-2xl">
                <motion.img 
                  key={currentImageIndex105}
                  src={mc105CarouselImages[currentImageIndex105]} 
                  alt={`MC 105 Casetat - Imagine ${currentImageIndex105 + 1}`}
                  className="w-full h-[600px] object-contain"
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.8 }}
                />
                
                {/* Carousel Indicators */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                  {mc105CarouselImages.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex105(index)}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        index === currentImageIndex105 
                          ? 'bg-mg-yellow scale-125' 
                          : 'bg-white/50 hover:bg-white/70'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
            
            {/* Content */}
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div>
                <p className="text-white text-lg mb-2">{casetatModels[1].subtitle}</p>
                <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
                  MODEL – <span className="text-mg-yellow">{casetatModels[1].name}</span>
                </h2>
              </div>
              
              <div className="prose prose-lg max-w-none">
                <p className="text-xl leading-relaxed">
                  <span className="text-mg-yellow font-semibold">MC 105 Casetat</span>
                  <span className="text-white"> aduce un design robust și durabil, ideal pentru cei care doresc un gard cu protecție și estetică superioară. Fabricat din materiale premium cu certificare europeană, acest model oferă rezistență maximă și aspect elegant pentru orice tip de proprietate.</span>
                </p>
              </div>
              
              <div className="pt-6">
                <Link href="/gard-mc-105">
                  <EnhancedButton
                    variant="primary"
                    size="lg"
                    icon="fas fa-eye"
                    className="px-8"
                  >
                    VEZI MODEL
                  </EnhancedButton>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-mg-black relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              {/* CTA Content */}
              <motion.div
                className="space-y-8"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <motion.h2 
                  className="text-4xl md:text-5xl font-bold text-mg-yellow leading-tight"
                  whileInView={{
                    backgroundPosition: ["0%", "100%"],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    repeatType: "reverse"
                  }}
                  style={{
                    background: "linear-gradient(45deg, #e6b200, #ffd700, #e6b200)",
                    backgroundSize: "300% 300%",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  GATA DE SCHIMBARE? TRANSFORMAȚI-VĂ CASA ÎNTR-UN CĂMIN SIGUR ȘI DURABIL CU METALLIC GROUP
                </motion.h2>
                
                <p className="text-xl text-white leading-relaxed">
                  Știm că locuința dvs. este mai mult decât o casă - este locul unde vă creați amintirile cele mai prețioase. 
                  De aceea, fiecare proiect pe care îl realizăm este gândit cu atenția la detalii și calitatea care definesc standardele noastre.
                </p>
              </motion.div>

              {/* Contact Form */}
              <motion.div
                className="bg-mg-gray/30 rounded-2xl p-8"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <input 
                      type="text" 
                      placeholder="Nume" 
                      className="w-full p-4 bg-mg-black text-white border border-mg-yellow/30 rounded-lg focus:border-mg-yellow focus:outline-none"
                      required
                    />
                    <input 
                      type="email" 
                      placeholder="Email" 
                      className="w-full p-4 bg-mg-black text-white border border-mg-yellow/30 rounded-lg focus:border-mg-yellow focus:outline-none"
                      required
                    />
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <input 
                      type="tel" 
                      placeholder="Telefon" 
                      className="w-full p-4 bg-mg-black text-white border border-mg-yellow/30 rounded-lg focus:border-mg-yellow focus:outline-none"
                      required
                    />
                    <input 
                      type="text" 
                      placeholder="Județ" 
                      className="w-full p-4 bg-mg-black text-white border border-mg-yellow/30 rounded-lg focus:border-mg-yellow focus:outline-none"
                    />
                  </div>
                  <textarea 
                    placeholder="Mesajul dumneavoastră..." 
                    rows={5}
                    className="w-full p-4 bg-mg-black text-white border border-mg-yellow/30 rounded-lg focus:border-mg-yellow focus:outline-none resize-none"
                    required
                  ></textarea>
                  <div className="flex items-start space-x-3">
                    <input 
                      type="checkbox" 
                      id="terms" 
                      className="mt-1 w-5 h-5 text-mg-yellow border-mg-yellow/30 rounded focus:ring-mg-yellow"
                      required
                    />
                    <label htmlFor="terms" className="text-sm text-gray-300">
                      Sunt de acord cu Termenii și Condițiile și cu prelucrarea datelor personale în conformitate cu Politica de Confidențialitate.
                    </label>
                  </div>
                  <button 
                    type="submit"
                    className="w-full bg-mg-yellow text-mg-black py-4 rounded-lg text-lg font-bold hover:bg-yellow-300 hover:scale-105 transition-all duration-300"
                  >
                    TRIMITE
                  </button>
                </form>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}