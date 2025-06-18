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

                {/* Specificații Tehnice */}
                <div className="bg-mg-gray/20 rounded-xl p-8 space-y-6">
                  <h3 className="text-2xl font-bold text-mg-yellow">Specificații Tehnice</h3>
                  
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-gray-200 text-lg">Dimensiuni:</h4>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center py-2 border-b border-mg-yellow/20">
                          <span className="text-gray-300">Lungime utilă:</span>
                          <span className="font-semibold text-mg-yellow">1180 mm</span>
                        </div>
                        <div className="flex justify-between items-center py-2 border-b border-mg-yellow/20">
                          <span className="text-gray-300">Lățime utilă:</span>
                          <span className="font-semibold text-mg-yellow">1100 mm</span>
                        </div>
                        <div className="flex justify-between items-center py-2 border-b border-mg-yellow/20">
                          <span className="text-gray-300">Grosime:</span>
                          <span className="font-semibold text-mg-yellow">0.5 mm</span>
                        </div>
                        <div className="flex justify-between items-center py-2">
                          <span className="text-gray-300">Greutate:</span>
                          <span className="font-semibold text-mg-yellow">4.8 kg/mp</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <h4 className="font-semibold text-gray-200 text-lg">Caracteristici:</h4>
                      <div className="space-y-3">
                        <div className="flex items-center space-x-3">
                          <i className="fas fa-check text-mg-yellow"></i>
                          <span className="text-gray-300">Aspect natural de țiglă</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <i className="fas fa-check text-mg-yellow"></i>
                          <span className="text-gray-300">Rezistență la intemperii</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <i className="fas fa-check text-mg-yellow"></i>
                          <span className="text-gray-300">Montaj rapid și eficient</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <i className="fas fa-check text-mg-yellow"></i>
                          <span className="text-gray-300">Garanție 15 ani</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <i className="fas fa-check text-mg-yellow"></i>
                          <span className="text-gray-300">Varietate de culori</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Avantaje */}
                <div className="space-y-6">
                  <h3 className="text-2xl font-bold text-mg-yellow">Avantaje Principale</h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-mg-gray/10 rounded-lg p-6 space-y-4">
                      <div className="flex items-center space-x-3">
                        <i className="fas fa-shield-alt text-mg-yellow text-2xl"></i>
                        <h4 className="font-semibold text-gray-200">Durabilitate</h4>
                      </div>
                      <p className="text-gray-300">Rezistență excepțională la coroziune și condiții meteorologice extreme.</p>
                    </div>
                    
                    <div className="bg-mg-gray/10 rounded-lg p-6 space-y-4">
                      <div className="flex items-center space-x-3">
                        <i className="fas fa-palette text-mg-yellow text-2xl"></i>
                        <h4 className="font-semibold text-gray-200">Design</h4>
                      </div>
                      <p className="text-gray-300">Aspect natural de țiglă cu multiple opțiuni de culoare și finisaj.</p>
                    </div>
                    
                    <div className="bg-mg-gray/10 rounded-lg p-6 space-y-4">
                      <div className="flex items-center space-x-3">
                        <i className="fas fa-tools text-mg-yellow text-2xl"></i>
                        <h4 className="font-semibold text-gray-200">Montaj</h4>
                      </div>
                      <p className="text-gray-300">Sistem de montaj simplu și rapid cu instrucțiuni detaliate.</p>
                    </div>
                    
                    <div className="bg-mg-gray/10 rounded-lg p-6 space-y-4">
                      <div className="flex items-center space-x-3">
                        <i className="fas fa-leaf text-mg-yellow text-2xl"></i>
                        <h4 className="font-semibold text-gray-200">Eco-Friendly</h4>
                      </div>
                      <p className="text-gray-300">Material 100% reciclabil, prieten cu mediul înconjurător.</p>
                    </div>
                  </div>
                </div>

                {/* Butoane CTA */}
                <div className="flex flex-col sm:flex-row gap-4 pt-8">
                  <EnhancedButton
                    onClick={() => window.open("https://app.metallicgroup.ro", "_blank")}
                    variant="primary"
                    size="lg"
                    className="px-8 flex-1"
                  >
                    CALCULEAZĂ OFERTA
                  </EnhancedButton>
                  
                  <EnhancedButton
                    onClick={() => window.open("tel:+40731954719", "_self")}
                    variant="secondary"
                    size="lg"
                    icon="fas fa-phone"
                    className="px-8 flex-1"
                  >
                    SUNĂ ACUM
                  </EnhancedButton>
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