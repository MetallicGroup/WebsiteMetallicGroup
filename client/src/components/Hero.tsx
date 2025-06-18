import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [showPlayButton, setShowPlayButton] = useState(true);
  
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handlePlayVideo = async () => {
    const video = videoRef.current;
    if (video) {
      try {
        await video.play();
        setVideoPlaying(true);
        setShowPlayButton(false);
        console.log('Video started playing manually');
      } catch (error) {
        console.error('Manual video play failed:', error);
        setShowPlayButton(true);
      }
    }
  };

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      const tryAutoPlay = async () => {
        try {
          video.muted = true;
          await video.play();
          setVideoPlaying(true);
          setShowPlayButton(false);
          console.log('Auto-play successful');
        } catch (error) {
          console.log('Auto-play blocked, showing play button');
          setShowPlayButton(true);
          setVideoPlaying(false);
        }
      };

      video.addEventListener('loadeddata', tryAutoPlay);
      video.addEventListener('canplaythrough', tryAutoPlay);
      
      // Try immediate autoplay if video is ready
      if (video.readyState >= 3) {
        tryAutoPlay();
      }
    }
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center video-background relative">
      {/* Video Background */}
      <video 
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover z-0"
        muted={true}
        loop={true}
        playsInline={true}
        preload="auto"
        controls={false}
        style={{ display: videoPlaying ? 'block' : 'none' }}
      >
        <source src="/hero-video.mp4" type="video/mp4" />
      </video>
      {/* Fallback background image */}
      <div 
        id="hero-fallback"
        className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0" 
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&q=80')",
          display: videoPlaying ? 'none' : 'block'
        }}
      ></div>
      <div className="absolute inset-0 bg-mg-black/60"></div>

      {/* Play button for manual video start */}
      {showPlayButton && (
        <button
          onClick={handlePlayVideo}
          className="absolute top-4 right-4 z-20 bg-mg-yellow hover:bg-mg-yellow/90 text-mg-black p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
          title="Redă videoclipul de fundal"
        >
          <Play size={24} fill="currentColor" />
        </button>
      )}

      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="max-w-5xl mx-auto space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-mg-yellow text-lg md:text-xl font-semibold mb-4">BUN VENIT ÎN PREZENT!</p>
          </motion.div>
          
          <motion.h1 
            className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <span className="text-white">SOLUȚIILE MODERNE DE LA</span><br />
            <span className="text-mg-yellow">METALLIC GROUP</span><br />
            <span className="text-white">PENTRU UN CĂMIN CONFORTABIL ȘI PROTEJAT</span>
          </motion.h1>
          
          <motion.p 
            className="text-lg md:text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Cu o gamă diversificată de produse de înaltă calitate, inclusiv garduri metalice, țiglă metalică și 
            tablă click, suntem partenerul de încredere pentru toate nevoile dumneavoastră de construcție și amenajare. 
            Echipa noastră de specialiști vă oferă soluții personalizate și servicii complete, de la consultanță și 
            design până la transport și montaj profesional.
          </motion.p>

          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <button 
              onClick={scrollToContact}
              className="bg-mg-yellow text-mg-black px-8 py-4 rounded-lg text-lg font-bold hover:bg-yellow-300 hover:scale-105 transition-all duration-300 shadow-lg"
            >
              <i className="fas fa-phone mr-2"></i>
              Contactează-ne
            </button>
            <button className="border-2 border-mg-yellow text-mg-yellow px-8 py-4 rounded-lg text-lg font-bold hover:bg-mg-yellow hover:text-mg-black hover:scale-105 transition-all duration-300">
              <i className="fas fa-info-circle mr-2"></i>
              Află mai multe
            </button>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <i className="fas fa-chevron-down text-mg-yellow text-2xl"></i>
      </motion.div>
    </section>
  );
}
