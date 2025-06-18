import { motion } from "framer-motion";
import { useScrollReveal } from "../hooks/useScrollReveal";
import ownerImage from "@assets/dl iulian_1750236545064.webp";

export default function OwnerStatement() {
  const { ref, isVisible } = useScrollReveal();

  const warpVariants = {
    hidden: { 
      opacity: 0, 
      scale: 0.8, 
      rotateX: -15, 
      rotateY: 15,
      z: -100 
    },
    visible: { 
      opacity: 1, 
      scale: 1, 
      rotateX: 0, 
      rotateY: 0,
      z: 0,
      transition: {
        duration: 1.2,
        ease: [0.25, 0.46, 0.45, 0.94],
        staggerChildren: 0.2
      }
    }
  };

  const textWarpVariants = {
    hidden: { 
      opacity: 0, 
      x: 100, 
      rotateY: 20,
      scale: 0.9 
    },
    visible: { 
      opacity: 1, 
      x: 0, 
      rotateY: 0,
      scale: 1,
      transition: {
        duration: 1,
        ease: [0.25, 0.46, 0.45, 0.94],
        delay: 0.3
      }
    }
  };

  const imageWarpVariants = {
    hidden: { 
      opacity: 0, 
      x: -100, 
      rotateY: -20,
      scale: 0.9,
      filter: "blur(10px)"
    },
    visible: { 
      opacity: 1, 
      x: 0, 
      rotateY: 0,
      scale: 1,
      filter: "blur(0px)",
      transition: {
        duration: 1,
        ease: [0.25, 0.46, 0.45, 0.94],
        delay: 0.1
      }
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-mg-gray via-mg-black to-mg-gray relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-32 h-32 bg-mg-yellow/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-mg-yellow/3 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-mg-yellow/2 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          ref={ref}
          variants={warpVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
          className="grid lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto"
          style={{
            perspective: "1000px",
            transformStyle: "preserve-3d"
          }}
        >
          {/* Image Section */}
          <motion.div
            variants={imageWarpVariants}
            className="relative"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Glow effect behind image */}
            <div className="absolute -inset-8 bg-gradient-to-r from-mg-yellow/20 via-mg-yellow/10 to-transparent rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
            
            <div className="relative group">
              {/* Image container with advanced effects */}
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-mg-yellow/10 to-transparent p-1">
                <div className="relative overflow-hidden rounded-xl bg-mg-black/20">
                  <motion.img
                    src={ownerImage}
                    alt="Iulian - Director Metallic Group"
                    className="w-full h-auto object-cover"
                    whileHover={{ 
                      scale: 1.05,
                      rotateY: 5,
                      filter: "brightness(1.1) contrast(1.1)"
                    }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                  />
                  
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-mg-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
              </div>

              {/* Floating elements around image */}
              <motion.div
                className="absolute -top-4 -right-4 w-8 h-8 bg-mg-yellow rounded-full"
                animate={{
                  y: [0, -10, 0],
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              <motion.div
                className="absolute -bottom-6 -left-6 w-6 h-6 bg-mg-yellow/60 rounded-full"
                animate={{
                  y: [0, 15, 0],
                  scale: [1, 0.8, 1],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1
                }}
              />
            </div>
          </motion.div>

          {/* Text Section */}
          <motion.div
            variants={textWarpVariants}
            className="space-y-8"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Main heading with special effects */}
            <motion.h2
              className="text-3xl lg:text-4xl font-bold text-mg-yellow leading-tight"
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
              NE ANGAJĂM SĂ OFERIM UN SERVICIU DE EXCEPȚIE
            </motion.h2>

            {/* Subtitle */}
            <motion.p
              className="text-xl text-gray-300 font-medium"
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: 0.8, duration: 0.8 }}
            >
              DE LA MOMENTUL CONSULTĂRII INIȚIALE PÂNĂ LA INSTALAREA FINALĂ ȘI DINCOLO DE ACEASTA.
            </motion.p>

            {/* Content paragraphs with staggered animation */}
            <div className="space-y-6">
              {[
                "Sistemul de învelitori, de exemplu, este mai mult decât un simplu material de acoperiș. Este rezultatul a ani de cercetare și dezvoltare, conceput pentru a oferi o performanță de neegalat în ceea ce privește durabilitatea și rezistența la intemperii.",
                "Dar nu ne oprim aici. Continuăm să inovăm și să îmbunătățim produsele noastre, pentru a ne asigura că fiecare familie poate avea încredere în acoperișul lor, an după an.",
                "Aceasta este promisiunea noastră pentru fiecare client Metallic Group – un produs sigur, durabil și de înaltă calitate, care transformă orice casă într-un cămin."
              ].map((paragraph, index) => (
                <motion.p
                  key={index}
                  className="text-gray-300 text-lg leading-relaxed"
                  initial={{ opacity: 0, x: 50, rotateX: -10 }}
                  animate={isVisible ? { 
                    opacity: 1, 
                    x: 0, 
                    rotateX: 0 
                  } : { 
                    opacity: 0, 
                    x: 50, 
                    rotateX: -10 
                  }}
                  transition={{ 
                    delay: 1 + (index * 0.2), 
                    duration: 0.8,
                    ease: "easeOut"
                  }}
                  whileHover={{
                    x: 10,
                    color: "#f3f4f6",
                    transition: { duration: 0.3 }
                  }}
                />
              ))}
            </div>

            {/* Signature or emphasis element */}
            <motion.div
              className="flex items-center space-x-4 pt-8"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ delay: 1.8, duration: 0.6 }}
            >
              <div className="h-px bg-gradient-to-r from-mg-yellow to-transparent flex-1"></div>
              <span className="text-mg-yellow font-bold text-lg">Metallic Group</span>
              <div className="h-px bg-gradient-to-l from-mg-yellow to-transparent flex-1"></div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}