import { useState } from "react";
import { motion } from "framer-motion";
import { useScrollReveal } from "../hooks/useScrollReveal";

const AVATAR_PLACEHOLDER = "/avatar-placeholder.png";

type Review = {
  author_name: string;
  text: string;
  time: string;
};

const REVIEWS: Review[] = [
  {
    author_name: "Marius Baloiu",
    text: "Foarte multumit ! Seriozitate si profesionalism !",
    time: "acum 7 ore",
  },
  { author_name: "Cristian Albei", text: "", time: "acum 22 ore" },
  { author_name: "Iancu Oana", text: "", time: "acum 5 luni" },
  { author_name: "Ghiulendan Amet", text: "", time: "acum 7 luni" },
  {
    author_name: "Grig Adamov",
    text: "Oameni amabili, serviabili, produsele corespund descrierii. Per total o experiență foarte plăcută!",
    time: "acum 10 luni",
  },
  {
    author_name: "Roxana Albei",
    text: "Produse calitative, profesionalism din partea angajaților. Recomand!",
    time: "acum 1 an",
  },
  {
    author_name: "Marian Bajenaru",
    text: "Mulțumesc pentru ajutorul acordat de către domnul Alexandru Croitoru, ptr. modul în care a abordat această lucrare, de la elaborarea ofertei până la detalii în amănunt despre montaj. O firmă excelentă, o recomand la toată lumea. 🙏🙏🙏",
    time: "acum 1 an",
  },
  {
    author_name: "Laurențiu Urum",
    text: "Suntem foarte mulțumiți, sunt o echipă de profesioniști. Recomand.",
    time: "acum 1 an",
  },
  {
    author_name: "Manuc-Emanuel Vochici",
    text: "1. Modul de interacțiune între beneficiar și firmă. 2. Respectarea termenelor impuse prin contract.",
    time: "acum 1 an",
  },
  { author_name: "George Pavel", text: "", time: "acum 1 an" },
  {
    author_name: "Razvan Rosu",
    text: "Cei mai buni și calitativ de pe piață! Recomand cu toată încrederea.",
    time: "acum 1 an",
  },
  { author_name: "Denisa Maria Balint", text: "", time: "acum 1 an" },
  {
    author_name: "Corina Stefan",
    text: "O echipă cu valori reale, oneste, puse în lucru de oameni faini. Sunt în categoria „furnizori”, unul dintre cei atenți la detalii și apreciez cum echipa e orientată spre clienți.",
    time: "acum 1 an",
  },
  { author_name: "Florin Daniel Ungureanu", text: "", time: "acum 1 an" },
  {
    author_name: "Ionel Rasia",
    text: "Calitate, seriozitate și promptitudine.",
    time: "acum 1 an",
  },
  { author_name: "Cristiana C.", text: "", time: "acum 1 an" },
  {
    author_name: "Mircea Stoean",
    text: "Foarte mulțumit!",
    time: "acum 1 an",
  },
  {
    author_name: "Marcel Plopeanu",
    text: "Calitate, seriozitate, promptitudine și lucrare bine făcută. Recomand tuturor celor care au nevoie de un acoperiș de calitate.",
    time: "acum 1 an",
  },
  {
    author_name: "Toni Stanescu",
    text: "Sunt foarte mulțumit de produsul cumpărat de la firma dvs. Comunicarea cu personalul dvs a fost excelentă! Toate cele bune!",
    time: "acum 1 an",
  },
];

const NUM_SLIDES = Math.ceil(REVIEWS.length / 3);

export default function Testimonials() {
  const { ref, isVisible } = useScrollReveal();
  const [currentIndex, setCurrentIndex] = useState(0);

  const slideIndex = Math.min(currentIndex, NUM_SLIDES - 1);
  const slideOffset = slideIndex * (100 / NUM_SLIDES);

  const goPrev = () =>
    setCurrentIndex((i) => (i === 0 ? NUM_SLIDES - 1 : i - 1));
  const goNext = () =>
    setCurrentIndex((i) => (i + 1) % NUM_SLIDES);

  const getReviewsForSlide = (slide: number) => {
    const start = slide * 3;
    return REVIEWS.slice(start, start + 3);
  };

  return (
    <section className="py-20 bg-mg-black" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-mg-yellow">
            Recenzii
          </h2>
        </motion.div>

        <div className="overflow-hidden">
          <motion.div
            className="flex"
            style={{ width: `${NUM_SLIDES * 100}%` }}
            animate={{ x: `-${slideOffset}%` }}
            transition={{ type: "tween", duration: 0.5, ease: "easeInOut" }}
          >
            {Array.from({ length: NUM_SLIDES }).map((_, slideIdx) => (
              <div
                key={slideIdx}
                className="flex gap-4 md:gap-6 px-1"
                style={{ flex: `0 0 ${100 / NUM_SLIDES}%` }}
              >
                {getReviewsForSlide(slideIdx).map((review, i) => (
                  <div
                    key={`${review.author_name}-${slideIdx}-${i}`}
                    className="flex-1 min-w-0 rounded-xl bg-mg-gray/80 border border-mg-yellow/20 p-6 flex flex-col"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex text-mg-yellow text-sm">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <i key={star} className="fas fa-star" />
                        ))}
                      </div>
                      <span className="text-xs text-gray-400">
                        {review.time}
                      </span>
                    </div>
                    {review.text ? (
                      <p className="text-gray-300 text-sm md:text-base italic flex-1 mb-4">
                        „{review.text}”
                      </p>
                    ) : (
                      <p className="text-gray-500 text-sm italic flex-1 mb-4">
                        Recenzie 5 stele
                      </p>
                    )}
                    <div className="flex items-center gap-3 mt-auto">
                      <img
                        src={AVATAR_PLACEHOLDER}
                        alt=""
                        className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                      />
                      <span className="font-semibold text-mg-yellow text-sm truncate">
                        {review.author_name}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </motion.div>
        </div>

        <div className="flex justify-center items-center gap-4 mt-8">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Anterior"
            className="w-10 h-10 rounded-full border-2 border-mg-yellow/60 text-mg-yellow flex items-center justify-center hover:bg-mg-yellow/20 transition-colors"
          >
            <i className="fas fa-chevron-left text-sm" />
          </button>
          <div className="flex gap-2">
            {Array.from({ length: NUM_SLIDES }).map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Slide ${i + 1}`}
                onClick={() => setCurrentIndex(i)}
                className={`h-2 rounded-full transition-all ${
                  i === slideIndex
                    ? "w-6 bg-mg-yellow"
                    : "w-2 bg-mg-yellow/40 hover:bg-mg-yellow/60"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={goNext}
            aria-label="Următor"
            className="w-10 h-10 rounded-full border-2 border-mg-yellow/60 text-mg-yellow flex items-center justify-center hover:bg-mg-yellow/20 transition-colors"
          >
            <i className="fas fa-chevron-right text-sm" />
          </button>
        </div>
      </div>
    </section>
  );
}
