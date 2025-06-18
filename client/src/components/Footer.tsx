import { motion } from "framer-motion";

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer id="contact" className="bg-mg-black py-16">
      <div className="container mx-auto px-4">
        {/* Contact Form Section */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-mg-yellow mb-6">Gata de schimbare?</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-12">
            Transformați casa într-un cămin confortabil și protejat cu produsele noastre de calitate superioară. 
            Completați formularul pentru o consultanță gratuită.
          </p>
          
          <div className="max-w-2xl mx-auto bg-mg-gray p-8 rounded-xl">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <input 
                  type="text" 
                  placeholder="Nume*" 
                  className="w-full p-4 bg-mg-black text-white border border-mg-yellow/30 rounded-lg focus:border-mg-yellow focus:outline-none"
                  required
                />
                <input 
                  type="email" 
                  placeholder="Email*" 
                  className="w-full p-4 bg-mg-black text-white border border-mg-yellow/30 rounded-lg focus:border-mg-yellow focus:outline-none"
                  required
                />
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <input 
                  type="tel" 
                  placeholder="Telefon*" 
                  className="w-full p-4 bg-mg-black text-white border border-mg-yellow/30 rounded-lg focus:border-mg-yellow focus:outline-none"
                  required
                />
                <input 
                  type="text" 
                  placeholder="Județ" 
                  className="w-full p-4 bg-mg-black text-white border border-mg-yellow/30 rounded-lg focus:border-mg-yellow focus:outline-none"
                />
              </div>
              <textarea 
                placeholder="Mesajul dumneavoastră..." 
                rows={5}
                className="w-full p-4 bg-mg-black text-white border border-mg-yellow/30 rounded-lg focus:border-mg-yellow focus:outline-none resize-none"
              ></textarea>
              <div className="flex items-start space-x-3">
                <input 
                  type="checkbox" 
                  id="gdpr" 
                  className="mt-1 w-5 h-5 text-mg-yellow border-mg-yellow/30 rounded focus:ring-mg-yellow"
                  required
                />
                <label htmlFor="gdpr" className="text-sm text-gray-300">
                  Sunt de acord cu prelucrarea datelor personale în conformitate cu Politica de Confidențialitate 
                  și Regulamentul GDPR.
                </label>
              </div>
              <button 
                type="submit"
                className="w-full bg-mg-yellow text-mg-black py-4 rounded-lg text-lg font-bold hover:bg-yellow-300 hover:scale-105 transition-all duration-300"
              >
                TRIMITE MESAJUL
              </button>
            </form>
          </div>
        </motion.div>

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
