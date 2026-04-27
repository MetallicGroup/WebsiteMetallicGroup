import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "wouter";
import { EnhancedButton } from "./ui/enhanced-button";
import gardIcon from "@assets/gard transparent_1750229118019.png";
import tiglaIcon from "@assets/Untitled design_1750230051391.png";
import tablaIcon from "@assets/Untitled design click_1750230254376.png";

// Componentă NavItem cu efecte vizuale avansate
const NavItem = ({ icon, text, onClick, hasDropdown = false, dropdownItems = [] }: {
  icon: string;
  text: string;
  onClick: () => void;
  hasDropdown?: boolean;
  dropdownItems?: Array<{ text: string; onClick: () => void }>;
}) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <div 
      className="relative group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.button 
        onClick={onClick}
        className="relative px-4 py-2 text-white font-medium overflow-hidden"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {/* Background animat */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-mg-yellow/20 to-mg-yellow/10 rounded-lg"
          initial={{ scale: 0, rotate: -12 }}
          animate={{ 
            scale: isHovered ? 1 : 0,
            rotate: isHovered ? 0 : -12 
          }}
          transition={{ duration: 0.3, ease: "backOut" }}
        />
        
        {/* Conținut cu iconițe și text înclinat */}
        <span className="relative z-10 flex items-center space-x-2">
          {icon === "gard-custom" ? (
            <motion.img 
              src={gardIcon}
              alt="Gard metalic"
              className="w-5 h-5 object-contain"
              animate={{ 
                rotate: isHovered ? [0, -10, 10, 0] : 0,
                scale: isHovered ? 1.1 : 1 
              }}
              transition={{ duration: 0.5 }}
            />
          ) : icon === "tigla-custom" ? (
            <motion.img 
              src={tiglaIcon}
              alt="Tigla metalica"
              className="w-5 h-5 object-contain"
              animate={{ 
                rotate: isHovered ? [0, -10, 10, 0] : 0,
                scale: isHovered ? 1.1 : 1 
              }}
              transition={{ duration: 0.5 }}
            />
          ) : icon === "tabla-custom" ? (
            <motion.img 
              src={tablaIcon}
              alt="Tabla click"
              className="w-5 h-5 object-contain"
              animate={{ 
                rotate: isHovered ? [0, -10, 10, 0] : 0,
                scale: isHovered ? 1.1 : 1 
              }}
              transition={{ duration: 0.5 }}
            />
          ) : (
            <motion.i 
              className={`${icon} text-mg-yellow`}
              animate={{ 
                rotate: isHovered ? [0, -10, 10, 0] : 0,
                scale: isHovered ? 1.1 : 1 
              }}
              transition={{ duration: 0.5 }}
            />
          )}
          <motion.span 
            className={`transform transition-all duration-300 ${isHovered ? 'text-mg-yellow -skew-x-12' : 'text-white'}`}
          >
            {text}
          </motion.span>
        </span>
        
        {/* Underline animat */}
        <motion.div
          className="absolute bottom-0 left-0 h-0.5 bg-mg-yellow"
          initial={{ width: 0 }}
          animate={{ width: isHovered ? '100%' : 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        />
        
        {/* Glow effect */}
        <motion.div
          className="absolute inset-0 bg-mg-yellow/20 rounded-lg blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        />
      </motion.button>
      
      {/* Dropdown animat */}
      {hasDropdown && (
        <AnimatePresence>
          {isHovered && (
            <motion.div
              className="absolute top-full left-0 w-56 py-3 mt-2 bg-gray-800/90 backdrop-blur-sm rounded-xl shadow-2xl border border-mg-yellow/20"
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              {dropdownItems.map((item, index) => (
                <motion.button
                  key={index}
                  onClick={item.onClick}
                  className="block w-full text-left px-4 py-3 text-sm text-white font-bold hover:bg-mg-yellow/10 hover:text-mg-yellow transition-all duration-200 group/item"
                  whileHover={{ x: 5 }}
                >
                  <span className="transform group-hover/item:-skew-x-6 transition-transform duration-200 inline-block">
                    {item.text}
                  </span>
                </motion.button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </div>
  );
};

export default function Header() {
  const [, setLocation] = useLocation();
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
          <Link href="/">
            <motion.div 
              className="flex items-center cursor-pointer hover:opacity-80 transition-opacity duration-300"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <img 
                src="/metallic-logo.png" 
                alt="Metallic Group Logo" 
                className="h-8 md:h-10 w-auto"
              />
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <motion.div 
            className="hidden md:flex items-center space-x-2"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <NavItem 
              icon="fas fa-users"
              text="Despre noi"
              onClick={() => { setIsMenuOpen(false); setLocation("/de-ce-metallic-group/"); }}
            />
            
            <div className="w-px h-6 bg-mg-yellow/30 transform rotate-12 mx-2"></div>
            
            <NavItem 
              icon="gard-custom"
              text="Garduri Metalice"
              onClick={() => scrollToSection("garduri")}
              hasDropdown={true}
              dropdownItems={[
                { text: "CASETAT", onClick: () => window.location.href = "/garduri-casetat" },
                { text: "DUO", onClick: () => window.location.href = "/garduri-duo" },
                { text: "MX", onClick: () => window.location.href = "/garduri-mx" },
                { text: "PORTOFOLIU", onClick: () => window.location.href = "/portofoliu" }
              ]}
            />
            
            <div className="w-px h-6 bg-mg-yellow/30 transform rotate-12 mx-2"></div>
            
            <NavItem 
              icon="tigla-custom"
              text="Tigla Metalica"
              onClick={() => scrollToSection("tigla")}
              hasDropdown={true}
              dropdownItems={[
                { text: "DAILY", onClick: () => window.location.href = "/tigla-daily" },
                { text: "DAILY SMART", onClick: () => window.location.href = "/tigla-daily-smart" },
                { text: "NOBEL", onClick: () => window.location.href = "/tigla-nobel" },
                { text: "NOBEL SMART", onClick: () => window.location.href = "/tigla-nobel-smart" }
              ]}
            />
            
            <div className="w-px h-6 bg-mg-yellow/30 transform rotate-12 mx-2"></div>
            
            <NavItem 
              icon="tabla-custom"
              text="Tabla Click"
              onClick={() => scrollToSection("tabla")}
              hasDropdown={true}
              dropdownItems={[
                { text: "CANTO", onClick: () => window.location.href = "/tabla-click-canto" },
                { text: "CANTO SMART", onClick: () => window.location.href = "/tabla-click-canto-smart" }
              ]}
            />

            <div className="w-px h-6 bg-mg-yellow/30 transform rotate-12 mx-2"></div>

            <NavItem
              icon="fas fa-blog"
              text="Blog"
              onClick={() => { setIsMenuOpen(false); setLocation("/blog/"); }}
            />

            <div className="w-px h-6 bg-mg-yellow/30 transform rotate-12 mx-2"></div>
            
            {/* Buton Oferta Special */}
            <EnhancedButton
              onClick={() => window.open("https://app.metallicgroup.ro", "_blank")}
              variant="primary"
              size="md"
            >
              Fă-ți singur oferta
            </EnhancedButton>
          </motion.div>

          {/* Mobile menu button */}
          <motion.button
            className="md:hidden text-white"
            onClick={toggleMenu}
            whileTap={{ scale: 0.95 }}
          >
            <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'} text-xl`}></i>
          </motion.button>
        </nav>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              className="md:hidden py-4 border-t border-mg-yellow/20"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex flex-col space-y-4">
                <button
                  onClick={() => { setIsMenuOpen(false); setLocation("/de-ce-metallic-group/"); }}
                  className="text-white hover:text-mg-yellow transition-colors text-left"
                >
                  Despre noi
                </button>
                <button
                  onClick={() => scrollToSection("garduri")}
                  className="text-white hover:text-mg-yellow transition-colors text-left"
                >
                  Garduri Metalice
                </button>
                <button
                  onClick={() => { setIsMenuOpen(false); setLocation("/portofoliu"); }}
                  className="text-white hover:text-mg-yellow transition-colors text-left"
                >
                  Portofoliu
                </button>
                <button
                  onClick={() => scrollToSection("tigla")}
                  className="text-white hover:text-mg-yellow transition-colors text-left"
                >
                  Tigla Metalica
                </button>
                <button
                  onClick={() => scrollToSection("tabla")}
                  className="text-white hover:text-mg-yellow transition-colors text-left"
                >
                  Tabla Click
                </button>
                <button
                  onClick={() => { setIsMenuOpen(false); setLocation("/blog/"); }}
                  className="text-white hover:text-mg-yellow transition-colors text-left"
                >
                  Blog
                </button>
                <button
                  onClick={() => window.open("https://app.metallicgroup.ro", "_blank")}
                  className="bg-mg-yellow text-mg-black px-6 py-2 rounded-lg font-bold hover:bg-yellow-300 transition-colors text-left w-fit"
                >
                  Fă-ți singur oferta
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}