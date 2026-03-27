import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { EnhancedButton } from "../components/ui/enhanced-button";
import Header from "../components/Header";
import Footer from "../components/Footer";
import NonRefundableAdvanceNotice from "../components/NonRefundableAdvanceNotice";
import dailyImage from "@assets/hero_1750271286937.webp";
import tiglaImage from "@assets/briliant_1750271685526.webp";
import gardImage from "@assets/fresco_1750271713206.webp";
import fereastraImage from "@assets/lustro_1750271751401.webp";
import briliant1 from "@assets/2018910840_1750245505500.webp";
import briliant2 from "@assets/3124236375_1750245505510.webp";
import briliant3 from "@assets/1251305845_1750245505510.webp";
import briliant4 from "@assets/942104280_1750245505510.webp";
import briliant5 from "@assets/3941219289_1750245505510.webp";
import fresco1 from "@assets/322064494_1750245550320.webp";
import fresco2 from "@assets/564736354_1750245550334.webp";
import fresco3 from "@assets/157202484_1750245550334.webp";
import fresco4 from "@assets/413684688_1750245550334.webp";
import fresco5 from "@assets/3984030669_1750245550335.webp";
import lustro1 from "@assets/148400593_1750271889310.webp";
import lustro2 from "@assets/184682608_1750271889310.webp";
import lustro3 from "@assets/861716555_1750271889310.webp";
import lustro4 from "@assets/1042448885_1750271889310.webp";
import lustro5 from "@assets/3222019340_1750271889311.webp";
import lustro6 from "@assets/3632249821 (1)_1750271889311.webp";
import lustro7 from "@assets/3632249821_1750271889311.webp";

// Imagini pentru carousel finisaj BRILIANT
const briliantImages = [
  briliant1,
  briliant2,
  briliant3,
  briliant4,
  briliant5
];

// Imagini pentru carousel finisaj FRESCO
const frescoImages = [
  fresco1,
  fresco2,
  fresco3,
  fresco4,
  fresco5
];

// Imagini pentru carousel finisaj LUSTRO
const lustroImages = [
  lustro1,
  lustro2,
  lustro3,
  lustro4,
  lustro5,
  lustro6,
  lustro7
];

// Imagini pentru carousel
const dailyImages = [
  dailyImage,
  dailyImage,
  dailyImage,
  dailyImage
];

function TablaClickCanto() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState("tigla");
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 1, 0.3]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % dailyImages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-mg-black text-white">
      <Header />
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 sm:pt-32 md:pt-24">
        {/* Background video or image */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-mg-black/50 via-mg-black/30 to-mg-black z-10"></div>
          <motion.div
            ref={containerRef}
            style={{ y, opacity }}
            className="w-full h-full bg-cover bg-center bg-no-repeat"
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 20, repeat: Infinity, repeatType: "reverse" }}
          >
            <div className="w-full h-full bg-gradient-to-br from-mg-yellow/10 to-mg-black/80"></div>
          </motion.div>
        </div>

        {/* Content */}
        <div className="relative z-20 container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center">
              {/* Text Content - Left */}
              <motion.div
                className="space-y-8"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <div>
                  <motion.h1 
                    className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-6"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                  >
                    <span className="text-mg-yellow">TABLĂ PREFĂLȚUITĂ
