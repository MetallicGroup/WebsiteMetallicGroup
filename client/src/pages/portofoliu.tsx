import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";
import NonRefundableAdvanceNotice from "../components/NonRefundableAdvanceNotice";
import mx15Img1 from "@assets/portfolio-mx15-1.png";
import mx15Img2 from "@assets/portfolio-mx15-2.png";
import mx15Img3 from "@assets/portfolio-mx15-3.png";
import mx15Img4 from "@assets/portfolio-mx15-4.png";
import mx15Img5 from "@assets/portfolio-mx15-5.png";
import mx25Img1 from "@assets/portfolio-mx25-1.png";
import mx25Img2 from "@assets/portfolio-mx25-2.png";
import mx25Img3 from "@assets/portfolio-mx25-3.png";
import mx25Img4 from "@assets/portfolio-mx25-4.png";
import mx25Img5 from "@assets/portfolio-mx25-5.png";
import mx25Img6 from "@assets/portfolio-mx25-6.png";
import mx25Img7 from "@assets/portfolio-mx25-7.png";
import mx25Img8 from "@assets/portfolio-mx25-8.png";
import mx25Img9 from "@assets/portfolio-mx25-9.png";
import mx60Img1 from "@assets/portfolio-mx60-1.png";
import mx60Img2 from "@assets/portfolio-mx60-2.png";
import mx60Img3 from "@assets/portfolio-mx60-3.png";
import mx60Img4 from "@assets/portfolio-mx60-4.png";
import mx60Img5 from "@assets/portfolio-mx60-5.png";
import mx60Img6 from "@assets/portfolio-mx60-6.png";
import mx60Img7 from "@assets/portfolio-mx60-7.png";
import mx60Img8 from "@assets/portfolio-mx60-8.png";
import mx60Img9 from "@assets/portfolio-mx60-9.png";
import mx60Img10 from "@assets/portfolio-mx60-10.png";
import mx60Img11 from "@assets/portfolio-mx60-11.png";
import mx60Img12 from "@assets/portfolio-mx60-12.png";
import mx15DuoImg from "@assets/MX_15_DUO-3005_Lupa-3-2048x2048_1750230461821.webp";
import mx25DuoImg from "@assets/MX_25_DUO-8004_Lupa-3-2048x2048 (2)_1750230461830.webp";
import mx60DuoImg from "@assets/MX_60_DUO-1015_Lupa_64407569-2048x2048_1750230461831.webp";
import mc75Img1 from "@assets/portfolio-mc75-1.png";
import mc75Img2 from "@assets/portfolio-mc75-2.png";
import mc75Img3 from "@assets/portfolio-mc75-3.png";
import mc75Img4 from "@assets/portfolio-mc75-4.png";
import mc75Img5 from "@assets/portfolio-mc75-5.png";
import mc75Img6 from "@assets/portfolio-mc75-6.png";
import mc75Img7 from "@assets/portfolio-mc75-7.png";
import mc105Img1 from "@assets/portfolio-mc105-1.png";
import mc105Img2 from "@assets/portfolio-mc105-2.png";
import mc105Img3 from "@assets/portfolio-mc105-3.png";
import mc105Img4 from "@assets/portfolio-mc105-4.png";
import mc105Img5 from "@assets/portfolio-mc105-5.png";

type PortfolioModel = {
  id: string;
  label: string;
  images: string[];
};

