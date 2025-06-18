import { motion } from "framer-motion";

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer id="contact" className="bg-mg-gray py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <motion.div 
            className="md:col-span-2"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-mg-yellow rounded-lg flex items-center justify-center">
                <i className="fas fa-industry text-mg-black text-xl"></i>
              </div>
              <span className="text-2xl font-bold text-mg-yellow">METALLIC GROUP</span>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              Liderul pieței în soluții moderne pentru garduri metalice, țiglă metalică și tablă click. 
              Peste 14 ani de experiență și 20.000 de proiecte finalizate cu succes.
            </p>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="w-10 h-10 bg-mg-yellow rounded-full flex items-center justify-center text-mg-black hover:bg-yellow-300 transition-colors"
              >
                <i className="fab fa-facebook-f"></i>
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-mg-yellow rounded-full flex items-center justify-center text-mg-black hover:bg-yellow-300 transition-colors"
              >
                <i className="fab fa-instagram"></i>
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-mg-yellow rounded-full flex items-center justify-center text-mg-black hover:bg-yellow-300 transition-colors"
              >
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold text-mg-yellow mb-6">Contact</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <i className="fas fa-phone text-mg-yellow"></i>
                <a 
                  href="tel:+40721234567" 
                  className="text-gray-300 hover:text-mg-yellow transition-colors"
                >
                  0721 234 567
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <i className="fas fa-envelope text-mg-yellow"></i>
                <a 
                  href="mailto:office@metallicgroup.ro" 
                  className="text-gray-300 hover:text-mg-yellow transition-colors"
                >
                  office@metallicgroup.ro
                </a>
              </div>
              <div className="flex items-start space-x-3">
                <i className="fas fa-map-marker-alt text-mg-yellow mt-1"></i>
                <span className="text-gray-300">
                  Str. Industrială nr. 123<br />
                  Cluj-Napoca, România
                </span>
              </div>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold text-mg-yellow mb-6">Link-uri Rapide</h3>
            <div className="space-y-3">
              <button 
                onClick={() => scrollToSection("despre")}
                className="block text-left text-gray-300 hover:text-mg-yellow transition-colors"
              >
                Despre Noi
              </button>
              <button 
                onClick={() => scrollToSection("garduri")}
                className="block text-left text-gray-300 hover:text-mg-yellow transition-colors"
              >
                Garduri Metalice
              </button>
              <button 
                onClick={() => scrollToSection("tigla")}
                className="block text-left text-gray-300 hover:text-mg-yellow transition-colors"
              >
                Țiglă Metalică
              </button>
              <button 
                onClick={() => scrollToSection("tabla")}
                className="block text-left text-gray-300 hover:text-mg-yellow transition-colors"
              >
                Tablă Click
              </button>
              <button 
                onClick={() => scrollToSection("contact")}
                className="block text-left text-gray-300 hover:text-mg-yellow transition-colors"
              >
                Contact
              </button>
            </div>
          </motion.div>
        </div>

        {/* Copyright */}
        <motion.div 
          className="border-t border-mg-yellow/20 pt-8 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <p className="text-gray-400">
            &copy; 2024 Metallic Group. Toate drepturile rezervate. | 
            <a href="#" className="hover:text-mg-yellow transition-colors ml-1">Politica de Confidențialitate</a> | 
            <a href="#" className="hover:text-mg-yellow transition-colors ml-1">Termeni și Condiții</a>
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
