import { motion } from "framer-motion";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { EnhancedButton } from "../components/ui/enhanced-button";
import { useState, useEffect } from "react";
import { Link } from "wouter";
import Header from "../components/Header";
import Footer from "../components/Footer";
// MX 15 DUO Images
import mx15Image1 from "@assets/MX_15_DUO-3005_Lupa-2_1750239543607.webp";
import mx15Image2 from "@assets/MX_15_DUO-3005_D-2_1750239543627.webp";
import mx15Image3 from "@assets/MX_15_DUO-3005_S-2-2_1750239543628.webp";
import mx15Image4 from "@assets/MX_15_DUO-3005_S-3_1750239543628.webp";
// MX 25 DUO Images  
import mx25Image1 from "@assets/MX_25_DUO-8004_Lupa-2_1750239543628.webp";
import mx25Image2 from "@assets/MX_25_DUO-8004_D-2_1750239543628.webp";
import mx25Image3 from "@assets/MX_25_DUO-8004_S-1-1_1750239543628.webp";
import mx25Image4 from "@assets/MX_25_DUO-8004_S-2-2_1750239543628.webp";
// MX 60 DUO Images
import mx60Image1 from "@assets/MX_60_DUO-7016_Lupa-2_1750239543628.webp";
import mx60Image2 from "@assets/MX_60_DUO-7016_D-2_1750239543628.webp";
import mx60Image3 from "@assets/MX_60_DUO-7016_S-2_1750239543629.webp";
import mx60Image4 from "@assets/MX_60_DUO-7016_S2-2_1750239543628.webp";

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

const duoModels = [
  {
    id: 1,
    name: "MX 15 DUO",
    images: mx15CarouselImages,
    description: "MX 15 DUO reprezintă soluția ideală pentru cei care doresc un gard metalic modern și funcțional. Cu un design tip jaluzea ingenios și profile de înaltă calitate, acest model oferă o combinație perfectă între estetică și funcționalitate. Sistemul DUO permite reglarea nivelului de intimitate și ventilație, făcându-l perfect pentru orice tip de proprietate.",
    subtitle: "Gard metalic tip jaluzea"
  },
  {
    id: 2,
    name: "MX 25 DUO", 
    images: mx25CarouselImages,
    description: "MX 25 DUO aduce un plus de robustețe și eleganță prin profilul său îmbunătățit de 25mm. Acest model combină durabilitatea excepțională cu un design sofisticat, oferind o soluție premium pentru protecția proprietății. Sistemul dual de jaluzele permite controlul perfect al luminii și aerului, menținând în același timp intimitatea dorită.",
    subtitle: "Gard metalic tip jaluzea"
  },
  {
    id: 3,
    name: "MX 60 DUO",
    images: mx60CarouselImages,
    description: "MX 60 DUO este modelul de top din gama noastră, oferind cea mai înaltă rezistență și durabilitate. Cu profilul său masiv de 60mm și construcția heavy-duty, acest gard este perfect pentru aplicații comerciale și rezidențiale premium. Designul dual sofisticat oferă control complet asupra intimității și ventilației, reprezentând alegerea perfectă pentru cei care nu acceptă compromisuri.",
    subtitle: "Gard metalic tip jaluzea"
  }
];

