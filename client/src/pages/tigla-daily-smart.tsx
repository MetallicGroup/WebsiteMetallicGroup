import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { EnhancedButton } from "../components/ui/enhanced-button";
import Header from "../components/Header";
import Footer from "../components/Footer";
import NonRefundableAdvanceNotice from "../components/NonRefundableAdvanceNotice";
import dailyImage from "@assets/daily smart_1750235384722.webp";
import tiglaImage from "@assets/Daily-SMART-Finisaj-Brilian_24984937-1 (1)_1750247348992.webp";
import gardImage from "@assets/Daily-SMART-Finisaj-Fresco_24984991_1750247395655.webp";
import fereastraImage from "@assets/Daily-SMART-Finisaj-Brilian_24984937-1_1750247411058.webp";
import briliant1 from "@assets/prima poza_1750247473421.webp";
import briliant2 from "@assets/4044516720_1750247473402.webp";
import briliant3 from "@assets/3145204277_1750247473419.webp";
import briliant4 from "@assets/3110274176_1750247473419.webp";
import briliant5 from "@assets/1614971181_1750247473420.webp";
import briliant6 from "@assets/1221171098_1750247473420.webp";
import briliant7 from "@assets/652050976_1750247473420.webp";
import briliant8 from "@assets/213862843_1750247473421.webp";
import fresco1 from "@assets/736076163_1750247603600.webp";
import fresco2 from "@assets/971088168_1750247603604.webp";
import fresco3 from "@assets/1767856124_1750247603605.webp";
import fresco4 from "@assets/1796616646_1750247603605.webp";
import fresco5 from "@assets/1973787443_1750247603606.webp";
import fresco6 from "@assets/3564741957_1750247603606.webp";
import fresco7 from "@assets/3602316181_1750247603607.webp";
import fresco8 from "@assets/3680437880_1750247603607.webp";
import fresco9 from "@assets/3720364970_1750247603607.webp";
import fresco10 from "@assets/3733340917_1750247603607.webp";
import lustro1 from "@assets/1150251159_1750247619817.webp";
import lustro2 from "@assets/1570249442_1750247619832.webp";
import lustro3 from "@assets/1589202713_1750247619832.webp";
import lustro4 from "@assets/3142759029_1750247619832.webp";
import lustro5 from "@assets/3671278512_1750247619833.webp";

// Imagini pentru carousel finisaj BRILIANT
const briliantImages = [
  briliant1,
  briliant2,
  briliant3,
  briliant4,
  briliant5,
  briliant6,
  briliant7,
  briliant8
];

// Imagini pentru carousel finisaj FRESCO
const frescoImages = [
  fresco1,
  fresco2,
  fresco3,
  fresco4,
  fresco5,
  fresco6,
  fresco7,
  fresco8,
  fresco9,
  fresco10
];

// Imagini pentru carousel finisaj LUSTRO
const lustroImages = [
  lustro1,
  lustro2,
  lustro3,
  lustro4,
  lustro5
];

// Imagini pentru carousel
const dailyImages = [
  dailyImage,
  dailyImage,
  dailyImage,
  dailyImage
];

