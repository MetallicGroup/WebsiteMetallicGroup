import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { EnhancedButton } from "../components/ui/enhanced-button";
import Header from "../components/Header";
import Footer from "../components/Footer";
import dailyImage from "@assets/daily smart_1750235384722.webp";

// Imagini pentru carousel
const dailyImages = [
  dailyImage,
  dailyImage,
  dailyImage,
  dailyImage
];

export default function TiglaDaily() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const sectionRef = useRef(null);
  
  // Scroll animations pentru secțiunea principală
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });
  
  // Transform pentru animațiile de scroll
  const textX = useTransform(scrollYProgress, [0.2, 0.8], [0, -50]);
  const imageX = useTransform(scrollYProgress, [0.2, 0.8], [0, 50]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.7, 1, 1, 0.7]);

  // Auto-rotație carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === dailyImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-mg-black text-white min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-mg-black">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold text-mg-yellow mb-6">
              ȚIGLĂ METALICĂ DAILY
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Țigla metalică Daily oferă durabilitate și eleganță, fiind soluția perfectă pentru acoperișuri moderne și tradiționale. Cu aspect natural de țiglă și rezistență excepțională.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Secțiune Principală cu Carousel și Specificații */}
      <section ref={sectionRef} className="relative py-20 bg-mg-black">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              
              {/* Text Content - Left Side */}
              <motion.div
                className="space-y-8"
                style={{ x: textX, opacity }}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <div className="space-y-6">
                  <h2 className="text-4xl font-bold text-mg-yellow">
                    ȚIGLĂ METALICĂ DAILY
                  </h2>
                  
                  <div className="prose prose-lg max-w-none">
                    <p className="text-xl leading-relaxed">
                      <span className="text-mg-yellow font-semibold">Țigla metalică Daily</span>
                      <span className="text-white"> este un model cu profil jos, mentenanță ușoară și durată de viață de peste 50 de ani. Este un produs popular din portofoliul Metallic Group, oferind un raport excelent calitate-preț și contribuind la confortul locuinței dumneavoastră. Modelul Daily este o soluție elegantă și practică, ce se potrivește perfect cu o varietate de stiluri arhitecturale.</span>
                    </p>
                    <p className="text-xl leading-relaxed mt-4">
                      <span className="text-white">Alegând acest sistem, beneficiați de un acoperiș metalic de calitate, durabil și aspectuos, la un preț accesibil.</span>
                    </p>
                  </div>
                </div>


              </motion.div>
              
              {/* Image Carousel - Right Side */}
              <motion.div
                className="relative w-full max-w-full"
                style={{ x: imageX, opacity }}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <div className="relative overflow-hidden rounded-2xl bg-mg-gray/20 p-4 w-full">
                  <div className="relative h-80 lg:h-96 w-full overflow-hidden rounded-xl">
                    <img
                      src={dailyImages[currentImageIndex]}
                      alt="Țiglă Metalică Daily"
                      className="w-full h-full object-contain transition-opacity duration-500"
                    />
                    
                    {/* Overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-mg-black/20 via-transparent to-mg-black/20"></div>
                  </div>
                  
                  {/* Dots indicator */}
                  <div className="flex justify-center space-x-2 mt-4">
                    {dailyImages.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`w-3 h-3 rounded-full transition-all duration-300 ${
                          index === currentImageIndex 
                            ? 'bg-mg-yellow scale-125' 
                            : 'bg-mg-yellow/30 hover:bg-mg-yellow/60'
                        }`}
                      />
                    ))}
                  </div>
                </div>
                
                {/* Floating badge */}
                <div className="absolute -top-4 -right-4 bg-mg-yellow text-mg-black px-4 py-1 rounded-full font-bold text-xs transform rotate-12 shadow-lg">
                  GARANȚIE 15 ANI
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>



      <Footer />
    </div>
  );
}