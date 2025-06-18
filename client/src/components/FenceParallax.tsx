import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import fence1 from "@assets/1_1750232072477.png";
import fence2 from "@assets/2_1750232072482.png";
import fence3 from "@assets/3_1750232072483.png";
import fence4 from "@assets/4_1750232072483.png";
import fence5 from "@assets/5_1750232072483.png";
import fence6 from "@assets/6_1750232072483.png";
import fence7 from "@assets/7_1750232072483.png";
import fence8 from "@assets/8_1750232072484.png";

const fenceSteps = [
  { id: 1, image: fence1, title: "Fundație și cadru" },
  { id: 2, image: fence2, title: "Primul element" },
  { id: 3, image: fence3, title: "Structura de bază" },
  { id: 4, image: fence4, title: "Construcția avansează" },
  { id: 5, image: fence5, title: "Detalii fine" },
  { id: 6, image: fence6, title: "Aproape finalizat" },
  { id: 7, image: fence7, title: "Ultimele ajustări" },
  { id: 8, image: fence8, title: "Gard complet" }
];

export default function FenceParallax() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentStep, setCurrentStep] = useState(0);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  // Transform scroll progress to step index - complete all steps within the section
  const stepProgress = useTransform(scrollYProgress, [0.1, 0.9], [0, fenceSteps.length - 1]);
  
  useEffect(() => {
    const unsubscribe = stepProgress.onChange((latest) => {
      setCurrentStep(Math.round(latest));
    });
    return unsubscribe;
  }, [stepProgress]);

  // Parallax transforms for different layers
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -150]);

  return (
    <section ref={containerRef} className="relative h-[100vh] bg-mg-black overflow-hidden">
      <div className="sticky top-0 h-screen flex items-center justify-center bg-mg-black">
        
        {/* Fence images covering full section */}
        <div className="absolute inset-0 flex items-center justify-center px-4 py-4">
          {fenceSteps.map((step, index) => (
            <motion.div
              key={step.id}
              className="absolute inset-0 flex items-center justify-center"
              animate={{ 
                opacity: index <= currentStep ? 1 : 0,
                scale: index <= currentStep ? 1 : 0.95
              }}
              transition={{ 
                duration: 0.4,
                ease: "easeOut"
              }}
            >
              <img 
                src={step.image}
                alt={`Fence step ${index + 1}`}
                className="w-auto h-auto max-w-[98vw] max-h-[90vh] object-contain"
                style={{ 
                  filter: 'brightness(1.2) contrast(1.2) saturate(1.15)',
                }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}