import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { EnhancedButton } from "../components/ui/enhanced-button";
import Header from "../components/Header";
import Footer from "../components/Footer";
import dailyImage from "@assets/daily smart_1750235384722.webp";
import tiglaImage from "@assets/daily smart_1750235384722.webp";
import gardImage from "@assets/gard transparent_1750229118019.png";
import fereastraImage from "@assets/Untitled design_1750230051391.png";

// Imagini pentru carousel
const dailyImages = [
  dailyImage,
  dailyImage,
  dailyImage,
  dailyImage
];

export default function TiglaDaily() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState("tigla");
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

      {/* Secțiunea Finisaje Moderne */}
      <section className="py-20 bg-mg-gray/10">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Header */}
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-mg-yellow mb-6">
                Finisaje Moderne
              </h2>
              <p className="text-xl text-gray-300 max-w-4xl mx-auto">
                Alege din varietatea și inovația produselor noastre, incluzând țiglă metalică în diverse modele,
                garduri metalice rezistente și estetice, ferestre de mansardă de calitate superioară și multe altele.
              </p>
            </motion.div>

            {/* Butoanele Tab */}
            <motion.div
              className="flex flex-col sm:flex-row justify-center gap-4 mb-12"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <button
                onClick={() => setActiveTab("tigla")}
                className={`px-8 py-4 rounded-lg font-semibold transition-all duration-300 ${
                  activeTab === "tigla"
                    ? "bg-mg-yellow text-mg-black shadow-lg scale-105"
                    : "bg-mg-black/60 text-white border border-mg-yellow/30 hover:border-mg-yellow hover:bg-mg-yellow/10"
                }`}
              >
                Țiglă Metalică
              </button>
              
              <button
                onClick={() => setActiveTab("gard")}
                className={`px-8 py-4 rounded-lg font-semibold transition-all duration-300 ${
                  activeTab === "gard"
                    ? "bg-mg-yellow text-mg-black shadow-lg scale-105"
                    : "bg-mg-black/60 text-white border border-mg-yellow/30 hover:border-mg-yellow hover:bg-mg-yellow/10"
                }`}
              >
                Garduri Metalice
              </button>
              
              <button
                onClick={() => setActiveTab("ferestre")}
                className={`px-8 py-4 rounded-lg font-semibold transition-all duration-300 ${
                  activeTab === "ferestre"
                    ? "bg-mg-yellow text-mg-black shadow-lg scale-105"
                    : "bg-mg-black/60 text-white border border-mg-yellow/30 hover:border-mg-yellow hover:bg-mg-yellow/10"
                }`}
              >
                Ferestre Mansardă
              </button>
            </motion.div>

            {/* Chenarele de conținut */}
            <div className="relative">
              {/* Chenar Țiglă Metalică */}
              {activeTab === "tigla" && (
                <motion.div
                  className="bg-mg-black/40 rounded-2xl p-8 border border-mg-yellow/20"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Text - Stânga */}
                    <div className="space-y-6">
                      <h3 className="text-3xl font-bold text-mg-yellow">
                        Țiglă Metalică Premium
                      </h3>
                      <p className="text-lg text-gray-300 leading-relaxed">
                        Țigla metalică Daily și Smart oferă durabilitate excepțională și aspectul autentic al țiglei tradiționale. 
                        Cu o garanție de 15 ani și rezistență la toate condițiile meteorologice, produsele noastre sunt 
                        soluția perfectă pentru acoperișuri moderne și elegante.
                      </p>
                      <div className="space-y-3">
                        <div className="flex items-center space-x-3">
                          <i className="fas fa-check text-mg-yellow"></i>
                          <span className="text-gray-300">Aspect natural și elegant</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <i className="fas fa-check text-mg-yellow"></i>
                          <span className="text-gray-300">Durată de viață peste 50 de ani</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <i className="fas fa-check text-mg-yellow"></i>
                          <span className="text-gray-300">Varietate de culori și finisaje</span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Imagine - Dreapta */}
                    <div className="relative">
                      <img 
                        src={tiglaImage} 
                        alt="Țiglă Metalică" 
                        className="w-full h-80 object-cover rounded-xl"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-mg-black/20 via-transparent to-mg-black/20 rounded-xl"></div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Chenar Garduri Metalice */}
              {activeTab === "gard" && (
                <motion.div
                  className="bg-mg-black/40 rounded-2xl p-8 border border-mg-yellow/20"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Text - Stânga */}
                    <div className="space-y-6">
                      <h3 className="text-3xl font-bold text-mg-yellow">
                        Garduri Metalice de Calitate
                      </h3>
                      <p className="text-lg text-gray-300 leading-relaxed">
                        Gamele MX și DUO oferă soluții complete pentru împrejmuirea proprietății. Cu profile 
                        tip jaluzea și sisteme de montaj profesionale, gardurile noastre combină funcționalitatea 
                        cu designul modern pentru protecție și intimitate maximă.
                      </p>
                      <div className="space-y-3">
                        <div className="flex items-center space-x-3">
                          <i className="fas fa-check text-mg-yellow"></i>
                          <span className="text-gray-300">Design tip jaluzea modern</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <i className="fas fa-check text-mg-yellow"></i>
                          <span className="text-gray-300">Rezistență și durabilitate</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <i className="fas fa-check text-mg-yellow"></i>
                          <span className="text-gray-300">Montaj rapid și profesional</span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Imagine - Dreapta */}
                    <div className="relative">
                      <img 
                        src={gardImage} 
                        alt="Garduri Metalice" 
                        className="w-full h-80 object-contain rounded-xl bg-mg-gray/20 p-4"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-mg-black/20 via-transparent to-mg-black/20 rounded-xl"></div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Chenar Ferestre Mansardă */}
              {activeTab === "ferestre" && (
                <motion.div
                  className="bg-mg-black/40 rounded-2xl p-8 border border-mg-yellow/20"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Text - Stânga */}
                    <div className="space-y-6">
                      <h3 className="text-3xl font-bold text-mg-yellow">
                        Ferestre de Mansardă Premium
                      </h3>
                      <p className="text-lg text-gray-300 leading-relaxed">
                        Ferestrele de mansardă oferă luminozitate naturală și ventilație optimă pentru spațiile 
                        sub acoperiș. Cu tehnologii avansate de izolare și sisteme de deschidere inovatoare, 
                        produsele noastre transformă mansarda într-un spațiu confortabil și funcțional.
                      </p>
                      <div className="space-y-3">
                        <div className="flex items-center space-x-3">
                          <i className="fas fa-check text-mg-yellow"></i>
                          <span className="text-gray-300">Luminozitate naturală maximă</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <i className="fas fa-check text-mg-yellow"></i>
                          <span className="text-gray-300">Izolare termică superioară</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <i className="fas fa-check text-mg-yellow"></i>
                          <span className="text-gray-300">Sisteme de deschidere avansate</span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Imagine - Dreapta */}
                    <div className="relative">
                      <img 
                        src={fereastraImage} 
                        alt="Ferestre Mansardă" 
                        className="w-full h-80 object-contain rounded-xl bg-mg-gray/20 p-4"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-mg-black/20 via-transparent to-mg-black/20 rounded-xl"></div>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}