import { useState } from "react";
import { motion } from "framer-motion";
import { EnhancedButton } from "./ui/enhanced-button";

export default function ButtonDemo() {
  const [loadingStates, setLoadingStates] = useState<{[key: string]: boolean}>({});

  const handleLoadingDemo = (buttonId: string) => {
    setLoadingStates(prev => ({ ...prev, [buttonId]: true }));
    
    // Simulate loading
    setTimeout(() => {
      setLoadingStates(prev => ({ ...prev, [buttonId]: false }));
    }, 3000);
  };

  return (
    <section className="py-20 bg-mg-black">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-white mb-4">
            <span className="text-mg-yellow">Butoane Interactive</span> cu Efecte Avansate
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Experimentați efectele shadow layers, neon glow și ripple animations
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Primary Button */}
          <motion.div
            className="bg-mg-gray p-8 rounded-xl"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold text-mg-yellow mb-4">Primary Button</h3>
            <p className="text-gray-300 mb-6 text-sm">
              Shadow layers, neon glow hover, ripple effects
            </p>
            <EnhancedButton
              variant="primary"
              size="lg"
              icon="fas fa-star"
              className="w-full"
              loading={loadingStates['primary']}
              onClick={() => handleLoadingDemo('primary')}
            >
              Click pentru efecte
            </EnhancedButton>
          </motion.div>

          {/* Outline Button */}
          <motion.div
            className="bg-mg-gray p-8 rounded-xl"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold text-mg-yellow mb-4">Outline Button</h3>
            <p className="text-gray-300 mb-6 text-sm">
              Transparent background cu border animat
            </p>
            <EnhancedButton
              variant="outline"
              size="lg"
              icon="fas fa-bolt"
              className="w-full"
              loading={loadingStates['outline']}
              onClick={() => handleLoadingDemo('outline')}
            >
              Hover pentru glow
            </EnhancedButton>
          </motion.div>

          {/* Secondary Button */}
          <motion.div
            className="bg-mg-gray p-8 rounded-xl"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold text-mg-yellow mb-4">Secondary Button</h3>
            <p className="text-gray-300 mb-6 text-sm">
              Design alternativ cu efecte subtile
            </p>
            <EnhancedButton
              variant="secondary"
              size="lg"
              icon="fas fa-cog"
              className="w-full"
              loading={loadingStates['secondary']}
              onClick={() => handleLoadingDemo('secondary')}
            >
              Test ripple effect
            </EnhancedButton>
          </motion.div>

          {/* Loading Demo */}
          <motion.div
            className="bg-mg-gray p-8 rounded-xl md:col-span-2 lg:col-span-3"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold text-mg-yellow mb-4 text-center">Loading States Demo</h3>
            <p className="text-gray-300 mb-6 text-center">
              Apasă butoanele pentru a vedea loading animations cu ripple effects
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <EnhancedButton
                variant="primary"
                size="md"
                icon="fas fa-download"
                loading={loadingStates['download']}
                onClick={() => handleLoadingDemo('download')}
              >
                Download
              </EnhancedButton>
              <EnhancedButton
                variant="outline"
                size="md"
                icon="fas fa-upload"
                loading={loadingStates['upload']}
                onClick={() => handleLoadingDemo('upload')}
              >
                Upload
              </EnhancedButton>
              <EnhancedButton
                variant="secondary"
                size="md"
                icon="fas fa-save"
                loading={loadingStates['save']}
                onClick={() => handleLoadingDemo('save')}
              >
                Save
              </EnhancedButton>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold text-white mb-4">Caracteristici Avansate</h3>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="text-center">
              <i className="fas fa-layer-group text-mg-yellow text-3xl mb-3"></i>
              <h4 className="text-lg font-semibold text-white mb-2">Shadow Layers</h4>
              <p className="text-gray-400 text-sm">Multiple straturi de umbre pentru efect 3D</p>
            </div>
            <div className="text-center">
              <i className="fas fa-lightbulb text-mg-yellow text-3xl mb-3"></i>
              <h4 className="text-lg font-semibold text-white mb-2">Neon Glow</h4>
              <p className="text-gray-400 text-sm">Efect de lumină neon la hover cu pulsare</p>
            </div>
            <div className="text-center">
              <i className="fas fa-water text-mg-yellow text-3xl mb-3"></i>
              <h4 className="text-lg font-semibold text-white mb-2">Ripple Effects</h4>
              <p className="text-gray-400 text-sm">Unde animate la click cu loading states</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}