</span>
                    <br />
                    <span className="text-white">CANTO</span>
                  </motion.h1>
                  
                  <motion.p 
                    className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-300 leading-relaxed mb-6 sm:mb-8"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                  >Tabla Click-Canto este o soluție modernă în domeniul sistemelor de învelitori, care urmărește standarde ridicate de calitate și estetică. Acest produs este rezultatul unei tehnologii avansate și a unui design meticulos, care îmbină durabilitatea, funcționalitatea și estetica într-un mod echilibrat.

                  Dar modelul de tablă Click-Canto nu este doar durabil, ci și plăcut din punct de vedere estetic. Este disponibil într-o varietate de finisaje, de la mat la lucios, permițându-vă să alegeți stilul care se potrivește bine cu designul casei dumneavoastră.

                  Fiecare finisaj a fost creat cu atenție la detaliu, pentru a asigura că acoperișul nu doar arată bine, ci și rezistă la trecerea timpului.</motion.p>
                </div>

                <motion.div
                  className="flex flex-col sm:flex-row gap-3 sm:gap-4"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                >
                  <EnhancedButton 
                    variant="primary" 
                    size="lg"
                    className="bg-mg-yellow text-mg-black hover:bg-mg-yellow/90 font-semibold px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base"
                  >
                    Solicită Ofertă
                  </EnhancedButton>
                  <EnhancedButton 
                    variant="outline" 
                    size="lg"
                    className="border-mg-yellow text-mg-yellow hover:bg-mg-yellow hover:text-mg-black font-semibold px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base"
                    onClick={() => {
                      const element = document.getElementById('canto');
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                  >
                    Vezi Specificații
                  </EnhancedButton>
                </motion.div>
              </motion.div>

              {/* Image Carousel - Right */}
              <motion.div
                className="relative"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                <div className="relative bg-mg-gray/20 rounded-2xl p-6 backdrop-blur-sm border border-mg-yellow/20">
                  <div className="relative h-96 rounded-xl overflow-hidden">
                    <img
                      src={dailyImages[currentImageIndex]}
                      alt="Tablă Click Canto"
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
                Alege din varietatea și inovația produselor noastre, incluzând tablă click în diverse modele,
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
              {/* Chenar Tablă Click */}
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
                      <p className="text-lg text-gray-300 leading-relaxed">BRILIANT: Dacă vă doriți un acoperiș care să strălucească de eleganță și rafinament, atunci tabla Click – Canto cu finisaj BRILIANT este soluția ideală pentru dumneavoastră. Acest finisaj oferă un aspect lucios și sofisticat, reflectând perfect lumina și adăugând un plus de stil oricărei locuințe.</p>
                    </div>
                    
                    {/* Imagine - Dreapta */}
                    <div className="relative">
                      <img 
                        src={tiglaImage} 
                        alt="Tablă Click Canto BRILIANT" 
                        className="w-full h-80 object-cover rounded-xl"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-mg-black/20 via-transparent to-mg-black/20 rounded-xl"></div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Chenar FRESCO */}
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
                      <p className="text-lg text-gray-300 leading-relaxed">FRESCO: Finisajul FRESCO al tablei Click – Canto aduce un plus de stil și personalitate acoperișului dumneavoastră. Cu un aspect irizant ușor texturat, acest finisaj conferă acoperișului un aspect estetic plăcut și o rezistență sporită la factorii de mediu.

</p>
                    </div>
                    
                    {/* Imagine - Dreapta */}
                    <div className="relative">
                      <img 
                        src={gardImage} 
                        alt="Tablă Click Canto FRESCO" 
                        className="w-full h-80 object-cover rounded-xl"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-mg-black/20 via-transparent to-mg-black/20 rounded-xl"></div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Chenar LUSTRO */}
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
                      <p className="text-lg text-gray-300 leading-relaxed">LUSTRO: Tabla Click – CANTO cu finisaj LUSTRO este soluția perfectă pentru cei care caută un acoperiș cu un aspect sofisticat și rafinat. Cu o grosime de 0,45 mm, acest finisaj este ideal pentru cei care doresc un acoperiș cu un aspect impecabil, fără a compromite durabilitatea.</p>
                    </div>
                    
                    {/* Imagine - Dreapta */}
                    <div className="relative">
                      <img 
                        src={fereastraImage} 
                        alt="Tablă Click Canto LUSTRO" 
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
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-mg-yellow mb-6 sm:mb-8">
                FINISAJ BRILIANT
              </h2>
              <div className="max-w-4xl mx-auto">
                <p className="text-xl text-gray-300 leading-relaxed mb-6">Tablă click Canto cu finisaj BRILIANT este alegerea perfectă pentru cei care își doresc un acoperiș cu un aspect strălucitor și elegant. Acest finisaj se distinge prin grosimea sa de 0,6 mm și prin utilizarea oțelului DX51D sau S250GD, protejat cu un aliaj de zinc și magneziu.</p>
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
                        alt={`Tablă Click Canto BRILIANT ${index + 1}`}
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
                        alt={`Tablă Click Canto BRILIANT ${index + 1}`}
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
                <p className="text-xl text-gray-300 leading-relaxed mb-6">Finisajul FRESCO al tablei Click – Canto aduce un plus de stil și personalitate acoperișului dumneavoastră. Cu un aspect irizant ușor texturat, acest finisaj conferă acoperișului un aspect estetic plăcut și o rezistență sporită la factorii de mediu.

                Optând pentru tabla Click – Canto cu finisaj FRESCO, vă asigurați un acoperiș care nu doar arată bine, dar și rezistă în timp, cu o durată de viață de peste 50 de ani.

                În plus, datorită sistemului de clipsare eficient, acest sistem de acoperire reduce timpul de instalare și asigură o fixare sigură și durabilă.</p>
                <p className="text-xl text-gray-300 leading-relaxed">
                  Grosimea disponibilă pentru acest finisaj este între 0.45 – 0.50 mm. Față de alte finisaje, acesta are o rezistență îmbunătățită la coroziune și decolorare.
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
                        alt={`Tablă Click Canto FRESCO ${index + 1}`}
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
                        alt={`Tablă Click Canto FRESCO ${index + 1}`}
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
                <p className="text-xl text-gray-300 leading-relaxed mb-6">Tabla Click – Canto cu finisaj LUSTRO este soluția perfectă pentru cei care caută un acoperiș cu un aspect sofisticat și rafinat. Cu o grosime de 0,45 mm, acest finisaj este ideal pentru cei care doresc un acoperiș cu un aspect impecabil, fără a compromite durabilitatea.

                Finisajul LUSTRO al tablei Click – Canto aduce un plus de eleganță și rafinament acoperișului dumneavoastră. Cu un aspect lucios și neted, acest finisaj conferă acoperișului un aspect estetic deosebit și o rezistență sporită la factorii de mediu.</p>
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
                        alt={`Tablă Click Canto LUSTRO ${index + 1}`}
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
                        alt={`Tablă Click Canto LUSTRO ${index + 1}`}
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
                  title: "Sistem de clipsare eficient",
                  description: "Pentru o montare rapidă și sigură"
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
                  title: "Profile distinctive",
                  description: "Design modern cu linii elegante"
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

export default TablaClickCanto;