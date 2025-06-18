import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? "bg-mg-black/95 backdrop-blur-sm" : "bg-mg-black/95"
    } border-b border-mg-yellow/20`}>
      <div className="container mx-auto px-4">
        <nav className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <motion.div 
            className="flex items-center space-x-2"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="w-10 h-10 bg-mg-yellow rounded-lg flex items-center justify-center">
              <i className="fas fa-industry text-mg-black text-xl"></i>
            </div>
            <span className="text-xl md:text-2xl font-bold text-mg-yellow">METALLIC GROUP</span>
          </motion.div>

          {/* Desktop Navigation */}
          <motion.div 
            className="hidden md:flex items-center space-x-8"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="relative group">
              <button 
                onClick={() => scrollToSection("despre")}
                className="text-white hover:text-mg-yellow transition-colors duration-300 font-medium menu-item-hover py-2"
              >
                Despre noi
              </button>
            </div>
            <div className="relative group">
              <button 
                onClick={() => scrollToSection("garduri")}
                className="text-white hover:text-mg-yellow transition-colors duration-300 font-medium menu-item-hover py-2"
              >
                Garduri Metalice
              </button>
              <div className="absolute top-full left-0 w-48 py-2 mt-2 bg-mg-gray rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                <button 
                  onClick={() => scrollToSection("casetate")}
                  className="block w-full text-left px-4 py-2 text-sm text-white hover:bg-mg-yellow hover:text-mg-black transition-colors"
                >
                  CASETATE
                </button>
                <button 
                  onClick={() => scrollToSection("duo")}
                  className="block w-full text-left px-4 py-2 text-sm text-white hover:bg-mg-yellow hover:text-mg-black transition-colors"
                >
                  DUO
                </button>
                <button 
                  onClick={() => scrollToSection("mx")}
                  className="block w-full text-left px-4 py-2 text-sm text-white hover:bg-mg-yellow hover:text-mg-black transition-colors"
                >
                  MX
                </button>
              </div>
            </div>
            <div className="relative group">
              <button 
                onClick={() => scrollToSection("tigla")}
                className="text-white hover:text-mg-yellow transition-colors duration-300 font-medium menu-item-hover py-2"
              >
                Tigla Metalica
              </button>
              <div className="absolute top-full left-0 w-48 py-2 mt-2 bg-mg-gray rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                <button 
                  onClick={() => scrollToSection("daily")}
                  className="block w-full text-left px-4 py-2 text-sm text-white hover:bg-mg-yellow hover:text-mg-black transition-colors"
                >
                  DAILY
                </button>
                <button 
                  onClick={() => scrollToSection("daily-smart")}
                  className="block w-full text-left px-4 py-2 text-sm text-white hover:bg-mg-yellow hover:text-mg-black transition-colors"
                >
                  DAILY SMART
                </button>
                <button 
                  onClick={() => scrollToSection("nobel")}
                  className="block w-full text-left px-4 py-2 text-sm text-white hover:bg-mg-yellow hover:text-mg-black transition-colors"
                >
                  NOBEL
                </button>
                <button 
                  onClick={() => scrollToSection("nobel-smart")}
                  className="block w-full text-left px-4 py-2 text-sm text-white hover:bg-mg-yellow hover:text-mg-black transition-colors"
                >
                  NOBEL SMART
                </button>
              </div>
            </div>
            <div className="relative group">
              <button 
                onClick={() => scrollToSection("tabla")}
                className="text-white hover:text-mg-yellow transition-colors duration-300 font-medium menu-item-hover py-2"
              >
                Tabla Click
              </button>
              <div className="absolute top-full left-0 w-48 py-2 mt-2 bg-mg-gray rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                <button 
                  onClick={() => scrollToSection("canto")}
                  className="block w-full text-left px-4 py-2 text-sm text-white hover:bg-mg-yellow hover:text-mg-black transition-colors"
                >
                  CANTO
                </button>
                <button 
                  onClick={() => scrollToSection("canto-smart")}
                  className="block w-full text-left px-4 py-2 text-sm text-white hover:bg-mg-yellow hover:text-mg-black transition-colors"
                >
                  CANTO SMART
                </button>
              </div>
            </div>
            <div className="relative group">
              <button 
                onClick={() => scrollToSection("contact")}
                className="text-white hover:text-mg-yellow transition-colors duration-300 font-medium menu-item-hover py-2"
              >
                Contact
              </button>
            </div>
          </motion.div>

          {/* Phone Number */}
          <motion.div 
            className="hidden md:flex items-center"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <a 
              href="tel:+40721234567" 
              className="flex items-center space-x-2 bg-mg-yellow text-mg-black px-4 py-2 rounded-lg font-bold hover:bg-yellow-300 hover:scale-105 transition-all duration-300 phone-button-pulse"
            >
              <i className="fas fa-phone"></i>
              <span>0721 234 567</span>
            </a>
          </motion.div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-white text-2xl"
            onClick={toggleMenu}
          >
            <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
          </button>
        </nav>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              className="md:hidden bg-mg-gray border-t border-mg-yellow/20"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="py-4 space-y-4">
                <button 
                  onClick={() => scrollToSection("despre")}
                  className="block w-full text-left px-4 py-2 text-white hover:text-mg-yellow transition-colors"
                >
                  Despre Noi
                </button>
                <button 
                  onClick={() => scrollToSection("garduri")}
                  className="block w-full text-left px-4 py-2 text-white hover:text-mg-yellow transition-colors"
                >
                  Garduri Metalice
                </button>
                <button 
                  onClick={() => scrollToSection("tigla")}
                  className="block w-full text-left px-4 py-2 text-white hover:text-mg-yellow transition-colors"
                >
                  Țiglă Metalică
                </button>
                <button 
                  onClick={() => scrollToSection("tabla")}
                  className="block w-full text-left px-4 py-2 text-white hover:text-mg-yellow transition-colors"
                >
                  Tablă Click
                </button>
                <button 
                  onClick={() => scrollToSection("contact")}
                  className="block w-full text-left px-4 py-2 text-white hover:text-mg-yellow transition-colors"
                >
                  Contact
                </button>
                <a 
                  href="tel:+40721234567" 
                  className="block px-4 py-2 bg-mg-yellow text-mg-black rounded-lg font-bold text-center"
                >
                  <i className="fas fa-phone mr-2"></i>0721 234 567
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