export default function TiglaDailySmart() {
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
              ȚIGLĂ METALICĂ DAILY SMART
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Țigla metalică Daily Smart oferă durabilitate și eleganță, fiind soluția perfectă pentru acoperișuri moderne și tradiționale. Cu aspect natural de țiglă și rezistență excepțională.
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
                    ȚIGLĂ METALICĂ DAILY SMART
                  </h2>
                  
                  <div className="prose prose-lg max-w-none">
                    <p className="text-xl leading-relaxed">
                      <span className="text-mg-yellow font-semibold">Țigla metalică Daily Smart</span>
                      <span className="text-white"> este o alegere echilibrată care îmbină estetica cu funcționalitatea pentru acoperișul dumneavoastră. Acest produs este rezultatul unei tehnologii moderne și al unui design atent gândit, oferindu-vă o soluție de acoperiș care arată bine și este construită să reziste în timp.</span>
                    </p>
                    <p className="text-xl leading-relaxed mt-4">
                      <span className="text-white">Țigla metalică Daily Smart este mai mult decât o simplă țiglă – este o promisiune de durabilitate și calitate. Cu o garanție de 50 de ani, puteți fi siguri că ați făcut o investiție inteligentă pentru viitor.</span>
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
                      alt="Țiglă Metalică Daily Smart"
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
              >Briliant</button>
              
              <button
                onClick={() => setActiveTab("gard")}
                className={`px-8 py-4 rounded-lg font-semibold transition-all duration-300 ${
                  activeTab === "gard"
                    ? "bg-mg-yellow text-mg-black shadow-lg scale-105"
                    : "bg-mg-black/60 text-white border border-mg-yellow/30 hover:border-mg-yellow hover:bg-mg-yellow/10"
                }`}
              >Fresco</button>
              
              <button
                onClick={() => setActiveTab("ferestre")}
                className={`px-8 py-4 rounded-lg font-semibold transition-all duration-300 ${
                  activeTab === "ferestre"
                    ? "bg-mg-yellow text-mg-black shadow-lg scale-105"
                    : "bg-mg-black/60 text-white border border-mg-yellow/30 hover:border-mg-yellow hover:bg-mg-yellow/10"
                }`}
              >Lustro</button>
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
                      <div>
                        <h4 className="text-lg text-gray-300 mb-2">Finisaje moderne</h4>
                        <h3 className="text-3xl font-bold text-mg-yellow">
                          BRILIANT
                        </h3>
                      </div>
                      <p className="text-lg text-gray-300 leading-relaxed">
                        Țigla metalică Daily Smart cu finisaj BRILIANT este alegerea perfectă pentru cei care își doresc un acoperiș cu un aspect strălucitor și elegant. Acest finisaj se distinge prin grosimea sa de 0,6 mm și prin utilizarea oțelului DX51D sau S250GD, protejat cu un aliaj de zinc și magneziu.
                      </p>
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
                      <div>
                        <h4 className="text-lg text-gray-300 mb-2">Finisaje moderne</h4>
                        <h3 className="text-3xl font-bold text-mg-yellow">
                          FRESCO
                        </h3>
                      </div>
                      <p className="text-lg text-gray-300 leading-relaxed">
                        Țigla metalică Daily Smart cu finisaj FRESCO este alegerea ideală pentru cei care își doresc un acoperiș cu un aspect mat și rafinat. Acest finisaj se distinge prin adăugarea de valoare estetică imobilului tău, conferind un aspect plăcut acoperișului în timp.
                      </p>
                    </div>
                    
                    {/* Imagine - Dreapta */}
                    <div className="relative">
                      <img 
                        src={gardImage} 
                        alt="Finisaj FRESCO" 
                        className="w-full h-80 object-cover rounded-xl"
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
                      <div>
                        <h4 className="text-lg text-gray-300 mb-2">Finisaje moderne</h4>
                        <h3 className="text-3xl font-bold text-mg-yellow">
                          LUSTRO
                        </h3>
                      </div>
                      <p className="text-lg text-gray-300 leading-relaxed">
                        Țigla metalică Daily Smart cu finisaj LUSTRO este alegerea ideală pentru cei care își doresc un acoperiș cu un aspect elegant și premium. Acest finisaj se distinge prin suprafața sa netedă, ușor de întreținut și curățat, adăugând un plus de eleganță acoperișului tău.
                      </p>
                    </div>
                    
                    {/* Imagine - Dreapta */}
                    <div className="relative">
                      <img 
                        src={fereastraImage} 
                        alt="Finisaj LUSTRO" 
                        className="w-full h-80 object-cover rounded-xl"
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
      {/* Secțiunea Finisaj BRILIANT */}
      <section className="py-20 bg-mg-black">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Text Content */}
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-mg-yellow mb-8">
                FINISAJ BRILIANT
              </h2>
              <div className="max-w-4xl mx-auto">
                <p className="text-xl text-gray-300 leading-relaxed">
                  Țigla metalică Daily Smart cu finisaj BRILIANT este alegerea perfectă pentru cei care își doresc un acoperiș cu un aspect strălucitor și elegant. Acest finisaj se distinge prin grosimea sa de 0,6 mm și prin utilizarea oțelului DX51D sau S250GD, protejat cu un aliaj de zinc și magneziu. Grosimea disponibilă pentru acest finisaj este de 0.60 mm. Această combinație asigură rezistența și durabilitatea acoperișului, oferindu-i o durată de viață de peste 50 de ani.
                </p>
              </div>
            </motion.div>

            {/* Carousel Continuu */}
            <div className="relative overflow-hidden">
              {/* Efect de fade la marginile carouselului */}
              <div className="absolute left-0 top-0 w-32 h-full bg-gradient-to-r from-mg-black to-transparent z-10"></div>
              <div className="absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-mg-black to-transparent z-10"></div>
              
              <div className="flex space-x-8 carousel-scroll">
                {/* Prima serie de imagini */}
                {briliantImages.map((image, index) => (
                  <motion.div
                    key={`first-${index}`}
                    className="flex-shrink-0 w-80"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className="relative group">
                      <img
                        src={image}
                        alt={`Țiglă BRILIANT ${index + 1}`}
                        className="w-full h-64 object-cover rounded-xl transition-all duration-500 group-hover:scale-105 group-hover:shadow-2xl"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-mg-black/30 via-transparent to-mg-black/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                  </motion.div>
                ))}
                
                {/* A doua serie de imagini pentru loop continuu */}
                {briliantImages.map((image, index) => (
                  <motion.div
                    key={`second-${index}`}
                    className="flex-shrink-0 w-80"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className="relative group">
                      <img
                        src={image}
                        alt={`Țiglă BRILIANT ${index + 1}`}
                        className="w-full h-64 object-cover rounded-xl transition-all duration-500 group-hover:scale-105 group-hover:shadow-2xl"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-mg-black/30 via-transparent to-mg-black/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Secțiunea Finisaj FRESCO */}
      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Text Content */}
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-mg-yellow mb-8">
                FINISAJ FRESCO
              </h2>
              <div className="max-w-4xl mx-auto">
                <p className="text-xl text-gray-300 leading-relaxed">
                  Țigla metalică Daily Smart cu finisaj FRESCO este alegerea ideală pentru cei care își doresc un acoperiș cu un aspect mat și rafinat. Acest finisaj se distinge prin adăugarea de valoare estetică imobilului tău, conferind un aspect plăcut acoperișului în timp. Grosimea disponibilă pentru acest finisaj este între 0.45 – 0.50 mm. Față de alte finisaje, acesta are o rezistență îmbunătățită la coroziune și decolorare.
                </p>
              </div>
            </motion.div>

            {/* Carousel Continuu FRESCO */}
            <div className="relative overflow-hidden">
              {/* Efect de fade la marginile carouselului */}
              <div className="absolute left-0 top-0 w-32 h-full bg-gradient-to-r from-gray-900 to-transparent z-10"></div>
              <div className="absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-gray-900 to-transparent z-10"></div>
              
              <div className="flex space-x-8 carousel-scroll">
                {/* Prima serie de imagini */}
                {frescoImages.map((image, index) => (
                  <motion.div
                    key={`first-${index}`}
                    className="flex-shrink-0 w-80"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className="relative group">
                      <img
                        src={image}
                        alt={`Țiglă FRESCO ${index + 1}`}
                        className="w-full h-64 object-cover rounded-xl transition-all duration-500 group-hover:scale-105 group-hover:shadow-2xl"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-gray-900/30 via-transparent to-gray-900/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                  </motion.div>
                ))}
                
                {/* A doua serie de imagini pentru loop continuu */}
                {frescoImages.map((image, index) => (
                  <motion.div
                    key={`second-${index}`}
                    className="flex-shrink-0 w-80"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className="relative group">
                      <img
                        src={image}
                        alt={`Țiglă FRESCO ${index + 1}`}
                        className="w-full h-64 object-cover rounded-xl transition-all duration-500 group-hover:scale-105 group-hover:shadow-2xl"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-gray-900/30 via-transparent to-gray-900/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Secțiunea Finisaj LUSTRO */}
      <section className="py-20 bg-mg-black">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Text Content */}
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-mg-yellow mb-8">
                FINISAJ LUSTRO
              </h2>
              <div className="max-w-4xl mx-auto">
                <p className="text-xl text-gray-300 leading-relaxed mb-6">
                  Țigla metalică Daily Smart cu finisaj LUSTRO este alegerea ideală pentru cei care își doresc un acoperiș cu un aspect elegant și premium. Acest finisaj se distinge prin suprafața sa netedă, ușor de întreținut și curățat, adăugând un plus de eleganță acoperișului tău.
                </p>
                <p className="text-xl text-gray-300 leading-relaxed mb-6">
                  Grosimea disponibilă pentru acest finisaj este între 0.45 – 0.50 mm.
                </p>
                <p className="text-xl text-gray-300 leading-relaxed">
                  Când spunem LUSTRO, definim calitate. Acesta utilizează oțel DX51D protejat cu zinc 225-275 g/mp, asigurând durabilitatea și rezistența acoperișului.
                </p>
              </div>
            </motion.div>

            {/* Carousel Continuu LUSTRO */}
            <div className="relative overflow-hidden">
              {/* Efect de fade la marginile carouselului */}
              <div className="absolute left-0 top-0 w-32 h-full bg-gradient-to-r from-mg-black to-transparent z-10"></div>
              <div className="absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-mg-black to-transparent z-10"></div>
              
              <div className="flex space-x-8 carousel-scroll">
                {/* Prima serie de imagini */}
                {lustroImages.map((image, index) => (
                  <motion.div
                    key={`first-${index}`}
                    className="flex-shrink-0 w-80"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className="relative group">
                      <img
                        src={image}
                        alt={`Țiglă LUSTRO ${index + 1}`}
                        className="w-full h-64 object-cover rounded-xl transition-all duration-500 group-hover:scale-105 group-hover:shadow-2xl"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-mg-black/30 via-transparent to-mg-black/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                  </motion.div>
                ))}
                
                {/* A doua serie de imagini pentru loop continuu */}
                {lustroImages.map((image, index) => (
                  <motion.div
                    key={`second-${index}`}
                    className="flex-shrink-0 w-80"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className="relative group">
                      <img
                        src={image}
                        alt={`Țiglă LUSTRO ${index + 1}`}
                        className="w-full h-64 object-cover rounded-xl transition-all duration-500 group-hover:scale-105 group-hover:shadow-2xl"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-mg-black/30 via-transparent to-mg-black/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Secțiunea GAMA NOASTRĂ - AVANTAJE */}
      <section className="py-20 bg-gray-800">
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
              <h2 className="text-4xl md:text-5xl font-bold text-mg-yellow mb-4">
                GAMA NOASTRĂ
              </h2>
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-8">
                AVANTAJE
              </h3>
              <div className="max-w-4xl mx-auto">
                <p className="text-xl text-gray-300 leading-relaxed">
                  Indiferent de stilul arhitectural al casei tale sau de cerințele specifice pe care le ai în ceea ce privește acoperișul, suntem siguri că vei găsi produsul perfect în portofoliul nostru.
                </p>
              </div>
            </motion.div>

            {/* Grid cu avantajele */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  title: "Design elegant",
                  description: "Potrivit pentru diverse stiluri arhitecturale"
                },
                {
                  title: "Durabilitate impresionantă",
                  description: "Cu o durată de viață de peste 50 de ani"
                },
                {
                  title: "Rezistență excepțională",
                  description: "La coroziune și factori atmosferici"
                },
                {
                  title: "Greutate redusă",
                  description: "Datorită profilului cu o înălțime mai mică"
                },
                {
                  title: "Varietate de finisaje",
                  description: "Pentru a se potrivi cu orice stil de casă"
                },
                {
                  title: "Grosime optimizată",
                  description: "De la 0,45 - 0,60 mm, asigurând rezistență sporită"
                },
                {
                  title: "Sistem de clipsare eficient",
                  description: "Pentru o montare rapidă și sigură"
                },
                {
                  title: "Rezistență la decolorare",
                  description: "Datorită oțelului de calitate superioară"
                }
              ].map((avantaj, index) => (
                <motion.div
                  key={index}
                  className="bg-mg-black p-6 rounded-xl border border-mg-yellow/20 hover:border-mg-yellow/50 transition-all duration-300 group"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="h-2 w-16 bg-mg-yellow rounded-full mb-4 group-hover:w-20 transition-all duration-300"></div>
                  <h4 className="text-xl font-bold text-white mb-3 group-hover:text-mg-yellow transition-colors duration-300">
                    {avantaj.title}
                  </h4>
                  <p className="text-gray-300 leading-relaxed">
                    {avantaj.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <NonRefundableAdvanceNotice />
      <Footer />
    </div>
  );
}