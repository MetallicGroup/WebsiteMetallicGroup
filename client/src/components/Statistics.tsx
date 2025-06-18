import { motion } from "framer-motion";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { useCounter } from "../hooks/useCounter";

const stats = [
  { value: 14, label: "ani experiență", suffix: "+" },
  { value: 20000, label: "proiecte realizate", suffix: "+" },
  { value: 300000, label: "mp țiglă montată", suffix: "+" },
  { value: 50, label: "profesioniști în echipă", suffix: "+" }
];

export default function Statistics() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="py-20 bg-mg-yellow text-mg-black">
      <div className="container mx-auto px-4">
        <div ref={ref} className="grid md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => {
            const count = useCounter(isVisible ? stat.value : 0, 2000);
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <div className="text-5xl md:text-6xl font-bold mb-4">
                  {Math.floor(count)}{stat.suffix}
                </div>
                <div className="text-xl font-semibold">{stat.label}</div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
