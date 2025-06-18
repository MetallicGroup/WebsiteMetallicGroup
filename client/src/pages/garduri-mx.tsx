import { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

// Import images for MX 15 (maro/moka)
import mx15Img1 from '@assets/MX_15-8017_Lupa2-2_1750240085656.webp';
import mx15Img2 from '@assets/MX_15-8017_S_Fata_00000-2_1750240085677.webp';
import mx15Img3 from '@assets/MX_15-8017_S_Spate_00000-2_1750240085677.webp';
import mx15Img4 from '@assets/MX_15-8017_D-3_1750240085678.webp';

// Import images for MX 25 (gri/antracit)
import mx25Img1 from '@assets/MX_25-7016_Lupa2_64405856_1750240085678.webp';
import mx25Img2 from '@assets/MX_25-7016_S_Spate_64405856_1750240085678.webp';
import mx25Img3 from '@assets/MX_25-7016_S_Fata_64405856_1750240085678.webp';
import mx25Img4 from '@assets/MX_25-7016_D_64405856_1750240085678.webp';

// Import images for MX 60 (roșu/burgundy)
import mx60Img1 from '@assets/MX_60-3005_Lupa2_64406257_1750240085678.webp';
import mx60Img2 from '@assets/MX_60-3005_S_Fata_1750240085678.webp';
import mx60Img3 from '@assets/MX_60-3005_S_Spate_64406257_1750240085678.webp';
import mx60Img4 from '@assets/MX_60-3005_D_64406257_1750240085678.webp';

const mx15Images = [mx15Img1, mx15Img2, mx15Img3, mx15Img4];
const mx25Images = [mx25Img1, mx25Img2, mx25Img3, mx25Img4];
const mx60Images = [mx60Img1, mx60Img2, mx60Img3, mx60Img4];

function ImageCarousel({ images, altText }: { images: string[]; altText: string }) {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage(prev => (prev + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="relative w-full h-96 overflow-hidden rounded-lg">
      <img
        src={images[currentImage]}
        alt={altText}
        className="w-full h-full object-cover transition-opacity duration-1000"
      />
      
      {/* Navigation dots */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {images.map((_, index) => (
          <button
            key={index}
            className={`w-3 h-3 rounded-full transition-colors duration-300 ${
              index === currentImage ? 'bg-white' : 'bg-white/50'
            }`}
            onClick={() => setCurrentImage(index)}
          />
        ))}
      </div>

      {/* Navigation arrows */}
      <button
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full transition-colors duration-300"
        onClick={() => setCurrentImage(prev => prev === 0 ? images.length - 1 : prev - 1)}
      >
        ←
      </button>
      <button
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full transition-colors duration-300"
        onClick={() => setCurrentImage(prev => (prev + 1) % images.length)}
      >
        →
      </button>
    </div>
  );
}

export default function GarduriMX() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-gray-900 to-gray-700 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Garduri Metalice Tip Jaluzea
            </h1>
            <p className="text-xl md:text-2xl mb-8">
              Gama MX - Soluții premium pentru intimitate și eleganță
            </p>
            <div className="w-24 h-1 bg-yellow-400 mx-auto"></div>
          </div>
        </div>
      </section>

      {/* MX 15 Section */}
      <section className="py-20 bg-black text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                MX 15 - Eficiență și Stil
              </h2>
              <p className="text-lg leading-relaxed mb-6">
                Gardul metalic tip jaluzea MX 15 oferă o soluție perfectă pentru proprietățile care necesită 
                intimitate fără a compromite aspectul estetic. Cu lamelele în unghi de 15 grade, acest sistem 
                asigură o ventilație optimă și o vizibilitate controlată.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                  <span>Design modern cu lamele în unghi de 15°</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                  <span>Protecție împotriva vântului și prafului</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                  <span>Ventilație naturală controlată</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                  <span>Montaj rapid și fără complicații</span>
                </div>
              </div>
            </div>
            <div>
              <ImageCarousel images={mx15Images} altText="Gard MX 15" />
            </div>
          </div>
        </div>
      </section>

      {/* MX 25 Section */}
      <section className="py-20 bg-gray-800 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <ImageCarousel images={mx25Images} altText="Gard MX 25" />
            </div>
            <div className="order-1 lg:order-2 space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                MX 25 - Intimitate Maximă
              </h2>
              <p className="text-lg leading-relaxed mb-6">
                Gardul metalic tip jaluzea MX 25 este proiectat pentru cei care doresc o protecție sporită 
                a intimității. Cu lamelele în unghi de 25 de grade, oferă o barieră vizuală eficientă, 
                menținând în același timp aerisirea naturală a spațiului.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                  <span>Intimitate sporită cu unghi de 25°</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                  <span>Protecție optimă împotriva privirilor</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                  <span>Circulația aerului păstrată</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                  <span>Durabilitate și rezistență sporită</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MX 60 Section */}
      <section className="py-20 bg-black text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                MX 60 - Protecție Completă
              </h2>
              <p className="text-lg leading-relaxed mb-6">
                Gardul metalic tip jaluzea MX 60 reprezintă vârful gamei, oferind protecție completă și 
                intimitate totală. Cu lamelele în unghi de 60 de grade, este soluția ideală pentru zonele 
                care necesită confidențialitate maximă și protecție împotriva elementelor.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                  <span>Protecție completă cu unghi de 60°</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                  <span>Intimitate 100% garantată</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                  <span>Rezistență superioară la intemperii</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                  <span>Design premium și finisaje de calitate</span>
                </div>
              </div>
            </div>
            <div>
              <ImageCarousel images={mx60Images} altText="Gard MX 60" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Solicită o Ofertă Personalizată
              </h2>
              <p className="text-lg">
                Completează formularul de mai jos și vei fi contactat în cel mai scurt timp pentru o consultație gratuită.
              </p>
            </div>
            
            <form className="bg-white p-8 rounded-lg shadow-lg">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Nume și Prenume *
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
                    placeholder="Numele tău complet"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Telefon *
                  </label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
                    placeholder="Numărul tău de telefon"
                    required
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
                    placeholder="adresa@email.ro"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Localitatea
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
                    placeholder="Orașul tău"
                  />
                </div>
              </div>
              
              <div className="mb-6">
                <label className="block text-gray-700 font-semibold mb-2">
                  Mesaj
                </label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
                  placeholder="Descrie proiectul tău aici..."
                ></textarea>
              </div>
              
              <div className="mb-6">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    className="mr-3 h-4 w-4 text-yellow-400 focus:ring-yellow-400 border-gray-300 rounded"
                    required
                  />
                  <span className="text-sm text-gray-600">
                    Sunt de acord cu prelucrarea datelor personale în conformitate cu 
                    <a href="#" className="text-yellow-600 hover:underline"> Termenii și Condițiile</a>
                  </span>
                </label>
              </div>
              
              <button
                type="submit"
                className="w-full bg-black text-white py-4 px-8 rounded-lg font-semibold hover:bg-gray-800 transition-colors duration-300"
              >
                Trimite Cererea
              </button>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}