const portfolioModels: PortfolioModel[] = [
  { id: "mx-15", label: "MX 15", images: [mx15Img1, mx15Img2, mx15Img3, mx15Img4, mx15Img5] },
  {
    id: "mx-25",
    label: "MX 25",
    images: [
      mx25Img1,
      mx25Img2,
      mx25Img3,
      mx25Img4,
      mx25Img5,
      mx25Img6,
      mx25Img7,
      mx25Img8,
      mx25Img9,
    ],
  },
  {
    id: "mx-60",
    label: "MX 60",
    images: [
      mx60Img1,
      mx60Img2,
      mx60Img3,
      mx60Img4,
      mx60Img5,
      mx60Img6,
      mx60Img7,
      mx60Img8,
      mx60Img9,
      mx60Img10,
      mx60Img11,
      mx60Img12,
    ],
  },
  { id: "mx-15-duo", label: "MX 15 DUO", images: [mx15DuoImg] },
  { id: "mx-25-duo", label: "MX 25 DUO", images: [mx25DuoImg] },
  { id: "mx-60-duo", label: "MX 60 DUO", images: [mx60DuoImg] },
  {
    id: "mc-75",
    label: "MC 75",
    images: [mc75Img1, mc75Img2, mc75Img3, mc75Img4, mc75Img5, mc75Img6, mc75Img7],
  },
  {
    id: "mc-105",
    label: "MC 105",
    images: [mc105Img1, mc105Img2, mc105Img3, mc105Img4, mc105Img5],
  },
];

export default function Portofoliu() {
  const [activeModelId, setActiveModelId] = useState(portfolioModels[0].id);
  const [selectedImage, setSelectedImage] = useState<{
    src: string;
    alt: string;
  } | null>(null);
  const activeModel = portfolioModels.find((model) => model.id === activeModelId) || portfolioModels[0];

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedImage(null);
      }
    };

    if (selectedImage) {
      window.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
    }

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedImage]);

  return (
    <div className="bg-mg-black text-white min-h-screen">
      <Header />

      <section className="pt-32 pb-16 bg-mg-black">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center max-w-5xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold text-mg-yellow mb-6">
              PORTOFOLIU GARDURI METALICE
            </h1>
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
              Alege modelul din butoanele de mai jos pentru a vedea galeria dedicata. Dupa ce imi trimiti
              pozele finale, le pun separat pentru fiecare model exact cum doresti.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="pb-20 bg-mg-black">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-12">
              {portfolioModels.map((model) => {
                const isActive = model.id === activeModelId;

                return (
                  <button
                    key={model.id}
                    onClick={() => setActiveModelId(model.id)}
                    className={`px-5 py-3 rounded-xl text-sm md:text-base font-bold transition-all duration-300 border ${
                      isActive
                        ? "bg-mg-yellow text-mg-black border-mg-yellow shadow-lg shadow-mg-yellow/20"
                        : "bg-mg-black/60 text-white border-mg-yellow/40 hover:border-mg-yellow hover:bg-mg-yellow/10"
                    }`}
                  >
                    {model.label}
                  </button>
                );
              })}
            </div>

            <motion.div
              key={activeModel.id}
              className="bg-[#121212] rounded-2xl border border-mg-yellow/20 p-5 md:p-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl md:text-3xl font-bold text-mg-yellow">{activeModel.label}</h2>
                <span className="text-xs md:text-sm text-gray-400">Galerie model</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                {activeModel.images.map((image, index) => (
                  <button
                    key={`${activeModel.id}-${index}`}
                    type="button"
                    onClick={() =>
                      setSelectedImage({
                        src: image,
                        alt: `${activeModel.label} - imagine ${index + 1}`,
                      })
                    }
                    className="rounded-xl overflow-hidden bg-mg-black/40 border border-mg-yellow/20"
                  >
                    <img
                      src={image}
                      alt={`${activeModel.label} - imagine ${index + 1}`}
                      className="w-full h-64 object-contain bg-black cursor-zoom-in"
                    />
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 p-4 md:p-8 flex items-center justify-center"
          onClick={() => setSelectedImage(null)}
        >
          <button
            type="button"
            aria-label="Inchide imaginea"
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 md:top-6 md:right-6 text-white text-3xl leading-none bg-black/50 w-10 h-10 rounded-full hover:bg-black/80 transition-colors"
          >
            ×
          </button>
          <img
            src={selectedImage.src}
            alt={selectedImage.alt}
            className="max-w-full max-h-full object-contain"
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}

      <NonRefundableAdvanceNotice />
      <Footer />
    </div>
  );
}