export default function GarduriDuo() {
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

  return (
    <div className="bg-mg-black text-white min-h-screen">
      <Header />
      
      {/* Hero Section - MX 15 DUO */}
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
                <p className="text-white text-lg mb-2">{duoModels[0].subtitle}</p>
                <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                  MODEL – <span className="text-mg-yellow">{duoModels[0].name}</span>
                </h1>
              </div>
              
              <div className="prose prose-lg max-w-none">
                <p className="text-xl leading-relaxed">
                  <span className="text-mg-yellow font-semibold">MX 15 DUO</span>
                  <span className="text-white"> reprezintă soluția ideală pentru cei care doresc un gard metalic modern și funcțional. Cu un design tip jaluzea ingenios și profile de înaltă calitate, acest model oferă o combinație perfectă între estetică și funcționalitate. Sistemul DUO permite reglarea nivelului de intimitate și ventilație, făcându-l perfect pentru orice tip de proprietate.</span>
                </p>
              </div>
              
              <div className="pt-6">
                <Link href="/gard-mx-15-duo">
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
                  key={currentImageIndex15}
                  src={mx15CarouselImages[currentImageIndex15]} 
                  alt={`MX 15 DUO - Imagine ${currentImageIndex15 + 1}`}
                  className="w-full h-[600px] object-contain"
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.8 }}
                />
                
                {/* Carousel Indicators */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                  {mx15CarouselImages.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex15(index)}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        index === currentImageIndex15 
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

      {/* Second Section - MX 25 DUO */}
      <section className="py-20 bg-[#1a1a1a] relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Image Carousel */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="relative overflow-hidden rounded-2xl">
                <motion.img 
                  key={currentImageIndex25}
                  src={mx25CarouselImages[currentImageIndex25]} 
                  alt={`MX 25 DUO - Imagine ${currentImageIndex25 + 1}`}
                  className="w-full h-[600px] object-contain"
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.8 }}
                />
                
                {/* Carousel Indicators */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                  {mx25CarouselImages.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex25(index)}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        index === currentImageIndex25 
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
                <p className="text-white text-lg mb-2">{duoModels[1].subtitle}</p>
                <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
                  MODEL – <span className="text-mg-yellow">{duoModels[1].name}</span>
                </h2>
              </div>
              
              <div className="prose prose-lg max-w-none">
                <p className="text-xl leading-relaxed">
                  <span className="text-mg-yellow font-semibold">MX 25 DUO</span>
                  <span className="text-white"> aduce un plus de robustețe și eleganță prin profilul său îmbunătățit de 25mm. Acest model combină durabilitatea excepțională cu un design sofisticat, oferind o soluție premium pentru protecția proprietății. Sistemul dual de jaluzele permite controlul perfect al luminii și aerului, menținând în același timp intimitatea dorită.</span>
                </p>
              </div>
              
              <div className="pt-6">
                <Link href="/gard-mx-25-duo">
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

      {/* Third Section - MX 60 DUO */}
      <section className="py-20 bg-mg-black relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div>
                <p className="text-white text-lg mb-2">{duoModels[2].subtitle}</p>
                <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
                  MODEL – <span className="text-mg-yellow">{duoModels[2].name}</span>
                </h2>
              </div>
              
              <div className="prose prose-lg max-w-none">
                <p className="text-xl leading-relaxed">
                  <span className="text-mg-yellow font-semibold">MX 60 DUO</span>
                  <span className="text-white"> este modelul de top din gama noastră, oferind cea mai înaltă rezistență și durabilitate. Cu profilul său masiv de 60mm și construcția heavy-duty, acest gard este perfect pentru aplicații comerciale și rezidențiale premium. Designul dual sofisticat oferă control complet asupra intimității și ventilației, reprezentând alegerea perfectă pentru cei care nu acceptă compromisuri.</span>
                </p>
              </div>
              
              <div className="pt-6">
                <Link href="/gard-mx-60-duo">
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
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="relative overflow-hidden rounded-2xl">
                <motion.img 
                  key={currentImageIndex60}
                  src={mx60CarouselImages[currentImageIndex60]} 
                  alt={`MX 60 DUO - Imagine ${currentImageIndex60 + 1}`}
                  className="w-full h-[600px] object-contain"
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.8 }}
                />
                
                {/* Carousel Indicators */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                  {mx60CarouselImages.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex60(index)}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        index === currentImageIndex60 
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

      {/* CTA Section */}
      <section className="py-20 bg-[#1a1a1a] relative overflow-hidden">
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